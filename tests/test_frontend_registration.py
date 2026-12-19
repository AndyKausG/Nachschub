"""Tests for card JS delivery (Task 11)."""

from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.nachschub.const import DOMAIN

from .test_actions import data  # noqa: F401


async def test_js_served_and_registered(hass, hass_client, data):  # noqa: F811
    await hass.async_block_till_done()
    urls = hass.data[DATA_EXTRA_MODULE_URL].urls
    url = next(u for u in urls if "/nachschub/nachschub-cards.js" in u)
    assert "?v=" in url
    client = await hass_client()
    resp = await client.get(url.split("?")[0])
    assert resp.status == 200
    assert "nachschub-vorrat-card" in await resp.text()


async def test_reload_does_not_fail_or_duplicate(hass, data):  # noqa: F811
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    urls = hass.data[DATA_EXTRA_MODULE_URL].urls
    assert not [u for u in urls if "/nachschub/" in u]
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    urls = hass.data[DATA_EXTRA_MODULE_URL].urls
    assert len([u for u in urls if "/nachschub/" in u]) == 1


async def test_second_entry_object_unused(hass):
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
