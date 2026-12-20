"""Nachschub: Vorrat, der sich selbst pflegt."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.typing import ConfigType

from .cards import async_register_cards, async_unregister_cards
from .const import CONF_WARN_DAYS, DEFAULT_WARN_DAYS, DOMAIN, SIGNAL_UPDATED
from .data import NachschubData
from .services import async_setup_services
from .websocket import async_setup_websocket

PLATFORMS = ["sensor"]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the actions once; they answer "not loaded" without an entry."""
    async_setup_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Nachschub from a config entry."""
    data = NachschubData(hass)
    await data.async_load()
    data.warn_days = entry.options.get(CONF_WARN_DAYS, DEFAULT_WARN_DAYS)
    hass.data[DOMAIN] = data
    async_setup_websocket(hass)
    await async_register_cards(hass)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    return True


async def _options_updated(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Apply changed options without a reload."""
    data: NachschubData = hass.data[DOMAIN]
    data.warn_days = entry.options.get(CONF_WARN_DAYS, DEFAULT_WARN_DAYS)
    async_dispatcher_send(hass, SIGNAL_UPDATED)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    async_unregister_cards(hass)
    data: NachschubData | None = hass.data.pop(DOMAIN, None)
    if data is not None:
        await data.async_flush()
    return True
