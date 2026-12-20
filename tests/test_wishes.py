"""Shopping wishes for things that are not items yet."""

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.const import DOMAIN

from .test_actions import data  # noqa: F401
from .test_websocket import subscribe


async def wish(hass, user=None, **fields):
    res = await hass.services.async_call(
        DOMAIN,
        "add_wish",
        fields,
        blocking=True,
        return_response=True,
        context=Context(user_id=user),
    )
    return res["wish"]


async def test_add_and_remove(hass, data, hass_storage):  # noqa: F811
    w = await wish(hass, user="andy", text=" Schokolade ", menge=3)
    assert (w["text"], w["menge"], w["person"]) == ("Schokolade", 3, "andy")
    assert data.wishes == [w]
    assert hass_storage["nachschub.catalog"]["data"]["wuensche"] == [w]
    await hass.services.async_call(
        DOMAIN, "remove_wish", {"wish_id": w["id"]}, blocking=True
    )
    assert data.wishes == []
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(
            DOMAIN, "remove_wish", {"wish_id": w["id"]}, blocking=True
        )


async def test_empty_wish_refused(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError):
        await wish(hass, text="   ")


async def test_wishes_in_snapshot_with_name(hass, data, hass_ws_client):  # noqa: F811
    user = await hass.auth.async_create_user("Angelika")
    await wish(hass, user=user.id, text="Schokolade", menge=2)
    await wish(hass, text="Kerzen")  # automation: nobody in particular
    snap = await subscribe(await hass_ws_client(hass))
    assert [(w["text"], w["menge"], w["von"]) for w in snap["wishes"]] == [
        ("Schokolade", 2, "Angelika"),
        ("Kerzen", 1, ""),
    ]


async def test_wishes_survive_a_restart(hass, data):  # noqa: F811
    await wish(hass, text="Schokolade")
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert [w["text"] for w in hass.data[DOMAIN].wishes] == ["Schokolade"]
