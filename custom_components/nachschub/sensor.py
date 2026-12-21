"""Sensors of Nachschub."""

from __future__ import annotations

from datetime import date
from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_track_time_change
from homeassistant.util import dt as dt_util

from .const import DOMAIN, SIGNAL_UPDATED
from .data import NachschubData


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    data: NachschubData = hass.data[DOMAIN]
    known: set[str] = set()

    @callback
    def _add_new() -> None:
        new = [ItemSensor(data, i.id) for i in data.items if i.id not in known]
        known.update(e.item_id for e in new)
        if new:
            async_add_entities(new)

    async_add_entities([MissingSensor(data), ExpiringSensor(data)])
    _add_new()
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_UPDATED, _add_new))


class _Base(SensorEntity):
    _attr_should_poll = False

    def __init__(self, data: NachschubData) -> None:
        self._data = data

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(
            async_dispatcher_connect(self.hass, SIGNAL_UPDATED, self._refresh)
        )

    @callback
    def _refresh(self) -> None:
        self.async_write_ha_state()


class ItemSensor(_Base):
    """Stock of one item."""

    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:package-variant"

    def __init__(self, data: NachschubData, item_id: str) -> None:
        super().__init__(data)
        self.item_id = item_id
        self._attr_unique_id = item_id

    @property
    def _item(self):
        return self._data.get(self.item_id)

    @property
    def name(self) -> str:
        item = self._item
        return item.name if item else self.item_id

    @property
    def available(self) -> bool:
        item = self._item
        return item is not None and item.status == "aktiv"

    @property
    def native_value(self) -> int | None:
        item = self._item
        return item.bestand if item else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        item = self._item
        if item is None:
            return {}
        return {
            "soll": item.soll,
            "schwelle": item.schwelle,
            "fehlt": item.nachkauf and item.bestand <= item.schwelle,
            "vorgemerkt": (item.vormerkung or {}).get("menge"),
            "nachkauf": item.nachkauf,
            "favorit": item.favorit,
            "einmal": item.einmal,
        }


class MissingSensor(_Base):
    """Number of missing items."""

    _attr_unique_id = "missing_count"
    _attr_has_entity_name = True
    _attr_translation_key = "missing_count"
    _attr_icon = "mdi:cart-arrow-down"

    @property
    def native_value(self) -> int:
        return len(self._data.missing())


class ExpiringSensor(_Base):
    """Items whose best-before date is near or past (threshold in the options)."""

    _attr_unique_id = "expiring_count"
    _attr_has_entity_name = True
    _attr_translation_key = "expiring_count"
    _attr_icon = "mdi:calendar-alert"

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        # the date changes without any data change: refresh shortly after midnight
        self.async_on_remove(
            async_track_time_change(
                self.hass, self._midnight, hour=0, minute=1, second=0
            )
        )

    @callback
    def _midnight(self, _now) -> None:
        """Runs in the event loop (a plain lambda would run in a worker thread)."""
        self.async_write_ha_state()

    @property
    def native_value(self) -> int:
        return len(self._data.expiring())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        today = dt_util.now().date()
        return {
            "tage": self._data.warn_days,
            "artikel": [
                {
                    "name": i.name,
                    "mhd": i.mhd,
                    "in_tagen": (date.fromisoformat(i.mhd) - today).days,
                }
                for i in self._data.expiring()
            ],
        }
