"""Batches (MHD per charge) in the data layer."""

import pytest
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.models import Item

from .basket import korb, korb_mhd
from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


def chargen(item):
    return [(b["mhd"], b["menge"]) for b in item.chargen]


async def steak(hass, bestand=0):
    created = await add(
        hass,
        name="Rumpsteak",
        soll=2,
        bestand=bestand,
        verderblich=True,
        haltbarkeit_tage=2,
    )
    return created["id"]


async def test_purchases_make_batches_and_mhd_is_the_earliest(hass, data):  # noqa: F811
    sid = await steak(hass)
    await call(hass, "put_in_basket", item_id=sid, menge=2, mhd="2026-12-25")
    assert korb_mhd(data.get(sid)) == "2026-12-25"
    await call(hass, "finish_shopping")
    await call(hass, "put_in_basket", item_id=sid, menge=1, mhd="2026-12-30")
    await call(hass, "finish_shopping")
    item = data.get(sid)
    assert item.bestand == 3
    assert chargen(item) == [("2026-12-25", 2), ("2026-12-30", 1)]
    assert item.mhd == "2026-12-25"
    assert korb_mhd(item) is None


async def test_consume_takes_the_earliest_batch_and_undo_restores_it(hass, data):  # noqa: F811
    sid = await steak(hass)
    for mhd, n in (("2026-12-30", 1), ("2026-12-25", 1)):
        await call(hass, "put_in_basket", item_id=sid, menge=n, mhd=mhd)
        await call(hass, "finish_shopping")
    await call(hass, "consume", item_id=sid)
    item = data.get(sid)
    assert chargen(item) == [("2026-12-30", 1)]
    assert item.mhd == "2026-12-30"
    await call(hass, "undo")
    item = data.get(sid)
    assert chargen(item) == [("2026-12-25", 1), ("2026-12-30", 1)]
    assert item.mhd == "2026-12-25"


async def test_undo_of_a_purchase_removes_exactly_that_batch(hass, data):  # noqa: F811
    sid = await steak(hass)
    await call(hass, "put_in_basket", item_id=sid, menge=1, mhd="2026-12-25")
    await call(hass, "finish_shopping")
    await call(hass, "put_in_basket", item_id=sid, menge=2, mhd="2026-12-30")
    await call(hass, "finish_shopping")
    await call(hass, "undo")
    item = data.get(sid)
    assert item.bestand == 1
    assert chargen(item) == [("2026-12-25", 1)]


async def test_set_stock_lower_consumes_fifo_higher_adds_undated(hass, data):  # noqa: F811
    sid = await steak(hass)
    await call(hass, "put_in_basket", item_id=sid, menge=3, mhd="2026-12-25")
    await call(hass, "finish_shopping")
    await call(hass, "set_stock", item_id=sid, menge=1)
    assert chargen(data.get(sid)) == [("2026-12-25", 1)]
    await call(hass, "set_stock", item_id=sid, menge=3)
    assert chargen(data.get(sid)) == [("2026-12-25", 1), (None, 2)]
    await call(hass, "set_stock", item_id=sid, menge=0)
    item = data.get(sid)
    assert item.chargen == [] and item.mhd is None


async def test_update_mhd_sets_the_earliest_batch_or_clears_it(hass, data):  # noqa: F811
    sid = await steak(hass, bestand=2)
    await call(hass, "update_item", item_id=sid, mhd="2026-12-27")
    assert chargen(data.get(sid)) == [("2026-12-27", 2)]
    await call(hass, "update_item", item_id=sid, mhd=None)
    item = data.get(sid)
    assert chargen(item) == [(None, 2)] and item.mhd is None


async def test_take_from_basket_forgets_the_pending_date(hass, data):  # noqa: F811
    sid = await steak(hass)
    await call(hass, "put_in_basket", item_id=sid, menge=1, mhd="2026-12-25")
    await call(hass, "take_from_basket", item_id=sid)
    assert korb_mhd(data.get(sid)) is None


async def test_items_without_expiry_get_no_batches_unless_dated(hass, data):  # noqa: F811
    created = await add(hass, name="Mais", soll=3, bestand=0)
    cid = created["id"]
    await call(hass, "put_in_basket", item_id=cid, menge=3)
    await call(hass, "finish_shopping")
    assert data.get(cid).chargen == []
    await call(hass, "put_in_basket", item_id=cid, menge=1, mhd="2027-01-31")
    await call(hass, "finish_shopping")
    assert chargen(data.get(cid)) == [("2027-01-31", 1)]


