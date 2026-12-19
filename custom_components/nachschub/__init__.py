"""Nachschub: Vorrat, der sich selbst pflegt."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .cards import async_register_cards, async_unregister_cards
from .const import DOMAIN
from .data import NachschubData
from .services import async_setup_services, async_unload_services
from .websocket import async_setup_websocket

PLATFORMS = ["sensor"]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Nachschub from a config entry."""
    data = NachschubData(hass)
    await data.async_load()
    hass.data[DOMAIN] = data
    async_setup_services(hass)
    async_setup_websocket(hass)
    await async_register_cards(hass)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    async_unregister_cards(hass)
    async_unload_services(hass)
    hass.data.pop(DOMAIN, None)
    return True
