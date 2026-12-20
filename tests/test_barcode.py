"""Tests for barcode lookup (Task 12)."""

import pytest
from homeassistant.exceptions import ServiceValidationError

from custom_components.nachschub.barcode import (
    LookupFailed,
    ProductInfo,
    async_lookup,
    is_valid_ean,
    suggest_group,
)

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401

OFF = "https://world.openfoodfacts.org/api/v2/product/4012345678901.json"
OBF = "https://world.openbeautyfacts.org/api/v2/product/4012345678901.json"
OPF = "https://world.openproductsfacts.org/api/v2/product/4012345678901.json"
UNKNOWN = {"status": 0, "status_verbose": "product not found"}


@pytest.mark.parametrize(
    "ean,ok",
    [
        ("4012345678901", True),
        ("4012345678900", False),  # wrong check digit
        ("96385074", True),
        ("123", False),
        ("abcdefghijklm", False),
        ("036000291452", True),
    ],
)
def test_is_valid_ean(ean, ok):
    assert is_valid_ean(ean) is ok


async def test_lookup_hit(hass, aioclient_mock):
    aioclient_mock.get(
        OFF,
        json={
            "status": 1,
            "product": {"product_name": "Milch", "brands": "Marke", "quantity": "1 l"},
        },
    )
    info = await async_lookup(hass, "4012345678901")
    assert info == ProductInfo(name="Milch", marke="Marke", menge="1 l", kategorie=None)
    ua = aioclient_mock.mock_calls[0][3]["User-Agent"]
    assert "Nachschub" in ua and "@" not in ua


async def test_lookup_not_found_returns_none(hass, aioclient_mock):
    for url in (OFF, OBF, OPF):
        aioclient_mock.get(url, json=UNKNOWN)
    assert await async_lookup(hass, "4012345678901") is None
    assert aioclient_mock.call_count == 3


async def test_lookup_cached(hass, aioclient_mock):
    aioclient_mock.get(OFF, json={"status": 1, "product": {"product_name": "Milch"}})
    await async_lookup(hass, "4012345678901")
    await async_lookup(hass, "4012345678901")
    assert aioclient_mock.call_count == 1


@pytest.mark.parametrize("kind", ["5xx", "timeout", "garbage"])
async def test_lookup_failure_raises_and_is_not_cached(hass, aioclient_mock, kind):
    if kind == "5xx":
        aioclient_mock.get(OFF, status=503)
    elif kind == "timeout":
        aioclient_mock.get(OFF, exc=TimeoutError())
    else:
        aioclient_mock.get(OFF, text="<html>")
    with pytest.raises(LookupFailed):
        await async_lookup(hass, "4012345678901")
    with pytest.raises(LookupFailed):
        await async_lookup(hass, "4012345678901")
    assert aioclient_mock.call_count == 2


async def test_invalid_ean_no_http(hass, aioclient_mock):
    with pytest.raises(ServiceValidationError) as err:
        await async_lookup(hass, "4012345678900")
    assert err.value.translation_key == "invalid_ean"
    assert aioclient_mock.call_count == 0


async def ws(client, ean, id_=1):
    await client.send_json({"id": id_, "type": "nachschub/lookup_barcode", "ean": ean})
    return await client.receive_json()


async def test_ws_hit_and_offline(hass, data, hass_ws_client, aioclient_mock):  # noqa: F811
    client = await hass_ws_client(hass)
    aioclient_mock.get(
        OFF, json={"status": 1, "product": {"product_name": "Milch", "brands": "M"}}
    )
    res = await ws(client, "4012345678901")
    assert res["success"]
    assert res["result"] == {
        "known_item_id": None,
        "product": {
            "name": "Milch",
            "marke": "M",
            "menge": None,
            "kategorie": None,
            "gebinde": 1,
            "gruppe": None,
            "quelle": "off",
        },
        "lookup_failed": False,
    }
    aioclient_mock.clear_requests()
    aioclient_mock.get(
        "https://world.openfoodfacts.org/api/v2/product/96385074.json", status=500
    )
    res = await ws(client, "96385074", 2)
    assert res["result"] == {
        "known_item_id": None,
        "product": None,
        "lookup_failed": True,
    }


async def test_ws_known_ean_no_http(hass, data, hass_ws_client, aioclient_mock):  # noqa: F811
    created = await add(hass, name="Milch", ean="4012345678901")
    client = await hass_ws_client(hass)
    res = await ws(client, "4012345678901")
    assert res["result"]["known_item_id"] == created["id"]
    assert aioclient_mock.call_count == 0


async def test_ws_archived_ean_is_not_known(hass, data, hass_ws_client, aioclient_mock):  # noqa: F811
    created = await add(hass, name="Milch", ean="4012345678901")
    await call(hass, "update_item", item_id=created["id"], status="archiviert")
    for url in (OFF, OBF, OPF):
        aioclient_mock.get(url, json={"status": 0})
    client = await hass_ws_client(hass)
    res = await ws(client, "4012345678901")
    assert res["result"]["known_item_id"] is None


