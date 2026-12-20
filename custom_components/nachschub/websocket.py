"""Websocket API of Nachschub."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .barcode import (
    LookupFailed,
    async_lookup,
    is_valid_ean,
    is_variable_code,
    normalize_ean,
)
from .const import DOMAIN, SIGNAL_UPDATED


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nachschub/subscribe",
        vol.Optional("person"): vol.All(str, vol.Length(max=60)),
    }
)
@websocket_api.async_response
async def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Push the state, as this person sees it, now and after every change."""
    if hass.data.get(DOMAIN) is None:
        connection.send_error(msg["id"], "not_loaded", "Nachschub is not loaded")
        return
    person = msg.get("person") or connection.user.id
    names = {u.id: u.name for u in await hass.auth.async_get_users() if u.name}

    @callback
    def _send() -> None:
        current = hass.data.get(DOMAIN)
        if current is not None:
            connection.send_message(
                websocket_api.event_message(msg["id"], current.snapshot(person, names))
            )

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_UPDATED, _send
    )
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command(
    {vol.Required("type"): "nachschub/lookup_barcode", vol.Required("ean"): str}
)
@websocket_api.async_response
async def ws_lookup_barcode(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Known item for the EAN, else product data from Open Food Facts."""
    data = hass.data.get(DOMAIN)
    ean = msg["ean"].strip()
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "Nachschub is not loaded")
        return
    if not is_valid_ean(ean):
        connection.send_error(msg["id"], "invalid_ean", "Invalid EAN")
        return
    variable = is_variable_code(ean)
    known = data.known_item_for_ean(ean)
    if known is not None:
        connection.send_result(
            msg["id"],
            {"known_item_id": known.id, "product": None, "lookup_failed": False},
        )
        return
    if variable:
        # in-store code: no product database knows it
        connection.send_result(
            msg["id"],
            {
                "known_item_id": None,
                "product": None,
                "lookup_failed": False,
                "variable": True,
                "ean": normalize_ean(ean),
            },
        )
        return
    try:
        info = await async_lookup(hass, ean)
    except LookupFailed:
        connection.send_result(
            msg["id"], {"known_item_id": None, "product": None, "lookup_failed": True}
        )
        return
    connection.send_result(
        msg["id"],
        {
            "known_item_id": None,
            "product": info.to_dict() if info else None,
            "lookup_failed": False,
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nachschub/set_photo",
        vol.Required("item_id"): str,
        vol.Required("data"): str,
    }
)
@websocket_api.async_response
async def ws_set_photo(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Store a small photo (data URL) for an item; empty data removes it."""
    data = hass.data.get(DOMAIN)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "Nachschub is not loaded")
        return
    try:
        await data.async_set_photo(msg["item_id"], msg["data"])
    except ServiceValidationError as err:
        connection.send_error(msg["id"], err.translation_key or "error", str(err))
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): "nachschub/get_photos", vol.Required("ids"): [str]}
)
@callback
def ws_get_photos(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Return the photos (data URLs) for the given item ids."""
    data = hass.data.get(DOMAIN)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "Nachschub is not loaded")
        return
    connection.send_result(msg["id"], data.photos(msg["ids"]))


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_lookup_barcode)
    websocket_api.async_register_command(hass, ws_set_photo)
    websocket_api.async_register_command(hass, ws_get_photos)
