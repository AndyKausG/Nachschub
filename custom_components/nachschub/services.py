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
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from .const import DOMAIN

ACTIONS = ("consume", "restock", "set_stock", "check_stock")
_AMOUNT = vol.All(vol.Coerce(int), vol.Range(min=0))
_NAME = vol.All(str, vol.Length(max=80))
_SHORT = vol.All(str, vol.Length(max=60))
_ID = vol.All(str, vol.Length(max=64))
_COUNT = vol.All(vol.Coerce(int), vol.Range(min=-1_000_000, max=1_000_000))
# an item is given by its id or by its sensor (entity picker in automations)
_ONE_ENTITY = vol.Any(
    cv.entity_id, vol.All([cv.entity_id], vol.Length(min=1, max=1), lambda v: v[0])
)
_REF = {vol.Optional("item_id"): _ID, vol.Optional("entity_id"): _ONE_ENTITY}
_HAS_REF = cv.has_at_least_one_key("item_id", "entity_id")
_SCHEMA_BASE = vol.Schema(
    {
        **_REF,
        vol.Optional("menge"): vol.All(_AMOUNT, vol.Range(max=1_000_000)),
        vol.Optional("quelle"): _SHORT,
    }
)
_SCHEMA = vol.All(_SCHEMA_BASE, _HAS_REF)
_RESTOCK_SCHEMA = vol.All(_SCHEMA_BASE.extend({vol.Optional("mhd"): _SHORT}), _HAS_REF)
_UNDO_SCHEMA = vol.Schema({vol.Optional("log_id"): _ID, vol.Optional("quelle"): _SHORT})


_ITEM_FIELDS = {
    vol.Optional("symbol"): _SHORT,
    vol.Optional("gruppe"): vol.Any(None, _SHORT),
    vol.Optional("soll"): _COUNT,
    vol.Optional("schwelle"): _COUNT,
    vol.Optional("ean"): vol.Any(None, vol.All(str, vol.Length(max=20))),
    vol.Optional("laeden"): vol.All([_SHORT], vol.Length(max=30)),
    vol.Optional("verderblich"): bool,
    vol.Optional("haltbarkeit_tage"): vol.Any(None, vol.Coerce(int)),
    vol.Optional("mhd"): vol.Any(None, _SHORT),
    vol.Optional("packung"): vol.Any(None, _SHORT),
    vol.Optional("gebinde"): _COUNT,
    vol.Optional("kategorie"): vol.Any(None, vol.All(str, vol.Length(max=120))),
    vol.Optional("nachkauf"): bool,
    vol.Optional("einheit"): vol.Any(None, vol.All(str, vol.Length(max=20))),
    vol.Optional("favorit"): bool,
    vol.Optional("einmal"): bool,
}
_ADD_SCHEMA = vol.Schema(
    {
        vol.Required("name"): _NAME,
        vol.Optional("bestand"): _COUNT,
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
_BASKET_SCHEMA = vol.All(
    vol.Schema(
        {
            **_REF,
            vol.Optional("menge"): vol.All(vol.Coerce(int), vol.Range(min=1)),
            vol.Optional("mhd"): str,
            vol.Optional("person"): _SHORT,
        }
    ),
    _HAS_REF,
)
_TAKE_SCHEMA = vol.All(vol.Schema({**_REF, vol.Optional("person"): _SHORT}), _HAS_REF)
_FINISH_SCHEMA = vol.Schema(
    {vol.Optional("quelle"): str, vol.Optional("person"): _SHORT}
)
_LIST_SCHEMA = vol.All(
    vol.Schema(
        {
            **_REF,
            vol.Optional("menge"): vol.All(vol.Coerce(int), vol.Range(min=1, max=999)),
            vol.Optional("person"): _SHORT,
        }
    ),
    _HAS_REF,
)
_WISH_SCHEMA = vol.Schema(
    {
        vol.Required("text"): _NAME,
        vol.Optional("menge", default=1): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=999)
        ),
        vol.Optional("person"): _SHORT,
    }
)
_WISH_ID_SCHEMA = vol.Schema({vol.Required("wish_id"): _ID})
_EXPIRING_SCHEMA = vol.Schema(
    {vol.Optional("tage"): vol.All(vol.Coerce(int), vol.Range(min=0))}
)
_EAN_SCHEMA = vol.Schema({vol.Required("item_id"): str, vol.Required("ean"): str})
_UPDATE_SCHEMA = vol.Schema(
    {
        vol.Required("item_id"): str,
        vol.Optional("name"): _NAME,
        vol.Optional("status"): vol.In(["aktiv", "pausiert", "archiviert"]),
        vol.Optional("chargen"): [
            {
                vol.Required("mhd"): vol.Any(None, str),
                vol.Required("menge"): vol.Coerce(int),
            }
        ],
        **_ITEM_FIELDS,
    }
)


