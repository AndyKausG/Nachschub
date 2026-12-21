"""Put items on the list by hand; "not this time" for low items."""

from custom_components.nachschub.models import Item

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


def _missing(data):  # noqa: F811
    return [i.id for i in data.missing()]


def test_old_data_has_no_entry():
    item = Item.from_dict({"id": "x", "name": "Alt", "soll": 1, "bestand": 1})
    assert item.vormerkung is None and item.ausgesetzt is False


async def test_add_to_list_keeps_stock_and_sets_amount_person(hass, data):  # noqa: F811
    iid = (await add(hass, name="Joghurt", soll=4, bestand=3))["id"]
    assert iid not in _missing(data)
    await call(hass, "add_to_list", item_id=iid, menge=2, person="Lena")
    item = data.get(iid)
    assert item.bestand == 3
    assert item.vormerkung == {"menge": 2, "fuer": "Lena"}
    assert iid in _missing(data)
    await call(hass, "add_to_list", item_id=iid, menge=5, person="Tom")
    assert data.get(iid).vormerkung == {"menge": 5, "fuer": "Tom"}
    snap = data.snapshot("", {})
    d = next(i for i in snap["items"] if i["id"] == iid)
    assert d["vormerkung"]["von"] == "Tom"


async def test_default_amount_up_to_target(hass, data):  # noqa: F811
    iid = (await add(hass, name="Milch", soll=6, bestand=2))["id"]
    await call(hass, "add_to_list", item_id=iid)
    assert data.get(iid).vormerkung["menge"] == 4
    full = (await add(hass, name="Salz", soll=1, bestand=1))["id"]
    await call(hass, "add_to_list", item_id=full)
    assert data.get(full).vormerkung["menge"] == 1


async def test_stock_only_item_can_be_put_on_the_list(hass, data):  # noqa: F811
    iid = (await add(hass, name="Gulasch", nachkauf=False, bestand=0))["id"]
    assert iid not in _missing(data)
    await call(hass, "add_to_list", item_id=iid, menge=1)
    assert iid in _missing(data)


async def test_basket_takes_the_entry_amount_and_purchase_clears_it(hass, data):  # noqa: F811
    iid = (await add(hass, name="Sahne", soll=2, bestand=2))["id"]
    await call(hass, "add_to_list", item_id=iid, menge=3)
    await call(hass, "put_in_basket", item_id=iid)
    await call(hass, "finish_shopping")
    item = data.get(iid)
    assert item.bestand == 5 and item.vormerkung is None
    assert iid not in _missing(data)
    await call(hass, "undo")
    assert data.get(iid).vormerkung == {"menge": 3, "fuer": ""}
    assert data.get(iid).bestand == 2


async def test_remove_entry_and_skip_low_until_next_purchase(hass, data):  # noqa: F811
    a = (await add(hass, name="Kekse", soll=2, bestand=2))["id"]
    await call(hass, "add_to_list", item_id=a, menge=1)
    await call(hass, "remove_from_list", item_id=a)
    assert data.get(a).vormerkung is None and a not in _missing(data)
    low = (await add(hass, name="Brot", soll=1, bestand=0))["id"]
    assert low in _missing(data)
    await call(hass, "remove_from_list", item_id=low)
    assert data.get(low).ausgesetzt is True and low not in _missing(data)
    # the next purchase ends "not this time" (even if the item was not bought)
    other = (await add(hass, name="Butter", soll=1, bestand=0))["id"]
    await call(hass, "put_in_basket", item_id=other)
    await call(hass, "finish_shopping")
    assert data.get(low).ausgesetzt is False and low in _missing(data)
    await call(hass, "undo")
    assert data.get(low).ausgesetzt is True
    # putting it on by hand ends the skip at once
    await call(hass, "add_to_list", item_id=low, menge=1)
    assert data.get(low).ausgesetzt is False and low in _missing(data)
