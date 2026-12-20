"""Tests for consume / restock / set_stock (Task 2)."""

import asyncio

import pytest
from homeassistant.exceptions import ServiceValidationError
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.nachschub.const import DOMAIN, STORAGE_CATALOG
from custom_components.nachschub.data import NachschubData
from custom_components.nachschub.models import Item


def item(**kw) -> Item:
    base = dict(
        id="i1",
        name="Salami",
        symbol="🥓",
        gruppe=None,
        soll=3,
        bestand=3,
        schwelle=0,
        status="aktiv",
    )
    base.update(kw)
    return Item(**base)


@pytest.fixture
async def data(hass, hass_storage):
    hass_storage[STORAGE_CATALOG] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_CATALOG,
        "data": {
            "items": [
                item().to_dict(),
                item(id="p", name="Pausiert", status="pausiert").to_dict(),
            ],
            "shopping_finished_at": None,
        },
    }
    entry = MockConfigEntry(domain=DOMAIN, data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return hass.data[DOMAIN]


async def call(hass, action, **data):
    await hass.services.async_call(DOMAIN, action, data, blocking=True)


async def test_consume_default_one(hass, data):
    await call(hass, "consume", item_id="i1")
    assert data.get("i1").bestand == 2


async def test_consume_never_below_zero(hass, data):
    await call(hass, "consume", item_id="i1", menge=5)
    assert data.get("i1").bestand == 0


async def test_restock_default_is_soll(hass, data):
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "restock", item_id="i1")
    assert data.get("i1").bestand == 3


async def test_restock_with_menge_keeps_soll(hass, data):
    await call(hass, "restock", item_id="i1", menge=10)
    assert data.get("i1").bestand == 10
    assert data.get("i1").soll == 3


async def test_set_stock(hass, data):
    await call(hass, "set_stock", item_id="i1", menge=7)
    assert data.get("i1").bestand == 7


async def test_every_action_is_logged(hass, data):
    await call(hass, "consume", item_id="i1", quelle="Tablet")
    entry = data.recent()[0]
    assert (entry.item_id, entry.art, entry.vorher, entry.nachher) == (
        "i1",
        "consume",
        3,
        2,
    )
    assert entry.quelle == "Tablet"
    assert entry.zeit.startswith("20")
    assert entry.rueckgaengig is False


async def test_default_source_without_user_is_system(hass, data):
    await call(hass, "consume", item_id="i1")
    assert data.recent()[0].quelle == "system"


@pytest.mark.parametrize("item_id", ["nope", "p"])
async def test_unknown_or_inactive_item_rejected(hass, data, item_id):
    with pytest.raises(ServiceValidationError):
        await call(hass, "consume", item_id=item_id)
    assert data.recent() == []


async def test_invalid_amounts(hass, data):
    with pytest.raises(ServiceValidationError):
        await call(hass, "consume", item_id="i1", menge=0)
    with pytest.raises(ServiceValidationError):
        await call(hass, "set_stock", item_id="i1")


async def test_concurrent_consume_no_lost_update(hass, data):
    await call(hass, "set_stock", item_id="i1", menge=5)
    await asyncio.gather(
        call(hass, "consume", item_id="i1"), call(hass, "consume", item_id="i1")
    )
    assert data.get("i1").bestand == 3


async def test_persisted_without_shutdown(hass, data):
    """Stock is written at once, the log a few seconds later (coalesced)."""
    from datetime import timedelta

    from homeassistant.util import dt as dt_util
    from pytest_homeassistant_custom_component.common import async_fire_time_changed

    from custom_components.nachschub.const import LOG_SAVE_DELAY

    await call(hass, "consume", item_id="i1")
    fresh = NachschubData(hass)
    await fresh.async_load()
    assert fresh.get("i1").bestand == 2
    async_fire_time_changed(
        hass, dt_util.utcnow() + timedelta(seconds=LOG_SAVE_DELAY + 1)
    )
    await hass.async_block_till_done()
    fresh = NachschubData(hass)
    await fresh.async_load()
    assert fresh.recent()[0].art == "consume"


async def test_unload_writes_the_pending_log(hass, data):
    await call(hass, "consume", item_id="i1")
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert await hass.config_entries.async_unload(entry.entry_id)
    fresh = NachschubData(hass)
    await fresh.async_load()
    assert fresh.recent()[0].art == "consume"


async def test_restock_without_menge_never_lowers_the_stock(hass, data):
    await call(hass, "set_stock", item_id="i1", menge=7)
    await call(hass, "restock", item_id="i1")
    assert data.get("i1").bestand == 7


async def test_consume_at_zero_changes_and_logs_nothing(hass, data):
    await call(hass, "set_stock", item_id="i1", menge=0)
    n = len(data._log)
    await call(hass, "consume", item_id="i1")
    assert data.get("i1").bestand == 0
    assert len(data._log) == n
