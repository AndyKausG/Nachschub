"""Websocket API of Nachschub."""

from __future__ import annotations

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .barcode import LookupFailed, async_lookup, is_valid_ean
from .const import DOMAIN, SIGNAL_UPDATED


@websocket_api.websocket_command({vol.Required("type"): "nachschub/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict
) -> None:
    """Push the full state now and after every change."""
    data = hass.data.get(DOMAIN)
    if data is None:
        connection.send_error(msg["id"], "not_loaded", "Nachschub is not loaded")
        return

    @callback
    def _send() -> None:
        current = hass.data.get(DOMAIN)
        if current is not None:
            connection.send_message(
                websocket_api.event_message(msg["id"], current.snapshot())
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
    known = data.known_item_for_ean(ean)
    if known is not None:
        connection.send_result(
            msg["id"],
            {"known_item_id": known.id, "product": None, "lookup_failed": False},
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


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_lookup_barcode)
