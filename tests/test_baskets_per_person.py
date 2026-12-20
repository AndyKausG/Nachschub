"""Baskets per person: each one books only their own."""

from homeassistant.core import Context

from custom_components.nachschub.const import DOMAIN, STORAGE_CATALOG

from .basket import korb, korb_mhd
from .test_actions import data, item  # noqa: F401
from .test_websocket import subscribe


async def as_user(hass, user_id, action, **fields):
    return await hass.services.async_call(
        DOMAIN,
        action,
        fields,
        blocking=True,
        context=Context(user_id=user_id),
        return_response=action == "finish_shopping",
    )


async def test_finish_books_only_own_basket(hass, data):  # noqa: F811
    await as_user(hass, "andy", "put_in_basket", item_id="i1", menge=2)
    await as_user(hass, "angelika", "put_in_basket", item_id="i1", menge=1)
    it = data.get("i1")
    assert korb(it, "andy") == 2 and korb(it, "angelika") == 1
    before = it.bestand
    res = await as_user(hass, "andy", "finish_shopping")
    it = data.get("i1")
    assert it.bestand == before + 2
    assert korb(it, "andy") is None
    assert korb(it, "angelika") == 1
    # undo gives it back to andy, not to the shared basket
    await hass.services.async_call(
        DOMAIN, "undo", {"log_id": res["log_id"]}, blocking=True
    )
    it = data.get("i1")
    assert it.bestand == before
    assert it.koerbe["andy"]["menge"] == 2
    assert "" not in it.koerbe


async def test_shared_basket_is_booked_by_whoever_finishes(hass, data):  # noqa: F811
    await hass.services.async_call(
        DOMAIN, "put_in_basket", {"item_id": "i1", "menge": 1}, blocking=True
    )
    it = data.get("i1")
    assert korb(it, "andy") == 1 and korb(it, "angelika") == 1  # both see it
    before = it.bestand
    await as_user(hass, "angelika", "finish_shopping")
    assert data.get("i1").bestand == before + 1
    assert data.get("i1").koerbe == {}


async def test_taking_over_the_shared_basket(hass, data):  # noqa: F811
    await hass.services.async_call(
        DOMAIN,
        "put_in_basket",
        {"item_id": "i1", "menge": 1, "mhd": "2027-05-01"},
        blocking=True,
    )
    await as_user(hass, "andy", "put_in_basket", item_id="i1", menge=3)
    it = data.get("i1")
    assert it.koerbe == {"andy": {"menge": 3, "mhd": "2027-05-01"}}
    await as_user(hass, "andy", "take_from_basket", item_id="i1")
    assert data.get("i1").koerbe == {}


async def test_person_field_overrides_the_user(hass, data):  # noqa: F811
    await as_user(hass, "tablet", "put_in_basket", item_id="i1", person="Andy")
    assert "Andy" in data.get("i1").koerbe


async def test_snapshot_is_personal(hass, data, hass_ws_client, hass_admin_user):  # noqa: F811
    await as_user(hass, "angelika", "put_in_basket", item_id="i1", menge=2)
    client = await hass_ws_client(hass)
    snap = await subscribe(client)
    i1 = next(i for i in snap["items"] if i["id"] == "i1")
    assert snap["basket"] == [] and snap["basket_andere"] == ["i1"]
    assert i1["korb"] is None
    assert i1["korb_andere"] == [{"name": "angelika", "menge": 2}]
    assert "koerbe" not in i1
    await as_user(hass, hass_admin_user.id, "put_in_basket", item_id="i1", menge=1)
    snap = (await client.receive_json())["event"]
    i1 = next(i for i in snap["items"] if i["id"] == "i1")
    assert snap["basket"] == ["i1"] and snap["basket_andere"] == []
    assert i1["korb"] == 1


async def test_snapshot_uses_user_names(hass, data, hass_ws_client):  # noqa: F811
    user = await hass.auth.async_create_user("Angelika")
    await as_user(hass, user.id, "put_in_basket", item_id="i1", menge=2)
    client = await hass_ws_client(hass)
    snap = await subscribe(client)
    i1 = next(i for i in snap["items"] if i["id"] == "i1")
    assert i1["korb_andere"] == [{"name": "Angelika", "menge": 2}]


async def test_subscribe_with_person(hass, data, hass_ws_client):  # noqa: F811
    await as_user(hass, "x", "put_in_basket", item_id="i1", person="Andy")
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "nachschub/subscribe", "person": "Andy"})
    assert (await client.receive_json())["success"]
    snap = (await client.receive_json())["event"]
    assert snap["basket"] == ["i1"]


async def test_merge_keeps_baskets_per_person(hass, data):  # noqa: F811
    from .test_catalog_actions import add  # noqa: PLC0415

    b = (await add(hass, name="Salami 2"))["id"]
    await as_user(
        hass, "andy", "put_in_basket", item_id="i1", menge=1, mhd="2027-02-01"
    )
    await as_user(hass, "andy", "put_in_basket", item_id=b, menge=2, mhd="2027-01-01")
    await as_user(hass, "angelika", "put_in_basket", item_id=b, menge=1)
    await hass.services.async_call(
        DOMAIN, "merge_items", {"source_id": b, "target_id": "i1"}, blocking=True
    )
    it = data.get("i1")
    assert it.koerbe["andy"] == {"menge": 3, "mhd": "2027-01-01"}
    assert korb(it, "angelika") == 1 and korb_mhd(it, "angelika") is None


async def test_migration_makes_the_old_basket_shared(hass, hass_storage):
    from pytest_homeassistant_custom_component.common import (  # noqa: PLC0415
        MockConfigEntry,
    )

    old = item(chargen=[]).to_dict()
    del old["koerbe"]
    old.update(korb=2, korb_mhd="2027-04-01")
    hass_storage[STORAGE_CATALOG] = {
        "version": 2,
        "minor_version": 1,
        "key": STORAGE_CATALOG,
        "data": {"items": [old], "shopping_finished_at": None},
    }
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    it = hass.data[DOMAIN].get("i1")
    assert it.koerbe == {"": {"menge": 2, "mhd": "2027-04-01"}}
