"""Acceptance criteria of the design (backend side). Numbers match docs/abnahme.md."""

from datetime import datetime

from custom_components.nachschub.const import DOMAIN
from custom_components.nachschub.data import NachschubData

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


async def test_3_missing_is_exactly_active_at_or_below_threshold_and_check_restocks(
    hass,
    data,  # noqa: F811
):
    a = await add(hass, name="A", soll=3, schwelle=1)
    b = await add(hass, name="B", soll=3, schwelle=1)
    await call(hass, "set_stock", item_id=a["id"], menge=1)  # == threshold
    await call(hass, "set_stock", item_id=b["id"], menge=2)  # above
    missing = {i.id for i in data.missing()}
    assert a["id"] in missing and b["id"] not in missing
    await call(hass, "put_in_basket", item_id=a["id"])  # the check mark
    assert data.get(a["id"]).bestand == 1  # not at home yet
    await call(hass, "finish_shopping")
    assert data.get(a["id"]).bestand == 3
    assert a["id"] not in {i.id for i in data.missing()}


async def test_4_paused_item_in_no_list(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=0)
    assert [i.id for i in data.missing()] == ["i1"]
    await call(hass, "update_item", item_id="i1", status="pausiert")
    assert data.missing() == [] and data.basket() == []


async def test_5_every_change_is_logged_with_timestamp(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")
    await call(hass, "set_stock", item_id="i1", menge=5)
    await call(hass, "restock", item_id="i1")
    await call(hass, "undo")
    entries = list(reversed(data.recent(10)))
    assert [e.art for e in entries] == ["consume", "set_stock", "restock", "undo"]
    for e in entries:
        datetime.fromisoformat(e.zeit)


async def test_6_items_without_yaml(hass, data):  # noqa: F811
    created = await add(hass, name="Reis", soll=2, gruppe="Vorrat")
    await call(hass, "update_item", item_id=created["id"], soll=4, name="Basmati")
    item = data.get(created["id"])
    assert (item.name, item.soll, item.gruppe) == ("Basmati", 4, "Vorrat")


async def test_7_restart_loses_nothing(hass, data):  # noqa: F811
    created = await add(hass, name="Reis", soll=2)
    await call(hass, "consume", item_id=created["id"])
    await call(hass, "restock", item_id="i1")
    await call(hass, "finish_shopping")
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    fresh: NachschubData = hass.data[DOMAIN]
    assert fresh.get(created["id"]).bestand == 1
    assert fresh.shopping_finished_at is not None
    assert len(fresh.recent(10)) == 2


async def test_8_scan_known_ean_creates_no_duplicate(hass, data):  # noqa: F811
    import pytest
    from homeassistant.exceptions import ServiceValidationError

    await add(hass, name="Milch", ean="4012345678901")
    with pytest.raises(ServiceValidationError):
        await add(hass, name="Milch 2", ean="4012345678901")