async def test_ws_invalid_ean_error(hass, data, hass_ws_client):  # noqa: F811
    client = await hass_ws_client(hass)
    res = await ws(client, "123")
    assert not res["success"]
    assert res["error"]["code"] == "invalid_ean"


async def test_add_item_rejects_bad_check_digit(hass, data):  # noqa: F811
    with pytest.raises(ServiceValidationError) as err:
        await add(hass, name="X", ean="4012345678900")
    assert err.value.translation_key == "invalid_ean"


@pytest.mark.parametrize(
    ("menge", "n"),
    [("450 g (3 x 150 g)", 3), ("4×125 g", 4), ("500 g", 1), (None, 1), ("1 x 1 l", 1)],
)
def test_parse_gebinde(menge, n):
    from custom_components.nachschub.barcode import parse_gebinde

    assert parse_gebinde(menge) == n


@pytest.mark.parametrize(
    ("tags", "group"),
    [
        (
            ["en:plant-based-foods", "en:canned-vegetables", "en:canned-sweet-corn"],
            "Konservendosen",
        ),
        (["en:dairies", "en:butters"], "Butter"),
        (["en:dairies", "en:creams"], "Milchprodukte"),
        (["en:frozen-foods", "en:frozen-meats"], "Tiefkühl"),
        (["en:pastas"], "Trockenware"),
        (["en:unknown-thing"], None),
        (None, None),
        ([], None),
    ],
)
def test_suggest_group(tags, group):
    assert suggest_group(tags) == group


async def test_lookup_sets_group_from_tags(hass, aioclient_mock):
    aioclient_mock.get(
        OFF,
        json={
            "status": 1,
            "product": {
                "product_name": "Mais",
                "categories_tags": ["en:canned-sweet-corn"],
            },
        },
    )
    info = await async_lookup(hass, "4012345678901")
    assert info.gruppe == "Konservendosen"


async def test_lookup_falls_back_to_beauty_facts(hass, aioclient_mock):
    aioclient_mock.get(OFF, json=UNKNOWN)
    aioclient_mock.get(
        OBF,
        json={
            "status": 1,
            "product": {
                "product_name": "Zahncreme",
                "brands": "Marke",
                "quantity": "75 ml",
            },
        },
    )
    info = await async_lookup(hass, "4012345678901")
    assert (info.name, info.quelle, info.gruppe) == ("Zahncreme", "obf", "Drogerie")
    assert aioclient_mock.call_count == 2  # Products Facts not asked


async def test_lookup_falls_back_to_products_facts(hass, aioclient_mock):
    aioclient_mock.get(OFF, json=UNKNOWN)
    aioclient_mock.get(OBF, json=UNKNOWN)
    aioclient_mock.get(OPF, json={"status": 1, "product": {"product_name": "Batterie"}})
    info = await async_lookup(hass, "4012345678901")
    assert (info.name, info.quelle, info.gruppe) == ("Batterie", "opf", None)


async def test_lookup_fallback_failure_raises_and_is_not_cached(hass, aioclient_mock):
    aioclient_mock.get(OFF, json=UNKNOWN)
    aioclient_mock.get(OBF, status=503)
    with pytest.raises(LookupFailed):
        await async_lookup(hass, "4012345678901")
    with pytest.raises(LookupFailed):
        await async_lookup(hass, "4012345678901")


async def test_lookup_404_means_unknown_and_asks_the_next(hass, aioclient_mock):
    """OFF API v2 answers an unknown code with HTTP 404, not with an error."""
    aioclient_mock.get(OFF, status=404, json=UNKNOWN)
    aioclient_mock.get(OBF, status=404, json=UNKNOWN)
    aioclient_mock.get(OPF, json={"status": 1, "product": {"product_name": "Kabel"}})
    info = await async_lookup(hass, "4012345678901")
    assert (info.name, info.quelle) == ("Kabel", "opf")


async def test_unknown_is_cached_only_for_a_while(hass, aioclient_mock, monkeypatch):
    from custom_components.nachschub import barcode

    for url in (OFF, OBF, OPF):
        aioclient_mock.get(url, status=404, json=UNKNOWN)
    assert await async_lookup(hass, "4012345678901") is None
    assert aioclient_mock.call_count == 3
    assert await async_lookup(hass, "4012345678901") is None
    assert aioclient_mock.call_count == 3  # cached
    now = barcode.time.monotonic()
    monkeypatch.setattr(
        barcode.time, "monotonic", lambda: now + barcode.UNKNOWN_TTL + 1
    )
    assert await async_lookup(hass, "4012345678901") is None
    assert aioclient_mock.call_count == 6  # asked again
