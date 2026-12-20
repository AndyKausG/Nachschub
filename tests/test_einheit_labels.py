"""Unit per item; labels of merged items keep finding the target."""

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401


async def test_unit_on_add_and_update(hass, data):  # noqa: F811
    res = await add(hass, name="Petersilie", einheit=" Bund ")
    assert res["einheit"] == "Bund"
    res = await hass.services.async_call(
        DOMAIN,
        "update_item",
        {"item_id": res["id"], "einheit": ""},
        blocking=True,
        return_response=True,
    )
    assert res["item"]["einheit"] is None


async def test_merge_remembers_old_ids_and_undo_forgets_them(hass, data):  # noqa: F811
    a = (await add(hass, name="Gulasch A"))["id"]
    b = (await add(hass, name="Gulasch B"))["id"]
    await hass.services.async_call(
        DOMAIN, "merge_items", {"source_id": a, "target_id": b}, blocking=True
    )
    assert data.get(b).alte_ids == [a]
    c = (await add(hass, name="Gulasch C"))["id"]
    await hass.services.async_call(
        DOMAIN, "merge_items", {"source_id": b, "target_id": c}, blocking=True
    )
    assert data.get(c).alte_ids == [b, a]  # chains of merges
    await call(hass, "undo")
    assert data.get(c).alte_ids == []
    assert data.get(b).status == "aktiv"