async def test_merge_combines_batches_and_undo_splits_them(hass, data):  # noqa: F811
    a = await steak(hass)
    b = (
        await add(
            hass,
            name="Hüftsteak",
            soll=2,
            bestand=0,
            verderblich=True,
            haltbarkeit_tage=2,
        )
    )["id"]
    await call(hass, "put_in_basket", item_id=a, menge=1, mhd="2026-12-28")
    await call(hass, "put_in_basket", item_id=b, menge=2, mhd="2026-12-25")
    await call(hass, "finish_shopping")
    await call(hass, "merge_items", source_id=b, target_id=a)
    merged = data.get(a)
    assert chargen(merged) == [("2026-12-25", 2), ("2026-12-28", 1)]
    assert merged.mhd == "2026-12-25"
    assert data.get(b).chargen == []
    await call(hass, "undo")
    assert chargen(data.get(a)) == [("2026-12-28", 1)]
    assert chargen(data.get(b)) == [("2026-12-25", 2)]


def test_legacy_item_with_mhd_becomes_one_batch():
    item = Item.from_dict(
        {
            "id": "x",
            "name": "Milch",
            "symbol": "🥛",
            "gruppe": None,
            "soll": 2,
            "bestand": 3,
            "mhd": "2026-12-25",
        }
    )
    assert chargen(item) == [("2026-12-25", 3)]
    gone = Item.from_dict(
        {
            "id": "y",
            "name": "Alt",
            "symbol": "🥛",
            "gruppe": None,
            "soll": 2,
            "bestand": 0,
            "mhd": "2026-12-25",
        }
    )
    assert gone.chargen == []


async def test_invalid_dates_are_rejected(hass, data):  # noqa: F811
    import pytest
    from homeassistant.exceptions import ServiceValidationError

    sid = await steak(hass)
    with pytest.raises(ServiceValidationError):
        await call(hass, "put_in_basket", item_id=sid, menge=1, mhd="morgen")
    with pytest.raises(ServiceValidationError):
        await call(hass, "update_item", item_id=sid, mhd="31.12.")


async def test_update_chargen_replaces_the_batches(hass, data):  # noqa: F811
    sid = await steak(hass)
    await call(hass, "put_in_basket", item_id=sid, menge=3, mhd="2026-12-25")
    await call(hass, "finish_shopping")
    await call(
        hass,
        "update_item",
        item_id=sid,
        chargen=[{"mhd": "2026-12-26", "menge": 1}, {"mhd": "2026-12-25", "menge": 2}],
    )
    item = data.get(sid)
    assert chargen(item) == [("2026-12-25", 2), ("2026-12-26", 1)]
    assert item.mhd == "2026-12-25"
    # never more pieces in batches than in stock
    await call(
        hass, "update_item", item_id=sid, chargen=[{"mhd": "2026-12-25", "menge": 9}]
    )
    assert chargen(data.get(sid)) == [("2026-12-25", 3)]
    import pytest
    from homeassistant.exceptions import ServiceValidationError

    with pytest.raises(ServiceValidationError):
        await call(
            hass, "update_item", item_id=sid, chargen=[{"mhd": "bald", "menge": 1}]
        )


async def test_merge_takes_the_basket_of_the_source(hass, data):  # noqa: F811
    a = (await add(hass, name="Mais A", soll=5, bestand=0))["id"]
    b = (await add(hass, name="Mais B", soll=5, bestand=0))["id"]
    await call(hass, "put_in_basket", item_id=b, menge=4, mhd="2027-03-01")
    await call(hass, "merge_items", source_id=b, target_id=a)
    assert korb(data.get(a)) == 4
    assert korb_mhd(data.get(a)) == "2027-03-01"
    assert korb(data.get(b)) is None
    await call(hass, "finish_shopping")
    assert data.get(a).bestand == 4


async def test_pausing_takes_the_item_out_of_the_basket(hass, data):  # noqa: F811
    a = (await add(hass, name="Mais C", soll=5, bestand=0))["id"]
    await call(hass, "put_in_basket", item_id=a, menge=4)
    await call(hass, "update_item", item_id=a, status="pausiert")
    assert korb(data.get(a)) is None
    await call(hass, "finish_shopping")
    assert data.get(a).gekauft is None


