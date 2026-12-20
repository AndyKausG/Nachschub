"""Tests for undo (Task 3)."""

import pytest
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add


async def test_undo_last_restores_previous_value(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")
    await call(hass, "undo")
    assert data.get("i1").bestand == 3
    assert data.recent()[0].art == "undo"


async def test_undo_older_keeps_later_actions(hass, data):  # noqa: F811
    await call(hass, "set_stock", item_id="i1", menge=5)
    await call(hass, "consume", item_id="i1")  # 5 -> 4
    first = data.recent()[0]
    await call(hass, "consume", item_id="i1")  # 4 -> 3
    await call(hass, "undo", log_id=first.id)
    assert data.get("i1").bestand == 4


async def test_undo_twice_rejected(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")
    entry = data.recent()[0]
    await call(hass, "undo", log_id=entry.id)
    with pytest.raises(ServiceValidationError):
        await call(hass, "undo", log_id=entry.id)
    assert data.get("i1").bestand == 3


async def test_undo_default_skips_undone_and_undo_entries(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")  # 3 -> 2
    await call(hass, "consume", item_id="i1")  # 2 -> 1
    await call(hass, "undo")  # back to 2
    await call(hass, "undo")  # undoes the first consume -> 3
    assert data.get("i1").bestand == 3
    with pytest.raises(ServiceValidationError):
        await call(hass, "undo")


async def test_undo_empty_log(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError):
        await call(hass, "undo")


async def test_undo_unknown_id(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError):
        await call(hass, "undo", log_id="nope")


async def test_undo_never_below_zero(hass, data):  # noqa: F811
    await call(hass, "restock", item_id="i1", menge=10)  # 3 -> 10 (delta +7)
    entry = data.recent()[0]
    await call(hass, "set_stock", item_id="i1", menge=0)
    await call(hass, "undo", log_id=entry.id)
    assert data.get("i1").bestand == 0


async def test_undo_works_for_paused_item_and_keeps_status(hass, data):  # noqa: F811
    await call(hass, "consume", item_id="i1")
    data.get("i1").status = "pausiert"
    await call(hass, "undo")
    assert data.get("i1").bestand == 3
    assert data.get("i1").status == "pausiert"
    assert DOMAIN in hass.data


async def test_failed_merge_undo_changes_nothing(hass, data):  # noqa: F811
    """Name taken again since the merge: undo fails and leaves the stock alone."""
    a = (await add(hass, name="Tomaten A", soll=5, bestand=2))["id"]
    b = (await add(hass, name="Tomaten B", soll=5, bestand=3))["id"]
    await call(hass, "merge_items", source_id=b, target_id=a)
    await add(hass, name="Tomaten B", soll=1, bestand=0)
    merge = next(e for e in data._log if e.art == "merge")
    with pytest.raises(ServiceValidationError):
        await call(hass, "undo", log_id=merge.id)
    assert data.get(a).bestand == 5
    assert data.get(b).status == "archiviert"
    assert not merge.rueckgaengig


async def test_merge_undo_fits_batches_to_stock(hass, data):  # noqa: F811
    """Used after the merge: the restored batches never exceed the stock."""
    a = (
        await add(
            hass, name="Steak A", soll=5, bestand=2, verderblich=True, mhd="2027-01-01"
        )
    )["id"]
    b = (
        await add(
            hass, name="Steak B", soll=5, bestand=3, verderblich=True, mhd="2027-02-01"
        )
    )["id"]
    await call(hass, "merge_items", source_id=b, target_id=a)
    await call(hass, "consume", item_id=a, menge=3)
    merge = next(e for e in data._log if e.art == "merge")
    await call(hass, "undo", log_id=merge.id)
    item = data.get(a)
    assert item.bestand == 0
    assert item.chargen == []
    assert item.mhd is None
    assert data.get(b).bestand == 3
