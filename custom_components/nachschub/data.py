"""Catalog and log persistence."""

from __future__ import annotations

import asyncio
import re
import uuid
from datetime import date, timedelta
from typing import Literal

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import chargen
from .barcode import is_valid_code, normalize_ean
from .const import (
    DEFAULT_WARN_DAYS,
    DOMAIN,
    LOG_KEEP_DAYS,
    LOG_KEEP_MIN,
    LOG_SAVE_DELAY,
    MAX_PHOTO_CHARS,
    SIGNAL_UPDATED,
    STORAGE_CATALOG,
    STORAGE_LOG,
    STORAGE_PHOTOS,
)
from .models import Item, LogEntry


def _error(key: str) -> ServiceValidationError:
    return ServiceValidationError(translation_domain=DOMAIN, translation_key=key)


CATALOG_VERSION = 3
MAX_WISHES = 200
SHARED = ""  # basket of nobody in particular (automations, data before 0.3)


class _CatalogStore(Store):
    """Catalog file with versioned migrations.

    1 -> 2: batches (chargen). An existing best-before date becomes one batch
    with the whole stock. 2 -> 3: baskets per person; a basket in progress
    becomes the shared one. HA saves the migrated file at once. A newer file
    (after a downgrade) is not loaded at all instead of being overwritten
    without the new fields; version 0.1.x (store version 1) refuses version 2
    the same way.
    """

    async def _async_migrate_func(self, old_major, old_minor, old_data):
        if old_major > CATALOG_VERSION:
            raise NotImplementedError(f"catalog version {old_major} is newer")
        data = dict(old_data)
        if old_major < 2:
            items = []
            for d in data.get("items", []):
                d = dict(d)
                if "chargen" not in d:
                    mhd, bestand = d.get("mhd"), d.get("bestand", 0)
                    d["chargen"] = (
                        [{"mhd": mhd, "menge": bestand}] if mhd and bestand > 0 else []
                    )
                items.append(d)
            data["items"] = items
        if old_major < 3:
            items = []
            for d in data.get("items", []):
                d = dict(d)
                korb, korb_mhd = d.pop("korb", None), d.pop("korb_mhd", None)
                d.setdefault(
                    "koerbe", {SHARED: {"menge": korb, "mhd": korb_mhd}} if korb else {}
                )
                items.append(d)
            data["items"] = items
        return data


def _clean_shops(shops: list[str] | None) -> list[str]:
    seen: list[str] = []
    for shop in shops or []:
        name = shop.strip()
        if name and name not in seen:
            seen.append(name)
    return seen


