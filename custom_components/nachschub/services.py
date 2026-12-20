"""Actions of Nachschub."""

from __future__ import annotations

from datetime import date

import voluptuous as vol
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
)
from homeassistant.util import dt as dt_util

from .const import DOMAIN

ACTIONS = ("consume", "restock", "set_stock", "check_stock")
ALL_ACTIONS = (
    *ACTIONS,
    "undo",
    "add_item",
    "update_item",
    "merge_items",
    "add_ean",
    "get_expiring",
    "put_in_basket",
    "take_from_basket",
    "finish_shopping",
    "get_stock",
)

_AMOUNT = vol.All(vol.Coerce(int), vol.Range(min=0))
_SCHEMA = vol.Schema(
    {
        vol.Required("item_id"): str,
        vol.Optional("menge"): _AMOUNT,
        vol.Optional("quelle"): str,
    }
)


_UNDO_SCHEMA = vol.Schema({vol.Optional("log_id"): str, vol.Optional("quelle"): str})


_ITEM_FIELDS = {
    vol.Optional("symbol"): str,
    vol.Optional("gruppe"): vol.Any(None, str),
    vol.Optional("soll"): vol.Coerce(int),
    vol.Optional("schwelle"): vol.Coerce(int),
    vol.Optional("ean"): vol.Any(None, str),
    vol.Optional("laeden"): [str],
    vol.Optional("verderblich"): bool,
    vol.Optional("haltbarkeit_tage"): vol.Any(None, vol.Coerce(int)),
    vol.Optional("mhd"): vol.Any(None, str),
    vol.Optional("packung"): vol.Any(None, str),
    vol.Optional("gebinde"): vol.Coerce(int),
    vol.Optional("kategorie"): vol.Any(None, str),
}
_ADD_SCHEMA = vol.Schema(
    {
        vol.Required("name"): str,
        vol.Optional("bestand"): vol.Coerce(int),
        **_ITEM_FIELDS,
    }
)
_MERGE_SCHEMA = vol.Schema(
    {
        vol.Required("source_id"): str,
        vol.Required("target_id"): str,
        vol.Optional("quelle"): str,
    }
)
_BASKET_SCHEMA = vol.Schema(
    {
        vol.Required("item_id"): str,
        vol.Optional("menge"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("mhd"): str,
    }
)
_ITEM_ONLY_SCHEMA = vol.Schema({vol.Required("item_id"): str})
_FINISH_SCHEMA = vol.Schema({vol.Optional("quelle"): str})
_EXPIRING_SCHEMA = vol.Schema(
    {vol.Optional("tage"): vol.All(vol.Coerce(int), vol.Range(min=0))}
)
_EAN_SCHEMA = vol.Schema({vol.Required("item_id"): str, vol.Required("ean"): str})
_UPDATE_SCHEMA = vol.Schema(
    {
        vol.Required("item_id"): str,
        vol.Optional("name"): str,
        vol.Optional("status"): vol.In(["aktiv", "pausiert", "archiviert"]),
        vol.Optional("korb_mhd"): vol.Any(None, str),
        vol.Optional("chargen"): [
            {
                vol.Required("mhd"): vol.Any(None, str),
                vol.Required("menge"): vol.Coerce(int),
            }
        ],
        **_ITEM_FIELDS,
    }
)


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
                call.data["item_id"],
                "check" if art == "check_stock" else art,
                call.data.get("menge"),
                await _source(call),
            )

        return handler

    for art in ACTIONS:
        hass.services.async_register(DOMAIN, art, _make(art), schema=_SCHEMA)

    async def undo(call: ServiceCall) -> None:
        await hass.data[DOMAIN].async_undo(call.data.get("log_id"), await _source(call))

    hass.services.async_register(DOMAIN, "undo", undo, schema=_UNDO_SCHEMA)

    async def add_item(call: ServiceCall) -> ServiceResponse:
        item = await hass.data[DOMAIN].async_add_item(**call.data)
        return {"item": item.to_dict()}

    async def update_item(call: ServiceCall) -> ServiceResponse:
        fields = dict(call.data)
        item = await hass.data[DOMAIN].async_update_item(
            fields.pop("item_id"), **fields
        )
        return {"item": item.to_dict()}

    async def merge_items(call: ServiceCall) -> ServiceResponse:
        item = await hass.data[DOMAIN].async_merge_items(
            call.data["source_id"], call.data["target_id"], await _source(call)
        )
        return {"item": item.to_dict()}

    async def add_ean(call: ServiceCall) -> ServiceResponse:
        item = await hass.data[DOMAIN].async_add_ean(
            call.data["item_id"], call.data["ean"]
        )
        return {"item": item.to_dict()}

    async def get_expiring(call: ServiceCall) -> ServiceResponse:
        data = hass.data[DOMAIN]
        today = dt_util.now().date()
        return {
            "items": [
                {
                    "id": i.id,
                    "name": i.name,
                    "mhd": i.mhd,
                    "in_tagen": (date.fromisoformat(i.mhd) - today).days,
                }
                for i in data.expiring(call.data.get("tage"))
            ]
        }

    async def put_in_basket(call: ServiceCall) -> None:
        await hass.data[DOMAIN].async_put_in_basket(
            call.data["item_id"], call.data.get("menge"), call.data.get("mhd")
        )

    async def take_from_basket(call: ServiceCall) -> None:
        await hass.data[DOMAIN].async_take_from_basket(call.data["item_id"])

    async def finish_shopping(call: ServiceCall) -> ServiceResponse:
        entry = await hass.data[DOMAIN].async_finish_shopping(await _source(call))
        return {"log_id": entry.id if entry else None}

    async def get_stock(call: ServiceCall) -> ServiceResponse:
        data = hass.data[DOMAIN]
        return {
            "items": [i.to_dict() for i in data.items],
            "missing": [i.id for i in data.missing()],
        }

    optional = SupportsResponse.OPTIONAL
    hass.services.async_register(
        DOMAIN, "add_item", add_item, schema=_ADD_SCHEMA, supports_response=optional
    )
    hass.services.async_register(
        DOMAIN,
        "update_item",
        update_item,
        schema=_UPDATE_SCHEMA,
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN,
        "merge_items",
        merge_items,
        schema=_MERGE_SCHEMA,
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN,
        "add_ean",
        add_ean,
        schema=_EAN_SCHEMA,
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN,
        "get_expiring",
        get_expiring,
        schema=_EXPIRING_SCHEMA,
        supports_response=SupportsResponse.ONLY,
    )
    hass.services.async_register(
        DOMAIN, "put_in_basket", put_in_basket, schema=_BASKET_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, "take_from_basket", take_from_basket, schema=_ITEM_ONLY_SCHEMA
    )
    hass.services.async_register(
        DOMAIN,
        "finish_shopping",
        finish_shopping,
        schema=_FINISH_SCHEMA,
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN,
        "get_stock",
        get_stock,
        schema=vol.Schema({}),
        supports_response=SupportsResponse.ONLY,
    )


def async_unload_services(hass: HomeAssistant) -> None:
    for art in ALL_ACTIONS:
        hass.services.async_remove(DOMAIN, art)
