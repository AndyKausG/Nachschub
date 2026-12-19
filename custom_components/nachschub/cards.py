"""Serve and auto-load the Lovelace cards."""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url, remove_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

from .const import DOMAIN

URL_BASE = "/nachschub"
JS_NAME = "nachschub-cards.js"
_KEY_STATIC = f"{DOMAIN}_static_registered"
_KEY_URL = f"{DOMAIN}_js_url"
_DIR = Path(__file__).parent / "frontend"


def _version(hass: HomeAssistant) -> str:
    js = _DIR / JS_NAME
    return str(int(js.stat().st_mtime)) if js.exists() else "0"


async def async_register_cards(hass: HomeAssistant) -> None:
    """Make the card JS reachable and load it on every frontend start."""
    if not hass.data.get(_KEY_STATIC):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BASE, str(_DIR), cache_headers=True)]
        )
        hass.data[_KEY_STATIC] = True
    version = await hass.async_add_executor_job(_version, hass)
    url = f"{URL_BASE}/{JS_NAME}?v={version}"
    add_extra_js_url(hass, url)
    hass.data[_KEY_URL] = url


def async_unregister_cards(hass: HomeAssistant) -> None:
    url = hass.data.pop(_KEY_URL, None)
    if url:
        remove_extra_js_url(hass, url)
