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
    # one pack of 3 is bought, regardless of the target
    assert data.get(item_id).bestand == 4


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


async def test_merge_items(hass, data):  # noqa: F811
    a = await add(
        hass, name="Tomaten Lidl", soll=4, laeden=["Lidl"], ean="4006381333931"
    )
    b = await add(
        hass, name="Tomaten Aldi", soll=4, laeden=["Aldi"], ean="4012345678901"
    )
    await data.async_apply(a["id"], "consume", 2, "t")  # 2
    await data.async_apply(b["id"], "consume", 1, "t")  # 3
    target = await data.async_merge_items(b["id"], a["id"], "Andy")
    assert target.bestand == 5
    assert sorted(target.laeden) == ["Aldi", "Lidl"]
    assert target.weitere_eans == ["4012345678901"]
    assert data.get(b["id"]).status == "archiviert"
    assert data.get(b["id"]).ean is None
    assert data.known_item_for_ean("4012345678901").id == a["id"]
    assert data.recent(1)[0].art == "merge"


async def test_merge_undo_restores_both_items(hass, data):  # noqa: F811
    a = await add(hass, name="U1", soll=4, laeden=["Lidl"], ean="4006381333931")
    b = await add(hass, name="U2", soll=4, ean="4012345678901")
    await data.async_apply(b["id"], "consume", 1, "t")  # 3
    await data.async_merge_items(b["id"], a["id"], "x")
    assert data.get(a["id"]).bestand == 7
    entry = data.recent(1)[0]
    assert entry.art == "merge"
    assert "daten" not in data.snapshot()["recent"][0]
    await data.async_undo(entry.id, "x")
    ta, tb = data.get(a["id"]), data.get(b["id"])
    assert (ta.bestand, ta.laeden, ta.weitere_eans) == (4, ["Lidl"], [])
    assert (tb.bestand, tb.status, tb.ean) == (3, "aktiv", "4012345678901")
    assert data.known_item_for_ean("4012345678901").id == b["id"]
    with pytest.raises(ServiceValidationError) as err:
        await data.async_undo(entry.id, "x")
    assert err.value.translation_key == "already_undone"


async def test_default_undo_reverts_merge(hass, data):  # noqa: F811
    a = await add(hass, name="D1")
    b = await add(hass, name="D2")
    await data.async_merge_items(b["id"], a["id"], "x")
    await data.async_undo(None, "x")
    assert data.get(b["id"]).status == "aktiv"
    assert data.get(a["id"]).bestand == 1


async def test_merge_rejects_same_and_archived(hass, data):  # noqa: F811
    a = await add(hass, name="S1")
    b = await add(hass, name="S2")
    with pytest.raises(ServiceValidationError) as err:
        await data.async_merge_items(a["id"], a["id"], "x")
    assert err.value.translation_key == "merge_same"
    await data.async_update_item(b["id"], status="archiviert")
    with pytest.raises(ServiceValidationError) as err:
        await data.async_merge_items(b["id"], a["id"], "x")
    assert err.value.translation_key == "item_not_active"


async def test_add_ean_assigns_and_finds(hass, data):  # noqa: F811
    a = await add(hass, name="Sahne")
    b = await add(hass, name="Milch 3", ean="4006381333931")
    await data.async_add_ean(a["id"], "4012345678901")
    assert data.get(a["id"]).ean == "4012345678901"
    assert data.known_item_for_ean("4012345678901").id == a["id"]
    with pytest.raises(ServiceValidationError) as err:
        await data.async_add_ean(a["id"], "4006381333931")  # belongs to b
    assert err.value.translation_key == "duplicate_ean"
    with pytest.raises(ServiceValidationError) as err:
        await data.async_add_ean(a["id"], "123")
    assert err.value.translation_key == "invalid_ean"
    assert data.get(a["id"]).weitere_eans == []  # failed attempts leave no trace
    assert b


async def test_expiring_list_and_sensor(hass, data):  # noqa: F811
    from datetime import timedelta

    from homeassistant.helpers import entity_registry as er
    from homeassistant.util import dt as dt_util

    today = dt_util.now().date()
    soon = await add(
        hass, name="Frischkäse", mhd=(today + timedelta(days=2)).isoformat()
    )
    past = await add(
        hass, name="Joghurt X", mhd=(today - timedelta(days=1)).isoformat()
    )
    await add(hass, name="Konserve", mhd=(today + timedelta(days=200)).isoformat())
    await add(hass, name="Reis Z")
    assert [i.id for i in data.expiring()] == [past["id"], soon["id"]]
    assert [i.id for i in data.expiring(300)][-1] != soon["id"]
    await hass.async_block_till_done()
    ent = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, "expiring_count")
    state = hass.states.get(ent)
    assert state.state == "2"
    assert [a["name"] for a in state.attributes["artikel"]] == [
        "Joghurt X",
        "Frischkäse",
    ]
    assert state.attributes["artikel"][0]["in_tagen"] == -1


async def test_get_expiring_service(hass, data):  # noqa: F811
    from datetime import timedelta

    from homeassistant.util import dt as dt_util

    today = dt_util.now().date()
    await add(hass, name="Quark", mhd=(today + timedelta(days=10)).isoformat())
    res = await hass.services.async_call(
        DOMAIN, "get_expiring", {"tage": 14}, blocking=True, return_response=True
    )
    assert [i["name"] for i in res["items"]] == ["Quark"]
    assert res["items"][0]["in_tagen"] == 10
    res = await hass.services.async_call(
        DOMAIN, "get_expiring", {}, blocking=True, return_response=True
    )
    assert res["items"] == []


async def test_options_flow_sets_threshold(hass, data):  # noqa: F811
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    result = await hass.config_entries.options.async_init(entry.entry_id)
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"warn_days": 10}
    )
    await hass.async_block_till_done()
    assert data.warn_days == 10
    assert data.snapshot()["warn_tage"] == 10


async def test_variable_weight_codes_match_by_article_part(hass, data):  # noqa: F811
    a = await add(hass, name="Rumpsteak", ean="2244448007407")
    assert data.get(a["id"]).ean == "2244448"
    # same article, other pack: price 0615 in the code, valid check digit
    assert data.known_item_for_ean("2244448006158").id == a["id"]
    assert data.known_item_for_ean("2244449007406") is None


async def test_add_ean_accepts_variable_code(hass, data):  # noqa: F811
    a = await add(hass, name="Hack")
    await data.async_add_ean(a["id"], "2244448007407")
    assert data.get(a["id"]).ean == "2244448"