class NachschubData:
    """Holds catalog and log; the single source of truth."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._catalog_store: Store = _CatalogStore(
            hass, CATALOG_VERSION, STORAGE_CATALOG
        )
        self._log_store: Store = Store(hass, 1, STORAGE_LOG)
        self._photo_store: Store = Store(hass, 1, STORAGE_PHOTOS)
        self._photos: dict[str, str] = {}
        self._items: dict[str, Item] = {}
        self._log: list[LogEntry] = []
        self.shopping_finished_at: str | None = None
        # shopping wishes for things not yet in the catalog ("3× Schokolade"):
        # [{id, text, menge, person, erstellt}]
        self._wishes: list[dict] = []
        self.warn_days: int = DEFAULT_WARN_DAYS
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        catalog = await self._catalog_store.async_load() or {}
        self._items = {d["id"]: Item.from_dict(d) for d in catalog.get("items", [])}
        self.shopping_finished_at = catalog.get("shopping_finished_at")
        self._wishes = [dict(w) for w in catalog.get("wuensche", [])]
        log = await self._log_store.async_load() or {}
        self._log = [LogEntry.from_dict(d) for d in log.get("entries", [])]
        self._trim_log()
        self._photos = dict(
            (await self._photo_store.async_load() or {}).get("photos", {})
        )

    def _trim_log(self) -> None:
        """Drop old entries (see LOG_KEEP_DAYS); keeps the file small."""
        if len(self._log) <= LOG_KEEP_MIN:
            return
        cutoff = (dt_util.utcnow() - timedelta(days=LOG_KEEP_DAYS)).isoformat()
        recent_from = len(self._log) - LOG_KEEP_MIN
        self._log = [
            e
            for n, e in enumerate(self._log)
            if n >= recent_from or e.zeit >= cutoff or e.art == "merge"
        ]

    def _log_data(self) -> dict:
        return {"entries": [e.to_dict() for e in self._log]}

    async def _async_save(self) -> None:
        # The catalog (stock) is written at once; the log, which only serves
        # history and undo, is written a few seconds later, coalesced.
        await self._catalog_store.async_save(
            {
                "items": [i.to_dict() for i in self._items.values()],
                "shopping_finished_at": self.shopping_finished_at,
                "wuensche": self._wishes,
            }
        )
        self._log_store.async_delay_save(self._log_data, LOG_SAVE_DELAY)

    async def async_flush(self) -> None:
        """Write a pending log at once (unload, reload)."""
        await self._log_store.async_save(self._log_data())

    @property
    def items(self) -> list[Item]:
        """All items sorted by group (none first), then name."""
        return sorted(
            self._items.values(),
            key=lambda i: ((i.gruppe or "").casefold(), i.name.casefold()),
        )

    def get(self, item_id: str) -> Item | None:
        return self._items.get(item_id)

    @staticmethod
    def is_low(item: Item) -> bool:
        """Missing by stock (before "not this time")."""
        return item.nachkauf and item.bestand <= item.schwelle

    def missing(self) -> list[Item]:
        """On the shopping list: low (unless skipped this time) or put on by hand."""
        return [
            i
            for i in self.items
            if i.status == "aktiv"
            and (i.vormerkung or (self.is_low(i) and not i.ausgesetzt))
        ]

    def recent(self, n: int = 5) -> list[LogEntry]:
        """Newest first; stock checks and the parts of a purchase are not shown."""
        out: list[LogEntry] = []
        for e in reversed(self._log):
            if e.art != "check" and not (e.daten and "teil_von" in e.daten):
                out.append(e)
                if len(out) == n:
                    break
        return out

    def with_mhd(self) -> list[Item]:
        """Active items with a best-before date, soonest first."""
        return sorted(
            (i for i in self.items if i.status == "aktiv" and i.mhd),
            key=lambda i: i.mhd or "",
        )

    def expiring(self, days: int | None = None) -> list[Item]:
        """Active items whose best-before date is within `days` (or already past)."""
        limit = (
            dt_util.now().date()
            + timedelta(days=self.warn_days if days is None else days)
        ).isoformat()
        return [i for i in self.with_mhd() if (i.mhd or "") <= limit]

    def basket(self) -> list[Item]:
        """Active items in the basket: bought on the way, not yet at home."""
        return [i for i in self.items if i.status == "aktiv" and i.in_basket()]

    @staticmethod
    def own_basket(item: Item, person: str) -> tuple[int, str | None]:
        """Pieces and date in this person's basket (their own plus the shared one)."""
        parts = [item.koerbe[k] for k in {person, SHARED} if k in item.koerbe]
        menge = sum(int(b.get("menge") or 0) for b in parts)
        dates = [b["mhd"] for b in parts if b.get("mhd")]
        return menge, (min(dates) if dates else None)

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
        if len(self._log) > 2 * LOG_KEEP_MIN and len(self._log) % 100 == 0:
            self._trim_log()
        return entry

    async def _commit(self) -> None:
        await self._async_save()
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)

    @staticmethod
    def _uses_chargen(item: Item) -> bool:
        return (
            bool(item.chargen) or item.verderblich or item.haltbarkeit_tage is not None
        )

    def _move_stock(
        self,
        item: Item,
        nachher: int,
        new_mhd: str | None = None,
        hint: dict | None = None,
    ) -> dict | None:
        """Set the stock and keep the batches in step; returns data for the log.

        Less stock: FIFO (earliest date first). More stock: a new batch with
        `new_mhd` (or undated) for items that track batches. `hint` is the log
        data of an action being undone, so exact batches are restored/removed.
        """
        delta = nachher - item.bestand
        daten: dict | None = None
        hint = hint or {}
        if delta < 0:
            if "chargen_neu" in hint:
                neu = hint["chargen_neu"]
                item.chargen = chargen.remove_exact(item.chargen, neu["mhd"], -delta)
            else:
                item.chargen, removed = chargen.consume(item.chargen, -delta)
                if removed:
                    daten = {"chargen_entnommen": removed}
        elif delta > 0:
            back = hint.get("chargen_entnommen")
            if back:
                left = delta
                for b in back:
                    n = min(left, b["menge"])
                    item.chargen = chargen.add(item.chargen, b["mhd"], n)
                    left -= n
                if left and self._uses_chargen(item):
                    item.chargen = chargen.add(item.chargen, None, left)
            elif new_mhd or self._uses_chargen(item):
                item.chargen = chargen.add(item.chargen, new_mhd, delta)
                daten = {"chargen_neu": {"mhd": new_mhd, "menge": delta}}
        item.bestand = nachher
        item.chargen = chargen.fit(item.chargen, nachher)
        item.mhd = chargen.earliest(item.chargen)
        return daten

    async def async_apply(
        self,
        item_id: str,
        art: Literal["consume", "restock", "set_stock", "check"],
        menge: int | None,
        quelle: str,
        mhd: str | None = None,
    ) -> LogEntry:
        """Change stock of an active item and log it.

        `mhd` (restock only): best-before date of the added pieces (a batch).
        """
        async with self._lock:
            item = self._active_item(item_id)
            vorher = item.bestand
            if art == "consume":
                menge = 1 if menge is None else menge
                if menge < 1:
                    raise _error("invalid_amount")
                nachher = max(0, vorher - menge)
                if vorher == 0:
                    # nothing to take: no stock change, no history line "−0"
                    return LogEntry(
                        uuid.uuid4().hex,
                        dt_util.utcnow().isoformat(),
                        item_id,
                        art,
                        0,
                        0,
                        quelle,
                    )
            elif art == "restock":
                if menge is None:
                    # Multi-packs are bought as one pack (gebinde pieces) at a time;
                    # single items are filled up to the target.
                    menge = (
                        vorher + item.gebinde
                        if item.gebinde > 1
                        else max(vorher, item.soll)
                    )
                if menge < 0:
                    raise _error("invalid_amount")
                nachher = menge
            elif art == "check":
                nachher = vorher
            else:
                if menge is None or menge < 0:
                    raise _error("invalid_amount")
                nachher = menge
            if mhd is not None:
                if art != "restock":
                    raise _error("invalid_mhd")
                try:
                    date.fromisoformat(mhd)
                except ValueError as err:
                    raise _error("invalid_mhd") from err
            if art in ("check", "set_stock"):
                item.geprueft = dt_util.utcnow().isoformat()
            daten = self._move_stock(item, nachher, new_mhd=mhd)
            if art == "restock" and self._bought_once(item):
                daten = {**(daten or {}), "einmal": True}
            entry = self._write_log(item_id, art, vorher, nachher, quelle)
            entry.daten = daten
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
                        if e.art not in ("undo", "check") and not e.rueckgaengig
                    ),
                    None,
                )
                if target is None:
                    raise _error("nothing_to_undo")
            else:
                target = next((e for e in self._log if e.id == log_id), None)
                if target is None or target.art in ("undo", "check"):
                    raise _error("log_not_found")
                if target.rueckgaengig:
                    raise _error("already_undone")
            if target.art == "finish":
                return await self._undo_finish(target, quelle)
            item = self._items.get(target.item_id)
            if item is None:
                raise _error("item_not_found")
            if target.art == "merge" and target.daten:
                return await self._undo_merge(target, item, quelle)
            vorher = item.bestand
            nachher = max(0, vorher - (target.nachher - target.vorher))
            self._move_stock(item, nachher, hint=target.daten)
            if (target.daten or {}).get("einmal"):
                item.einmal, item.nachkauf = True, True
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
        if item.ean is not None and not is_valid_code(item.ean):
            raise _error("invalid_ean")
        if item.gebinde < 1:
            raise _error("invalid_gebinde")
        if item.haltbarkeit_tage is not None and item.haltbarkeit_tage < 1:
            raise _error("invalid_haltbarkeit")
        basket_days = (b.get("mhd") for b in item.koerbe.values())
        for day in (item.mhd, *basket_days, *(b["mhd"] for b in item.chargen)):
            if day is not None:
                try:
                    date.fromisoformat(day)
                except ValueError as err:
                    raise _error("invalid_mhd") from err
        if item.status == "archiviert":
            return
        for other in self._items.values():
            if other.id == item.id or other.status == "archiviert":
                continue
            if other.name.strip().casefold() == item.name.strip().casefold():
                raise _error("duplicate_name")
            if set(item.all_eans()) & set(other.all_eans()):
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
        laeden: list[str] | None = None,
        verderblich: bool = False,
        haltbarkeit_tage: int | None = None,
        mhd: str | None = None,
        packung: str | None = None,
        gebinde: int = 1,
        kategorie: str | None = None,
        nachkauf: bool = True,
        einheit: str | None = None,
        favorit: bool = False,
        einmal: bool = False,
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
                ean=normalize_ean(ean) if ean else None,
                laeden=_clean_shops(laeden),
                verderblich=verderblich,
                haltbarkeit_tage=haltbarkeit_tage,
                packung=(packung or "").strip() or None,
                gebinde=gebinde,
                kategorie=(kategorie or "").strip() or None,
                nachkauf=nachkauf,
                einheit=(einheit or "").strip() or None,
                favorit=favorit,
                einmal=einmal and nachkauf,
            )
            if mhd:
                try:
                    date.fromisoformat(mhd)
                except ValueError as err:
                    raise _error("invalid_mhd") from err
                item.chargen = chargen.set_earliest([], mhd, item.bestand)
                item.mhd = chargen.earliest(item.chargen)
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
                    value = normalize_ean(value) if value else None
                elif key == "name":
                    value = value.strip()
                elif key == "laeden":
                    value = _clean_shops(value)
                elif key in ("packung", "kategorie", "einheit"):
                    value = (value or "").strip() or None
                elif key == "mhd":
                    value = value or None
                    if value is not None:
                        try:
                            date.fromisoformat(value)
                        except ValueError as err:
                            raise _error("invalid_mhd") from err
                    changed.chargen = chargen.set_earliest(
                        changed.chargen, value, changed.bestand
                    )
                    changed.mhd = chargen.earliest(changed.chargen)
                    continue
                elif key == "chargen":
                    batches = [
                        {"mhd": b.get("mhd") or None, "menge": int(b["menge"])}
                        for b in value
                    ]
                    for b in batches:
                        if b["menge"] < 0:
                            raise _error("invalid_amount")
                        if b["mhd"] is not None:
                            try:
                                date.fromisoformat(b["mhd"])
                            except ValueError as err:
                                raise _error("invalid_mhd") from err
                    changed.chargen = chargen.fit(
                        chargen.normalize(batches), changed.bestand
                    )
                    changed.mhd = chargen.earliest(changed.chargen)
                    continue
                setattr(changed, key, value)
            if changed.status != "aktiv":
                # paused/archived items leave the basket (it only shows active ones)
                changed.koerbe = {}
            if not changed.nachkauf:
                changed.einmal = False  # stock only is never a pending one-off
            self._validate(changed)
            self._items[item_id] = changed
            await self._commit()
            return changed

    async def _undo_merge(self, entry: LogEntry, target: Item, quelle: str) -> LogEntry:
        """Split a merge again (caller holds the lock)."""
        before_t = Item.from_dict(entry.daten["target"])
        before_s = Item.from_dict(entry.daten["source"])
        source = self._items.get(before_s.id)
        if source is None:
            raise _error("item_not_found")
        restored = Item.from_dict(before_s.to_dict())
        restored.foto_v = source.foto_v
        restored.geprueft = source.geprueft
        # its basket pieces moved to the target at the merge and stay there
        restored.koerbe = {}
        vorher = target.bestand
        changed = Item.from_dict(target.to_dict())
        changed.bestand = max(0, vorher - before_s.bestand)
        for key in (
            "ean",
            "weitere_eans",
            "laeden",
            "verderblich",
            "chargen",
            "alte_ids",
            "favorit",
            "einmal",
            "vormerkung",
        ):
            setattr(changed, key, getattr(before_t, key))
        changed.haltbarkeit_tage = before_t.haltbarkeit_tage
        # the target may have been used since the merge: batches follow the stock
        changed.chargen = chargen.fit(changed.chargen, changed.bestand)
        changed.mhd = chargen.earliest(changed.chargen)
        # validate against the split state; a failed undo must change nothing
        self._items[target.id] = changed
        try:
            self._validate(restored)
        except ServiceValidationError:
            self._items[target.id] = target
            raise
        self._items[restored.id] = restored
        target = changed
        entry.rueckgaengig = True
        undo = self._write_log(target.id, "undo", vorher, target.bestand, quelle)
        await self._commit()
        return undo

    async def async_add_ean(self, item_id: str, ean: str) -> Item:
        """Assign one more barcode to an item (brands/packs change)."""
        async with self._lock:
            item = self._items.get(item_id)
            if item is None:
                raise _error("item_not_found")
            ean = normalize_ean(ean)
            if not is_valid_code(ean):
                raise _error("invalid_ean")
            if ean in item.all_eans():
                return item
            changed = Item.from_dict(item.to_dict())
            if not changed.ean:
                changed.ean = ean
            else:
                changed.weitere_eans = [*changed.weitere_eans, ean]
            self._validate(changed)
            self._items[item_id] = changed
            await self._commit()
            return changed

    async def async_merge_items(
        self, source_id: str, target_id: str, quelle: str
    ) -> Item:
        """Fold an equivalent item into another one; the source is archived."""
        async with self._lock:
            if source_id == target_id:
                raise _error("merge_same")
            source = self._items.get(source_id)
            target = self._items.get(target_id)
            if source is None or target is None:
                raise _error("item_not_found")
            if source.status == "archiviert" or target.status == "archiviert":
                raise _error("item_not_active")
            vorher = target.bestand
            snapshot = {"source": source.to_dict(), "target": target.to_dict()}
            target.bestand += source.bestand
            # empty shop list means "everywhere" and wins over a specific list
            if not source.laeden or not target.laeden:
                target.laeden = []
            else:
                target.laeden = _clean_shops([*target.laeden, *source.laeden])
            eans = [e for e in source.all_eans() if e not in target.all_eans()]
            if not target.ean and eans:
                target.ean, eans = eans[0], eans[1:]
            target.weitere_eans = [*target.weitere_eans, *eans]
            target.chargen = chargen.fit(
                chargen.normalize([*target.chargen, *source.chargen]),
                target.bestand,
            )
            target.mhd = chargen.earliest(target.chargen)
            source.chargen = []
            bought = [b for b in (target.gekauft, source.gekauft) if b]
            target.gekauft = max(bought) if bought else None
            if source.verderblich:
                target.verderblich = True
                target.haltbarkeit_tage = (
                    target.haltbarkeit_tage or source.haltbarkeit_tage
                )
            # pieces of the source already in the basket go with the target
            for person, b in source.koerbe.items():
                have = target.koerbe.get(person, {"menge": 0, "mhd": None})
                dates = [d for d in (have.get("mhd"), b.get("mhd")) if d]
                target.koerbe[person] = {
                    "menge": int(have.get("menge") or 0) + int(b.get("menge") or 0),
                    "mhd": min(dates) if dates else None,
                }
            source.koerbe = {}
            target.favorit = target.favorit or source.favorit
            # a permanent item stays permanent
            target.einmal = target.einmal and source.einmal
            target.vormerkung = target.vormerkung or source.vormerkung
            source.vormerkung = None
            target.alte_ids = list(
                dict.fromkeys([*target.alte_ids, source.id, *source.alte_ids])
            )
            source.status = "archiviert"
            source.ean = None
            source.weitere_eans = []
            source.bestand = 0
            entry = self._write_log(target.id, "merge", vorher, target.bestand, quelle)
            entry.daten = snapshot
            await self._commit()
            return target

    async def async_put_in_basket(
        self,
        item_id: str,
        menge: int | None,
        mhd: str | None = None,
        person: str = SHARED,
    ) -> Item:
        """Into this person's basket; stock only changes at finish_shopping.

        `menge` sets the pieces (not adds); `mhd` dates them (kept if omitted).
        """
        async with self._lock:
            item = self._active_item(item_id)
            if menge is None:
                menge = (
                    item.gebinde
                    if item.gebinde > 1
                    else max(1, item.soll - item.bestand)
                )
                if item.vormerkung:
                    menge = max(menge, int(item.vormerkung.get("menge") or 1))
            if menge < 1:
                raise _error("invalid_amount")
            if mhd:
                try:
                    date.fromisoformat(mhd)
                except ValueError as err:
                    raise _error("invalid_mhd") from err
            _, old_mhd = self.own_basket(item, person)
            if person != SHARED:
                item.koerbe.pop(SHARED, None)  # the shared pieces become theirs
            item.koerbe[person] = {"menge": menge, "mhd": mhd or old_mhd}
            await self._commit()
            return item

    async def async_take_from_basket(self, item_id: str, person: str = SHARED) -> Item:
        async with self._lock:
            item = self._items.get(item_id)
            if item is None:
                raise _error("item_not_found")
            item.koerbe.pop(person, None)
            item.koerbe.pop(SHARED, None)
            await self._commit()
            return item

    @staticmethod
    def _bought_once(item: Item) -> bool:
        """A one-off purchase arrived: from now on stock only, off the list."""
        if not item.einmal:
            return False
        item.einmal = False
        item.nachkauf = False
        return True

    async def async_finish_shopping(
        self, quelle: str = "system", person: str = SHARED
    ) -> LogEntry | None:
        """Bring this person's basket home: add its pieces to the stock.

        Only their own basket (and the shared one) is booked; others may still
        be shopping. Every item gets its own restock entry; one "finish" entry
        groups them and holds the basket, so the purchase can be undone at once.
        """
        async with self._lock:
            now = dt_util.utcnow().isoformat()
            parts: list[LogEntry] = []
            korb: list[dict] = []
            for item in self._items.values():
                menge, mhd = self.own_basket(item, person)
                if item.status != "aktiv":
                    item.koerbe = {}
                    continue
                if not menge:
                    continue
                korb.append(
                    {
                        "id": item.id,
                        "menge": menge,
                        "mhd": mhd,
                        "gekauft": item.gekauft,
                        "vormerkung": item.vormerkung,
                    }
                )
                item.vormerkung = None
                item.koerbe.pop(person, None)
                item.koerbe.pop(SHARED, None)
                item.gekauft = now
                vorher = item.bestand
                daten = self._move_stock(item, vorher + menge, new_mhd=mhd)
                if self._bought_once(item):
                    daten = {**(daten or {}), "einmal": True}
                entry = self._write_log(
                    item.id, "restock", vorher, item.bestand, quelle
                )
                entry.daten = daten
                parts.append(entry)
            self.shopping_finished_at = now
            skipped = [i.id for i in self._items.values() if i.ausgesetzt]
            for i in self._items.values():
                i.ausgesetzt = False  # "not this time" lasts one purchase
            finish = None
            if parts:
                finish = self._write_log("", "finish", 0, len(parts), quelle)
                finish.daten = {
                    "buchungen": [e.id for e in parts],
                    "korb": korb,
                    "person": person,
                    "ausgesetzt": skipped,
                }
                for e in parts:
                    e.daten = {**(e.daten or {}), "teil_von": finish.id}
            await self._commit()
            return finish

    async def _undo_finish(self, finish: LogEntry, quelle: str) -> LogEntry:
        """Take a whole purchase back: stock down, back into that basket."""
        ids = set(finish.daten["buchungen"])
        person = finish.daten.get("person", SHARED)
        for part in self._log:
            if part.id not in ids or part.rueckgaengig:
                continue
            item = self._items.get(part.item_id)
            if item is None:
                continue
            nachher = max(0, item.bestand - (part.nachher - part.vorher))
            self._move_stock(item, nachher, hint=part.daten)
            if (part.daten or {}).get("einmal"):
                item.einmal, item.nachkauf = True, True
            part.rueckgaengig = True
        for b in finish.daten["korb"]:
            item = self._items.get(b["id"])
            if item is None or item.status != "aktiv":
                continue
            # entries written by 0.2 used "korb"/"korb_mhd"
            menge = b.get("menge", b.get("korb", 0))
            mhd = b.get("mhd", b.get("korb_mhd"))
            have = item.koerbe.get(person, {"menge": 0, "mhd": None})
            item.koerbe[person] = {
                "menge": int(have.get("menge") or 0) + menge,
                "mhd": have.get("mhd") or mhd,
            }
            item.gekauft = b["gekauft"]
            if b.get("vormerkung"):
                item.vormerkung = b["vormerkung"]
        for iid in finish.daten.get("ausgesetzt", []):
            if iid in self._items:
                self._items[iid].ausgesetzt = True
        finish.rueckgaengig = True
        entry = self._write_log("", "undo", finish.nachher, 0, quelle)
        entry.daten = {"finish": finish.id}
        await self._commit()
        return entry

    async def async_add_to_list(
        self, item_id: str, menge: int | None = None, fuer: str = SHARED
    ) -> Item:
        """Put an item on the list by hand; the stock stays as it is.

        Without `menge`: up to the target (at least 1). Again for the same item
        changes the amount and the person instead of adding a second entry.
        """
        async with self._lock:
            item = self._active_item(item_id)
            if menge is None:
                menge = max(1, item.soll - item.bestand)
            if menge < 1:
                raise _error("invalid_amount")
            item.vormerkung = {"menge": menge, "fuer": fuer}
            item.ausgesetzt = False
            await self._commit()
            return item

    async def async_remove_from_list(self, item_id: str) -> Item:
        """Off the list: drops a manual entry; a low item is skipped this time."""
        async with self._lock:
            item = self._active_item(item_id)
            if item.vormerkung:
                item.vormerkung = None
            elif self.is_low(item):
                item.ausgesetzt = True
            await self._commit()
            return item

    @property
    def wishes(self) -> list[dict]:
        return list(self._wishes)

    async def async_add_wish(
        self, text: str, menge: int = 1, person: str = SHARED
    ) -> dict:
        """Note something to buy that is not an item yet."""
        text = text.strip()
        if not text:
            raise _error("invalid_name")
        if menge < 1:
            raise _error("invalid_amount")
        async with self._lock:
            if len(self._wishes) >= MAX_WISHES:
                raise _error("too_many_wishes")
            wish = {
                "id": uuid.uuid4().hex,
                "text": text,
                "menge": menge,
                "person": person,
                "erstellt": dt_util.utcnow().isoformat(),
            }
            self._wishes.append(wish)
            await self._commit()
            return wish

    async def async_remove_wish(self, wish_id: str) -> dict:
        """Done (bought, or no longer wanted)."""
        async with self._lock:
            for n, w in enumerate(self._wishes):
                if w["id"] == wish_id:
                    del self._wishes[n]
                    await self._commit()
                    return w
            raise _error("wish_not_found")

    def snapshot(
        self, person: str = SHARED, names: dict[str, str] | None = None
    ) -> dict:
        """Full state for the cards, seen by one person.

        `korb`/`korb_mhd` of an item are that person's basket; `korb_andere`
        lists what others have in their baskets (to avoid buying twice).
        """
        names = names or {}
        item_names = {i.id: i.name for i in self._items.values()}
        items = []
        mine: list[str] = []
        others: list[str] = []
        for i in self.items:
            d = i.to_dict()
            del d["koerbe"]
            menge, mhd = self.own_basket(i, person)
            d["korb"], d["korb_mhd"] = (menge or None), (mhd if menge else None)
            if i.vormerkung:
                fuer = i.vormerkung.get("fuer") or ""
                d["vormerkung"] = {**i.vormerkung, "von": names.get(fuer, fuer)}
            d["korb_andere"] = [
                {"name": names.get(k, k), "menge": b.get("menge")}
                for k, b in i.koerbe.items()
                if k not in (person, SHARED) and b.get("menge")
            ]
            if i.status == "aktiv" and menge:
                mine.append(i.id)
            elif i.status == "aktiv" and d["korb_andere"]:
                others.append(i.id)
            items.append(d)
        return {
            "items": items,
            "missing": [i.id for i in self.missing()],
            "basket": mine,
            "basket_andere": others,
            "recent": [
                {
                    **{k: v for k, v in e.to_dict().items() if k != "daten"},
                    "item_name": item_names.get(e.item_id, ""),
                }
                for e in self.recent(5)
            ],
            "shopping_finished_at": self.shopping_finished_at,
            "wishes": [
                {**w, "von": names.get(w["person"], w["person"]) if w["person"] else ""}
                for w in self._wishes
            ],
            "warn_tage": self.warn_days,
            "shops": sorted(
                {s for i in self._items.values() for s in i.laeden},
                key=str.casefold,
            ),
        }

    def known_item_for_ean(self, ean: str) -> Item | None:
        """Non-archived item with this EAN (weighed goods: article part)."""
        ean = normalize_ean(ean)
        return next(
            (
                i
                for i in self._items.values()
                if ean in i.all_eans() and i.status != "archiviert"
            ),
            None,
        )

    # --- photos ----------------------------------------------------------

    def photos(self, ids: list[str]) -> dict[str, str]:
        return {i: self._photos[i] for i in ids if i in self._photos}

    async def async_set_photo(self, item_id: str, data: str) -> None:
        """Store (or with empty data remove) the photo of an item."""
        async with self._lock:
            item = self._items.get(item_id)
            if item is None:
                raise _error("item_not_found")
            if data:
                if len(data) > MAX_PHOTO_CHARS or not re.match(
                    r"^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$", data
                ):
                    raise _error("invalid_photo")
                self._photos[item_id] = data
            else:
                self._photos.pop(item_id, None)
            item.foto_v += 1
            await self._photo_store.async_save({"photos": self._photos})
            await self._commit()
