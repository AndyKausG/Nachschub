"""Catalog and log persistence."""

from __future__ import annotations

import asyncio
import uuid
from typing import Literal

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .barcode import is_valid_ean
from .const import DOMAIN, SIGNAL_UPDATED, STORAGE_CATALOG, STORAGE_LOG
from .models import Item, LogEntry


def _error(key: str) -> ServiceValidationError:
    return ServiceValidationError(translation_domain=DOMAIN, translation_key=key)


class NachschubData:
    """Holds catalog and log; the single source of truth."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._catalog_store: Store = Store(hass, 1, STORAGE_CATALOG)
        self._log_store: Store = Store(hass, 1, STORAGE_LOG)
        self._items: dict[str, Item] = {}
        self._log: list[LogEntry] = []
        self.shopping_finished_at: str | None = None
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        catalog = await self._catalog_store.async_load() or {}
        self._items = {d["id"]: Item.from_dict(d) for d in catalog.get("items", [])}
        self.shopping_finished_at = catalog.get("shopping_finished_at")
        log = await self._log_store.async_load() or {}
        self._log = [LogEntry.from_dict(d) for d in log.get("entries", [])]

    async def _async_save(self) -> None:
        await self._catalog_store.async_save(
            {
                "items": [i.to_dict() for i in self._items.values()],
                "shopping_finished_at": self.shopping_finished_at,
            }
        )
        await self._log_store.async_save({"entries": [e.to_dict() for e in self._log]})

    @property
    def items(self) -> list[Item]:
        """All items sorted by group (none first), then name."""
        return sorted(
            self._items.values(),
            key=lambda i: ((i.gruppe or "").casefold(), i.name.casefold()),
        )

    def get(self, item_id: str) -> Item | None:
        return self._items.get(item_id)

    def missing(self) -> list[Item]:
        return [
            i for i in self.items if i.status == "aktiv" and i.bestand <= i.schwelle
        ]

    def recent(self, n: int = 5) -> list[LogEntry]:
        """Newest first."""
        return list(reversed(self._log[-n:]))

    def basket(self) -> list[Item]:
        """Active items bought (not undone) since the last finish_shopping."""
        bought = {
            e.item_id
            for e in self._log
            if e.art == "restock"
            and not e.rueckgaengig
            and (
                self.shopping_finished_at is None or e.zeit > self.shopping_finished_at
            )
        }
        return [
            i
            for i in self.items
            if i.id in bought and i.status == "aktiv" and i.bestand > i.schwelle
        ]

    def _active_item(self, item_id: str) -> Item:
        item = self._items.get(item_id)
        if item is None:
            raise _error("item_not_found")
        if item.status != "aktiv":
            raise _error("item_not_active")
        return item

    def _write_log(
        self, item_id: str, art: str, vorher: int, nachher: int, quelle: str
    ) -> LogEntry:
        entry = LogEntry(
            id=uuid.uuid4().hex,
            zeit=dt_util.utcnow().isoformat(),
            item_id=item_id,
            art=art,
            vorher=vorher,
            nachher=nachher,
            quelle=quelle,
        )
        self._log.append(entry)
        return entry

    async def _commit(self) -> None:
        await self._async_save()
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)

    async def async_apply(
        self,
        item_id: str,
        art: Literal["consume", "restock", "set_stock"],
        menge: int | None,
        quelle: str,
    ) -> LogEntry:
        """Change stock of an active item and log it."""
        async with self._lock:
            item = self._active_item(item_id)
            vorher = item.bestand
            if art == "consume":
                menge = 1 if menge is None else menge
                if menge < 1:
                    raise _error("invalid_amount")
                nachher = max(0, vorher - menge)
            elif art == "restock":
                menge = item.soll if menge is None else menge
                if menge < 0:
                    raise _error("invalid_amount")
                nachher = menge
            else:
                if menge is None or menge < 0:
                    raise _error("invalid_amount")
                nachher = menge
            item.bestand = nachher
            entry = self._write_log(item_id, art, vorher, nachher, quelle)
            await self._commit()
            return entry

    async def async_undo(self, log_id: str | None, quelle: str) -> LogEntry:
        """Revert the difference of one logged action (never below 0)."""
        async with self._lock:
            if log_id is None:
                target = next(
                    (
                        e
                        for e in reversed(self._log)
                        if e.art != "undo" and not e.rueckgaengig
                    ),
                    None,
                )
                if target is None:
                    raise _error("nothing_to_undo")
            else:
                target = next((e for e in self._log if e.id == log_id), None)
                if target is None or target.art == "undo":
                    raise _error("log_not_found")
                if target.rueckgaengig:
                    raise _error("already_undone")
            item = self._items.get(target.item_id)
            if item is None:
                raise _error("item_not_found")
            vorher = item.bestand
            item.bestand = max(0, vorher - (target.nachher - target.vorher))
            target.rueckgaengig = True
            entry = self._write_log(item.id, "undo", vorher, item.bestand, quelle)
            await self._commit()
            return entry

    # --- catalog maintenance -------------------------------------------

    def _validate(self, item: Item) -> None:
        """Validate a (new or changed) item; raises ServiceValidationError."""
        if not item.name.strip():
            raise _error("invalid_name")
        if item.soll < 1:
            raise _error("invalid_soll")
        if item.schwelle < 0 or item.bestand < 0:
            raise _error("invalid_schwelle" if item.schwelle < 0 else "invalid_amount")
        if item.ean is not None and not is_valid_ean(item.ean):
            raise _error("invalid_ean")
        if item.status == "archiviert":
            return
        for other in self._items.values():
            if other.id == item.id or other.status == "archiviert":
                continue
            if other.name.strip().casefold() == item.name.strip().casefold():
                raise _error("duplicate_name")
            if item.ean and other.ean == item.ean:
                raise _error("duplicate_ean")

    async def async_add_item(
        self,
        name: str,
        symbol: str | None = None,
        gruppe: str | None = None,
        soll: int = 1,
        bestand: int | None = None,
        schwelle: int = 0,
        ean: str | None = None,
    ) -> Item:
        async with self._lock:
            item = Item(
                id=uuid.uuid4().hex,
                name=name.strip(),
                symbol=symbol or "📦",
                gruppe=(gruppe or "").strip() or None,
                soll=soll,
                bestand=soll if bestand is None else bestand,
                schwelle=schwelle,
                status="aktiv",
                ean=ean or None,
            )
            self._validate(item)
            self._items[item.id] = item
            await self._commit()
            return item

    async def async_update_item(self, item_id: str, **fields) -> Item:
        async with self._lock:
            current = self._items.get(item_id)
            if current is None:
                raise _error("item_not_found")
            changed = Item.from_dict(current.to_dict())
            for key, value in fields.items():
                if key == "gruppe":
                    value = (value or "").strip() or None
                elif key == "ean":
                    value = value or None
                elif key == "name":
                    value = value.strip()
                setattr(changed, key, value)
            self._validate(changed)
            self._items[item_id] = changed
            await self._commit()
            return changed

    async def async_finish_shopping(self) -> None:
        async with self._lock:
            self.shopping_finished_at = dt_util.utcnow().isoformat()
            await self._commit()

    def snapshot(self) -> dict:
        """Full state for the cards."""
        names = {i.id: i.name for i in self._items.values()}
        basket = self.basket()
        basket_ids = {i.id for i in basket}
        basket_log: dict[str, str] = {}
        for e in self._log:
            if (
                e.art == "restock"
                and not e.rueckgaengig
                and e.item_id in basket_ids
                and (
                    self.shopping_finished_at is None
                    or e.zeit > self.shopping_finished_at
                )
            ):
                basket_log[e.item_id] = e.id
        return {
            "items": [i.to_dict() for i in self.items],
            "missing": [i.id for i in self.missing()],
            "basket": [i.id for i in basket],
            "basket_log": basket_log,
            "recent": [
                {**e.to_dict(), "item_name": names.get(e.item_id, "")}
                for e in self.recent(5)
            ],
            "shopping_finished_at": self.shopping_finished_at,
        }

    def known_item_for_ean(self, ean: str) -> Item | None:
        """Non-archived item carrying this EAN."""
        return next(
            (
                i
                for i in self._items.values()
                if i.ean == ean and i.status != "archiviert"
            ),
            None,
        )
