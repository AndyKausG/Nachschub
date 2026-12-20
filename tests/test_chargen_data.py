"""Batches (MHD per charge) in the data layer."""

from custom_components.nachschub.models import Item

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
    assert data.get(sid).korb_mhd == "2026-12-25"
    await call(hass, "finish_shopping")
    await call(hass, "put_in_basket", item_id=sid, menge=1, mhd="2026-12-30")
    await call(hass, "finish_shopping")
    item = data.get(sid)
    assert item.bestand == 3
    assert chargen(item) == [("2026-12-25", 2), ("2026-12-30", 1)]
    assert item.mhd == "2026-12-25"
    assert item.korb_mhd is None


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
    assert data.get(sid).korb_mhd is None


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
    assert data.get(a).korb == 4
    assert data.get(a).korb_mhd == "2027-03-01"
    assert data.get(b).korb is None
    await call(hass, "finish_shopping")
    assert data.get(a).bestand == 4


async def test_pausing_takes_the_item_out_of_the_basket(hass, data):  # noqa: F811
    a = (await add(hass, name="Mais C", soll=5, bestand=0))["id"]
    await call(hass, "put_in_basket", item_id=a, menge=4)
    await call(hass, "update_item", item_id=a, status="pausiert")
    assert data.get(a).korb is None
    await call(hass, "finish_shopping")
    assert data.get(a).gekauft is None
