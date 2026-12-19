"""Tests for nachschub/subscribe (Task 5)."""

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401


async def subscribe(client):
    await client.send_json({"id": 1, "type": "nachschub/subscribe"})
    res = await client.receive_json()
    assert res["success"]
    event = await client.receive_json()
    assert event["type"] == "event"
    return event["event"]


async def test_initial_snapshot(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    snap = await subscribe(client)
    assert {i["id"] for i in snap["items"]} == {"i1", "p"}
    assert snap["missing"] == []
    assert snap["basket"] == []
    assert snap["recent"] == []
    assert snap["shopping_finished_at"] is None


async def test_update_pushed_after_consume(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    await subscribe(client)
    await call(hass, "consume", item_id="i1")
    event = await client.receive_json()
    snap = event["event"]
    assert next(i for i in snap["items"] if i["id"] == "i1")["bestand"] == 2
    assert snap["recent"][0]["item_name"] == "Salami"
    assert snap["recent"][0]["art"] == "consume"


async def test_two_clients_both_updated(hass, data, hass_ws_client):  # noqa: F811
    a = await hass_ws_client(hass)
    b = await hass_ws_client(hass)
    await subscribe(a)
    await subscribe(b)
    await call(hass, "consume", item_id="i1")
    for c in (a, b):
        assert (await c.receive_json())["type"] == "event"


async def test_basket_in_snapshot(hass, data, hass_ws_client):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "put_in_basket", item_id="i1")
    client = await hass_ws_client(hass)
    snap = await subscribe(client)
    assert snap["basket"] == ["i1"]
    assert snap["missing"] == ["i1"]
    korb = {i["id"]: i["korb"] for i in snap["items"]}
    assert korb["i1"] == data.get("i1").soll


async def test_unsubscribe_stops_updates(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    await subscribe(client)
    await client.send_json({"id": 2, "type": "unsubscribe_events", "subscription": 1})
    assert (await client.receive_json())["success"]
    await call(hass, "consume", item_id="i1")
    await hass.async_block_till_done()
    await client.send_json({"id": 3, "type": "ping"})
    assert (await client.receive_json())["type"] == "pong"


async def test_non_admin_may_subscribe(hass, data, hass_ws_client, hass_admin_user):  # noqa: F811
    hass_admin_user.groups = []
    client = await hass_ws_client(hass)
    snap = await subscribe(client)
    assert "items" in snap
    assert DOMAIN in hass.data


async def test_lookup_variable_code_skips_open_food_facts(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    await client.send_json(
        {"id": 5, "type": "nachschub/lookup_barcode", "ean": "2244448007407"}
    )
    res = (await client.receive_json())["result"]
    assert res["known_item_id"] is None
    assert res["product"] is None
    assert res["variable"] is True
    assert res["ean"] == "2244448"
