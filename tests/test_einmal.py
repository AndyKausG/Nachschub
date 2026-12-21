"""One-off purchases: on the list once, afterwards stock only."""

from custom_components.nachschub.models import Item

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


def test_old_data_is_not_one_off():
    item = Item.from_dict({"id": "x", "name": "Alt", "soll": 1, "bestand": 1})
    assert item.einmal is False


async def test_one_off_is_missing_until_bought_then_stock_only(hass, data):  # noqa: F811
    res = await add(hass, name="Grillkohle", soll=2, bestand=0, einmal=True)
    iid = res["id"]
    assert res["einmal"] is True and res["nachkauf"] is True
    assert iid in [i.id for i in data.missing()]
    await call(hass, "put_in_basket", item_id=iid, menge=2)
    await call(hass, "finish_shopping")
    item = data.get(iid)
    assert item.bestand == 2
    assert item.einmal is False and item.nachkauf is False
    await call(hass, "consume", item_id=iid, menge=2)
    assert iid not in [i.id for i in data.missing()]


async def test_undo_finish_makes_it_one_off_again(hass, data):  # noqa: F811
    iid = (await add(hass, name="Kerzen", bestand=0, einmal=True))["id"]
    await call(hass, "put_in_basket", item_id=iid, menge=1)
    await call(hass, "finish_shopping")
    await call(hass, "undo")
    item = data.get(iid)
    assert item.einmal is True and item.nachkauf is True
    assert iid in [i.id for i in data.missing()]


async def test_restock_ends_one_off_and_undo_restores(hass, data):  # noqa: F811
    iid = (await add(hass, name="Batterien", bestand=0, einmal=True))["id"]
    await call(hass, "restock", item_id=iid)
    assert data.get(iid).nachkauf is False
    await call(hass, "undo")
    assert data.get(iid).einmal is True and data.get(iid).nachkauf is True


async def test_stock_only_clears_one_off_and_permanent_wins_merge(hass, data):  # noqa: F811
    iid = (await add(hass, name="Sekt", bestand=0, einmal=True))["id"]
    await call(hass, "update_item", item_id=iid, nachkauf=False)
    assert data.get(iid).einmal is False
    a = (await add(hass, name="Senf A", bestand=0, einmal=True))["id"]
    b = (await add(hass, name="Senf B"))["id"]
    await call(hass, "merge_items", source_id=a, target_id=b)
    assert data.get(b).einmal is False
    assert (await add(hass, name="Eis", nachkauf=False, einmal=True))["einmal"] is False
