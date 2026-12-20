"""Tests for catalog maintenance, finish_shopping, get_stock (Task 4)."""

import pytest
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.const import DOMAIN

from .basket import korb
from .test_actions import call, data  # noqa: F401


async def add(hass, **kw):
    res = await hass.services.async_call(
        DOMAIN, "add_item", kw, blocking=True, return_response=True
    )
    return res["item"]


async def test_add_item_defaults(hass, data):  # noqa: F811
    res = await add(hass, name="Mais", soll=4)
    item = data.get(res["id"])
    assert (item.name, item.soll, item.bestand, item.schwelle, item.status) == (
        "Mais",
        4,
        4,
        0,
        "aktiv",
    )
    assert item.symbol == "📦"


async def test_add_item_with_ean_and_gruppe(hass, data):  # noqa: F811
    res = await add(hass, name="Milch", gruppe="Kühl", ean="4012345678901", bestand=0)
    item = data.get(res["id"])
    assert (item.gruppe, item.ean, item.bestand) == ("Kühl", "4012345678901", 0)


@pytest.mark.parametrize(
    "kw,key",
    [
        ({"name": "  "}, "invalid_name"),
        ({"name": "Salami"}, "duplicate_name"),
        ({"name": "salami"}, "duplicate_name"),
        ({"name": "X", "soll": 0}, "invalid_soll"),
        ({"name": "X", "schwelle": -1}, "invalid_schwelle"),
        ({"name": "X", "ean": "123"}, "invalid_ean"),
        ({"name": "X", "ean": "abcdefgh"}, "invalid_ean"),
    ],
)
async def test_add_item_validation(hass, data, kw, key):  # noqa: F811
    before = len(data.items)
    with pytest.raises(ServiceValidationError) as err:
        await add(hass, **kw)
    assert err.value.translation_key == key
    assert len(data.items) == before


async def test_duplicate_ean_rejected_but_archived_ok(hass, data):  # noqa: F811
    await add(hass, name="A", ean="4012345678901")
    with pytest.raises(ServiceValidationError) as err:
        await add(hass, name="B", ean="4012345678901")
    assert err.value.translation_key == "duplicate_ean"
    a = next(i for i in data.items if i.name == "A")
    await call(hass, "update_item", item_id=a.id, status="archiviert")
    await add(hass, name="B", ean="4012345678901")


async def test_update_item_fields_and_status(hass, data):  # noqa: F811
    await call(
        hass,
        "update_item",
        item_id="i1",
        name="Salami fein",
        soll=5,
        schwelle=1,
        gruppe="Kühl",
        status="pausiert",
    )
    i = data.get("i1")
    assert (i.name, i.soll, i.schwelle, i.gruppe, i.status) == (
        "Salami fein",
        5,
        1,
        "Kühl",
        "pausiert",
    )
    await call(hass, "update_item", item_id="i1", gruppe="")
    assert data.get("i1").gruppe is None


async def test_update_unknown_and_invalid(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "update_item", item_id="nope", name="x")
    assert err.value.translation_key == "item_not_found"
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "update_item", item_id="i1", soll=0)
    assert err.value.translation_key == "invalid_soll"
    assert data.get("i1").soll == 3


async def test_update_cannot_set_bestand(hass, data):  # noqa: F811
    from voluptuous import Invalid

    with pytest.raises((Invalid, ServiceValidationError)):
        await call(hass, "update_item", item_id="i1", bestand=9)


async def test_basket_changes_stock_only_at_finish(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    assert [i.id for i in data.missing()] == ["i1"]
    await call(hass, "put_in_basket", item_id="i1")
    # still missing at home: the goods are not there yet
    assert data.get("i1").bestand == 0
    assert [i.id for i in data.missing()] == ["i1"]
    assert [i.id for i in data.basket()] == ["i1"]
    await call(hass, "take_from_basket", item_id="i1")
    assert data.basket() == []
    await call(hass, "put_in_basket", item_id="i1")
    await call(hass, "finish_shopping", quelle="Andy")
    assert data.basket() == []
    assert data.get("i1").bestand == data.get("i1").soll
    assert data.missing() == []
    assert data.shopping_finished_at is not None
    entry = data.recent(1)[0]
    assert (entry.art, entry.quelle) == ("finish", "Andy")
    await call(hass, "undo")  # undo of the whole purchase
    assert data.get("i1").bestand == 0


async def test_finish_shopping_stamps_gekauft_only_for_basket_items(hass, data):  # noqa: F811
    await call(hass, "put_in_basket", item_id="i1")
    await call(hass, "finish_shopping")
    assert data.get("i1").gekauft is not None
    others = [i for i in data.items if i.id != "i1"]
    assert all(i.gekauft is None for i in others)
    assert data.snapshot()["items"][0].keys() >= {"gekauft"}


async def test_basket_adds_to_current_stock(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "put_in_basket", item_id="i1", menge=2)
    await call(hass, "set_stock", item_id="i1", menge=1)  # used meanwhile at home
    await call(hass, "finish_shopping")
    assert data.get("i1").bestand == 3


async def test_basket_default_amount_multipack(hass, data):  # noqa: F811
    res = await add(hass, name="Mais P", soll=6, gebinde=3)
    await call(hass, "set_stock", item_id=res["id"], menge=1)
    await call(hass, "put_in_basket", item_id=res["id"])
    assert korb(data.get(res["id"])) == 3
    await call(hass, "finish_shopping")
    assert data.get(res["id"]).bestand == 4


async def test_paused_item_not_in_missing_nor_basket(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "put_in_basket", item_id="i1")
    await call(hass, "update_item", item_id="i1", status="pausiert")
    assert data.basket() == []
    await call(hass, "update_item", item_id="i1", status="aktiv")
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "update_item", item_id="i1", status="archiviert")
    assert data.missing() == []


async def test_get_stock_response(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    res = await hass.services.async_call(
        DOMAIN, "get_stock", {}, blocking=True, return_response=True
    )
    assert res["missing"] == ["i1"]
    assert {i["id"] for i in res["items"]} == {"i1", "p"}


async def test_no_delete_action(hass, data):  # noqa: F811
    assert not hass.services.has_service(DOMAIN, "delete_item")


async def test_actions_say_not_loaded_without_entry(hass, data):  # noqa: F811
    from homeassistant.exceptions import ServiceValidationError

    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert hass.services.has_service(DOMAIN, "consume")
    with pytest.raises(ServiceValidationError) as err:
        await hass.services.async_call(
            DOMAIN, "consume", {"item_id": "i1"}, blocking=True
        )
    assert err.value.translation_key == "not_loaded"


async def test_overlong_name_is_rejected(hass, data):  # noqa: F811
    import voluptuous as vol

    with pytest.raises(vol.Invalid):
        await add(hass, name="x" * 81)
