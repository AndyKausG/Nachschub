"""Actions of Nachschub."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.core import HomeAssistant, ServiceCall

from .const import DOMAIN

ACTIONS = ("consume", "restock", "set_stock")
ALL_ACTIONS = (*ACTIONS, "undo")

_AMOUNT = vol.All(vol.Coerce(int), vol.Range(min=0))
_SCHEMA = vol.Schema(
    {
        vol.Required("item_id"): str,
        vol.Optional("menge"): _AMOUNT,
        vol.Optional("quelle"): str,
    }
)


_UNDO_SCHEMA = vol.Schema({vol.Optional("log_id"): str, vol.Optional("quelle"): str})


async def _source(call: ServiceCall) -> str:
    if call.data.get("quelle"):
        return call.data["quelle"]
    user_id = call.context.user_id
    if user_id:
        user = await call.hass.auth.async_get_user(user_id)
        if user and user.name:
            return user.name
    return "system"


def async_setup_services(hass: HomeAssistant) -> None:
    """Register the actions."""

    def _make(art: str):
        async def handler(call: ServiceCall) -> None:
            await hass.data[DOMAIN].async_apply(
                call.data["item_id"], art, call.data.get("menge"), await _source(call)
            )

        return handler

    for art in ACTIONS:
        hass.services.async_register(DOMAIN, art, _make(art), schema=_SCHEMA)

    async def undo(call: ServiceCall) -> None:
        await hass.data[DOMAIN].async_undo(call.data.get("log_id"), await _source(call))

    hass.services.async_register(DOMAIN, "undo", undo, schema=_UNDO_SCHEMA)


def async_unload_services(hass: HomeAssistant) -> None:
    for art in ALL_ACTIONS:
        hass.services.async_remove(DOMAIN, art)
