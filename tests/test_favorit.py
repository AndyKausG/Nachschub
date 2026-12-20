"""Favourites: frequently used items, own filter in the stock card."""

from custom_components.nachschub.const import DOMAIN
from custom_components.nachschub.models import Item

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


async def test_favourite_on_add_and_update(hass, data):  # noqa: F811
    res = await add(hass, name="Milch")
    assert res["favorit"] is False
    res = await hass.services.async_call(
        DOMAIN,
        "update_item",
        {"item_id": res["id"], "favorit": True},
        blocking=True,
        return_response=True,
    )
    assert res["item"]["favorit"] is True
    assert (await add(hass, name="Brot", favorit=True))["favorit"] is True


def test_old_data_is_not_favourite():
    item = Item.from_dict({"id": "x", "name": "Alt", "soll": 1, "bestand": 1})
    assert item.favorit is False


async def test_merge_keeps_favourite_and_undo_restores(hass, data):  # noqa: F811
    a = (await add(hass, name="Kaffee A", favorit=True))["id"]
    b = (await add(hass, name="Kaffee B"))["id"]
    await hass.services.async_call(
        DOMAIN, "merge_items", {"source_id": a, "target_id": b}, blocking=True
    )
    assert data.get(b).favorit is True
    await call(hass, "undo")
    assert data.get(b).favorit is False
    assert data.get(a).favorit is True
