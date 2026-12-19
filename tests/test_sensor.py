"""Tests for sensors (Task 6)."""

from homeassistant.helpers import entity_registry as er

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401


def state_of(hass, ent_reg, unique_id):
    entity_id = ent_reg.async_get_entity_id("sensor", DOMAIN, unique_id)
    assert entity_id, unique_id
    return hass.states.get(entity_id)


async def test_item_sensor_and_total(hass, data):  # noqa: F811
    ent_reg = er.async_get(hass)
    s = state_of(hass, ent_reg, "i1")
    assert s.state == "3"
    assert s.attributes["soll"] == 3
    assert s.attributes["schwelle"] == 0
    assert s.attributes["fehlt"] is False
    assert state_of(hass, ent_reg, "missing_count").state == "0"


async def test_state_follows_consume_and_missing(hass, data):  # noqa: F811
    ent_reg = er.async_get(hass)
    await call(hass, "consume", item_id="i1", menge=3)
    await hass.async_block_till_done()
    s = state_of(hass, ent_reg, "i1")
    assert s.state == "0"
    assert s.attributes["fehlt"] is True
    assert state_of(hass, ent_reg, "missing_count").state == "1"


async def test_new_item_gets_sensor(hass, data):  # noqa: F811
    ent_reg = er.async_get(hass)
    res = await hass.services.async_call(
        DOMAIN,
        "add_item",
        {"name": "Mais", "soll": 2},
        blocking=True,
        return_response=True,
    )
    await hass.async_block_till_done()
    assert state_of(hass, ent_reg, res["item"]["id"]).state == "2"


async def test_paused_item_unavailable_and_not_counted(hass, data):  # noqa: F811
    ent_reg = er.async_get(hass)
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "update_item", item_id="i1", status="pausiert")
    await hass.async_block_till_done()
    assert state_of(hass, ent_reg, "i1").state == "unavailable"
    assert state_of(hass, ent_reg, "missing_count").state == "0"