def _data(hass: HomeAssistant):
    """The loaded data; the actions exist even when the entry is not loaded."""
    data = hass.data.get(DOMAIN)
    if data is None:
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="not_loaded"
        )
    return data


def _iid(call: ServiceCall) -> str:
    """The item: its id, or the item whose sensor was picked."""
    if call.data.get("item_id"):
        return call.data["item_id"]
    entry = er.async_get(call.hass).async_get(call.data["entity_id"])
    if (
        entry is None
        or entry.platform != DOMAIN
        or entry.unique_id
        in (
            "missing_count",
            "expiring_count",
        )
    ):
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="item_not_found"
        )
    return entry.unique_id


def _person(call: ServiceCall) -> str:
    """Whose basket: the given person, else the calling user ("" = shared)."""
    return call.data.get("person") or call.context.user_id or ""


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
            await _data(hass).async_apply(
                _iid(call),
                "check" if art == "check_stock" else art,
                call.data.get("menge"),
                await _source(call),
                call.data.get("mhd"),
            )

        return handler

    for art in ACTIONS:
        schema = _RESTOCK_SCHEMA if art == "restock" else _SCHEMA
        hass.services.async_register(DOMAIN, art, _make(art), schema=schema)

    async def undo(call: ServiceCall) -> None:
        await _data(hass).async_undo(call.data.get("log_id"), await _source(call))

    hass.services.async_register(DOMAIN, "undo", undo, schema=_UNDO_SCHEMA)

    async def add_item(call: ServiceCall) -> ServiceResponse:
        item = await _data(hass).async_add_item(**call.data)
        return {"item": item.to_dict()}

    async def update_item(call: ServiceCall) -> ServiceResponse:
        fields = dict(call.data)
        item = await _data(hass).async_update_item(fields.pop("item_id"), **fields)
        return {"item": item.to_dict()}

    async def merge_items(call: ServiceCall) -> ServiceResponse:
        item = await _data(hass).async_merge_items(
            call.data["source_id"], call.data["target_id"], await _source(call)
        )
        return {"item": item.to_dict()}

    async def add_ean(call: ServiceCall) -> ServiceResponse:
        item = await _data(hass).async_add_ean(call.data["item_id"], call.data["ean"])
        return {"item": item.to_dict()}

    async def get_expiring(call: ServiceCall) -> ServiceResponse:
        data = _data(hass)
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
        await _data(hass).async_put_in_basket(
            _iid(call),
            call.data.get("menge"),
            call.data.get("mhd"),
            _person(call),
        )

    async def take_from_basket(call: ServiceCall) -> None:
        await _data(hass).async_take_from_basket(_iid(call), _person(call))

    async def finish_shopping(call: ServiceCall) -> ServiceResponse:
        entry = await _data(hass).async_finish_shopping(
            await _source(call), _person(call)
        )
        return {"log_id": entry.id if entry else None}

    async def add_wish(call: ServiceCall) -> ServiceResponse:
        wish = await _data(hass).async_add_wish(
            call.data["text"], call.data["menge"], _person(call)
        )
        return {"wish": wish}

    async def add_to_list(call: ServiceCall) -> None:
        # an explicit "" means the household ("für alle")
        fuer = call.data["person"] if "person" in call.data else _person(call)
        await _data(hass).async_add_to_list(_iid(call), call.data.get("menge"), fuer)

    async def remove_from_list(call: ServiceCall) -> None:
        await _data(hass).async_remove_from_list(_iid(call))

    async def remove_wish(call: ServiceCall) -> None:
        await _data(hass).async_remove_wish(call.data["wish_id"])

    async def get_stock(call: ServiceCall) -> ServiceResponse:
        data = _data(hass)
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
        DOMAIN, "take_from_basket", take_from_basket, schema=_TAKE_SCHEMA
    )
    hass.services.async_register(
        DOMAIN,
        "finish_shopping",
        finish_shopping,
        schema=_FINISH_SCHEMA,
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN, "add_wish", add_wish, schema=_WISH_SCHEMA, supports_response=optional
    )
    hass.services.async_register(
        DOMAIN, "remove_wish", remove_wish, schema=_WISH_ID_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, "add_to_list", add_to_list, schema=_LIST_SCHEMA
    )
    hass.services.async_register(
        DOMAIN, "remove_from_list", remove_from_list, schema=_TAKE_SCHEMA
    )
    hass.services.async_register(
        DOMAIN,
        "get_stock",
        get_stock,
        schema=vol.Schema({}),
        supports_response=SupportsResponse.ONLY,
    )
