"""Stage-2 data: shops, MHD, check_stock, photos, packaging."""

import pytest
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401

JPEG = "data:image/jpeg;base64,/9j/4AAQSkZJRg=="


async def test_new_fields_roundtrip(hass, data):  # noqa: F811
    res = await add(
        hass,
        name="Salami 2",
        laeden=["Lidl", " Metzger ", "Lidl"],
        verderblich=True,
        haltbarkeit_tage=7,
        packung="200 g",
        kategorie="Wurst",
    )
    item = data.get(res["id"])
    assert item.laeden == ["Lidl", "Metzger"]
    assert (item.verderblich, item.haltbarkeit_tage) == (True, 7)
    assert (item.packung, item.kategorie, item.mhd, item.foto_v) == (
        "200 g",
        "Wurst",
        None,
        0,
    )


async def test_shops_are_union_in_snapshot(hass, data):  # noqa: F811
    await add(hass, name="A", laeden=["Lidl", "dm"])
    await add(hass, name="B", laeden=["Metzger"])
    assert data.snapshot()["shops"] == ["dm", "Lidl", "Metzger"]


@pytest.mark.parametrize(
    "kw,key",
    [
        ({"haltbarkeit_tage": 0}, "invalid_haltbarkeit"),
        ({"mhd": "24.12.2026"}, "invalid_mhd"),
        ({"mhd": "2026-13-40"}, "invalid_mhd"),
    ],
)
async def test_validation(hass, data, kw, key):  # noqa: F811
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, "update_item", item_id="i1", **kw)
    assert err.value.translation_key == key


async def test_mhd_set_and_clear(hass, data):  # noqa: F811
    await call(hass, "update_item", item_id="i1", mhd="2026-12-24")
    assert data.get("i1").mhd == "2026-12-24"
    await call(hass, "update_item", item_id="i1", mhd=None)
    assert data.get("i1").mhd is None


async def test_check_stock_keeps_value_logs_but_hides_from_recent(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")
    await call(hass, "check_stock", item_id="i1")
    assert data.get("i1").bestand == 2
    assert data.get("i1").geprueft is not None
    assert [e.art for e in data.recent()] == ["consume"]
    await call(hass, "undo")  # default undo skips check entries
    assert data.get("i1").bestand == 3


async def test_set_stock_marks_checked(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=1)
    assert data.get("i1").geprueft is not None


async def test_check_stock_inactive_rejected(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError):
        await call(hass, "check_stock", item_id="p")


async def test_photo_roundtrip_and_version(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    await client.send_json(
        {"id": 1, "type": "nachschub/set_photo", "item_id": "i1", "data": JPEG}
    )
    assert (await client.receive_json())["success"]
    assert data.get("i1").foto_v == 1
    await client.send_json(
        {"id": 2, "type": "nachschub/get_photos", "ids": ["i1", "p"]}
    )
    res = await client.receive_json()
    assert res["result"] == {"i1": JPEG}
    await client.send_json(
        {"id": 3, "type": "nachschub/set_photo", "item_id": "i1", "data": ""}
    )
    assert (await client.receive_json())["success"]
    assert data.get("i1").foto_v == 2
    await client.send_json({"id": 4, "type": "nachschub/get_photos", "ids": ["i1"]})
    assert (await client.receive_json())["result"] == {}


@pytest.mark.parametrize(
    "payload",
    ["data:text/html;base64,AAAA", "x" * 10, "data:image/jpeg;base64," + "A" * 400_000],
)
async def test_photo_rejects_bad_data(hass, data, hass_ws_client, payload):  # noqa: F811
    client = await hass_ws_client(hass)
    await client.send_json(
        {"id": 1, "type": "nachschub/set_photo", "item_id": "i1", "data": payload}
    )
    res = await client.receive_json()
    assert not res["success"]
    assert data.get("i1").foto_v == 0


async def test_photo_unknown_item(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    await client.send_json(
        {"id": 1, "type": "nachschub/set_photo", "item_id": "nope", "data": JPEG}
    )
    assert not (await client.receive_json())["success"]


async def test_photos_persist(hass, data, hass_ws_client):  # noqa: F811
    from custom_components.nachschub.data import NachschubData

    client = await hass_ws_client(hass)
    await client.send_json(
        {"id": 1, "type": "nachschub/set_photo", "item_id": "i1", "data": JPEG}
    )
    await client.receive_json()
    fresh = NachschubData(hass)
    await fresh.async_load()
    assert fresh.photos(["i1"]) == {"i1": JPEG}
    assert DOMAIN in hass.data


async def test_gebinde_restock_in_whole_packs(hass, data):  # noqa: F811
    res = await add(hass, name="Mais", soll=6, schwelle=1, gebinde=3)
    item_id = res["id"]
    await data.async_apply(item_id, "consume", 5, "t")  # 6 -> 1
    await data.async_apply(item_id, "restock", None, "t")
    # missing 5 -> 2 packs of 3 -> 7
    assert data.get(item_id).bestand == 7


async def test_gebinde_restock_min_one_pack(hass, data):  # noqa: F811
    res = await add(hass, name="Mais 2", soll=3, schwelle=3, gebinde=3)
    await data.async_apply(res["id"], "restock", None, "t")
    assert data.get(res["id"]).bestand == 6


async def test_gebinde_default_one_keeps_target(hass, data):  # noqa: F811
    res = await add(hass, name="Milch 2", soll=4)
    await data.async_apply(res["id"], "consume", 3, "t")
    await data.async_apply(res["id"], "restock", None, "t")
    assert data.get(res["id"]).bestand == 4


async def test_gebinde_invalid(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError) as err:
        await add(hass, name="X1", gebinde=0)
    assert err.value.translation_key == "invalid_gebinde"
