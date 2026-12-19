"""Catalog and log persistence."""

from __future__ import annotations

import asyncio

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import STORAGE_CATALOG, STORAGE_LOG
from .models import Item, LogEntry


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