async def test_finish_can_be_undone_as_a_whole(hass, data):  # noqa: F811
    a = await steak(hass, bestand=0)
    b = (await add(hass, name="Mais D", soll=5, bestand=1))["id"]
    await call(hass, "put_in_basket", item_id=a, menge=2, mhd="2027-01-03")
    await call(hass, "put_in_basket", item_id=b, menge=3)
    res = await hass.services.async_call(
        "nachschub", "finish_shopping", {}, blocking=True, return_response=True
    )
    assert data.get(a).bestand == 2 and data.get(b).bestand == 4
    # the history shows one purchase, not one line per item
    assert data.recent()[0].art == "finish"
    assert [e.art for e in data.recent()].count("restock") == 0
    await call(hass, "undo")  # the latest action: the whole purchase
    ia, ib = data.get(a), data.get(b)
    assert (ia.bestand, korb(ia), korb_mhd(ia), ia.chargen) == (0, 2, "2027-01-03", [])
    assert (ib.bestand, korb(ib)) == (1, 3)
    assert ia.gekauft is None
    finish = next(e for e in data._log if e.id == res["log_id"])
    assert finish.rueckgaengig
    await call(hass, "finish_shopping")
    assert data.get(a).chargen == [{"mhd": "2027-01-03", "menge": 2}]


async def test_finish_with_empty_basket_writes_nothing(hass, data):  # noqa: F811
    n = len(data._log)
    res = await hass.services.async_call(
        "nachschub", "finish_shopping", {}, blocking=True, return_response=True
    )
    assert res == {"log_id": None}
    assert len(data._log) == n


async def test_catalog_v1_is_migrated_and_saved_as_v2(hass, hass_storage):
    from custom_components.nachschub.const import STORAGE_CATALOG
    from custom_components.nachschub.data import CATALOG_VERSION, NachschubData

    old = Item.from_dict(
        {"id": "x", "name": "Quark", "soll": 2, "bestand": 2, "mhd": "2027-01-04"}
    ).to_dict()
    del old["chargen"]
    hass_storage[STORAGE_CATALOG] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_CATALOG,
        "data": {"items": [old], "shopping_finished_at": None},
    }
    store = NachschubData(hass)
    await store.async_load()
    assert store.get("x").chargen == [{"mhd": "2027-01-04", "menge": 2}]
    await store.async_update_item("x", name="Magerquark")
    assert hass_storage[STORAGE_CATALOG]["version"] == CATALOG_VERSION


async def test_newer_catalog_is_not_loaded(hass, hass_storage):
    """After a downgrade the file is left alone instead of losing fields."""
    from custom_components.nachschub.const import STORAGE_CATALOG
    from custom_components.nachschub.data import CATALOG_VERSION, NachschubData

    hass_storage[STORAGE_CATALOG] = {
        "version": CATALOG_VERSION + 1,
        "minor_version": 1,
        "key": STORAGE_CATALOG,
        "data": {"items": [], "shopping_finished_at": None},
    }
    with pytest.raises(NotImplementedError):
        await NachschubData(hass).async_load()


async def test_stock_only_item_is_never_missing(hass, data):  # noqa: F811
    """Frozen portions: batches and best-before, but no shopping list."""
    sid = (
        await add(hass, name="Gulasch eingefroren", soll=1, bestand=0, nachkauf=False)
    )["id"]
    assert sid not in [i.id for i in data.missing()]
    await call(hass, "restock", item_id=sid, menge=3, mhd="2027-04-01")
    item = data.get(sid)
    assert (item.bestand, item.chargen) == (3, [{"mhd": "2027-04-01", "menge": 3}])
    await call(hass, "consume", item_id=sid, menge=3)
    assert sid not in [i.id for i in data.missing()]
    await call(hass, "update_item", item_id=sid, nachkauf=True)
    assert sid in [i.id for i in data.missing()]


async def test_restock_with_mhd_undo_removes_that_batch(hass, data):  # noqa: F811
    sid = await steak(hass, bestand=0)
    await call(hass, "restock", item_id=sid, menge=2, mhd="2027-01-09")
    await call(hass, "undo")
    assert data.get(sid).chargen == []
    with pytest.raises(ServiceValidationError):
        await call(hass, "restock", item_id=sid, menge=2, mhd="kein-datum")
