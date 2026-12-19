"""Nachschub: Vorrat, der sich selbst pflegt."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .data import NachschubData
from .services import async_setup_services, async_unload_services
from .websocket import async_setup_websocket


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Nachschub from a config entry."""
    data = NachschubData(hass)
    await data.async_load()
    hass.data[DOMAIN] = data
    async_setup_services(hass)
    async_setup_websocket(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    async_unload_services(hass)
    hass.data.pop(DOMAIN, None)
    return True
