"""Standard groups for existing items (re-grouping)."""

import pytest

from custom_components.nachschub.barcode import suggest_group, suggest_group_for_name

from .test_actions import call, data  # noqa: F401
from .test_catalog_actions import add  # noqa: F401

OFF = "https://world.openfoodfacts.org/api/v2/product/4012345678901.json"


@pytest.mark.parametrize(
    "name,group",
    [
        ("Rela Butterschmalz", "Butter"),
        ("Vita Dor Sonnenblumenmargarine", "Butter"),
        ("Heinz Tomatenketchup Zero", "Saucen & Gewürze"),
        ("HEINZ EST 1869 MAYONNAISE DAS ORIGINAL", "Saucen & Gewürze"),
        ("Barilla Base per Bolognese", "Saucen & Gewürze"),
        ("K-Classic Senf", "Saucen & Gewürze"),
        ("Edeka Berner Würstel mini", "Fleisch & Wurst"),
        ("Rumpsteak", "Fleisch & Wurst"),
        ("Fleischkäse", "Fleisch & Wurst"),
        ("K-Classic Mozzarella", "Milchprodukte"),
        ("Milprima Schlagsahne haltbare", "Milchprodukte"),
        ("Ferrero Nutella Nuss-Nugat-Creme", "Genuss"),
        ("Favorina Lebkuchen Oblaten Schokolade", "Genuss"),
        ("Aldi Pita-Taschen - Rund", "Brot & Backwaren"),
        ("Kaufland Pizzateig", "Brot & Backwaren"),
        ("K-Classic Gemüsemais", "Konservendosen"),
        ("Mutti Geschälte Italienische Tomaten", "Konservendosen"),
        ("Espresso", "Getränke"),
        ("Solevita Fruity smoothie", "Getränke"),
        ("Schweinebauch", None),
        ("Frischer Feldsalat", "Obst & Gemüse"),
        ("Spaghetti", "Trockenware"),
        ("", None),
        (None, None),
    ],
)
def test_group_from_name(name, group):
    assert suggest_group_for_name(name) == group


def test_umbrella_tags_do_not_decide():
    # nearly every food carries plant-based-foods-and-beverages: not a drink
    tags = ["en:plant-based-foods-and-beverages", "en:spreads", "en:sweet-spreads"]
    assert suggest_group(tags) == "Genuss"
    assert suggest_group(["en:cereals-and-potatoes", "en:breads"]) == "Brot & Backwaren"
    assert suggest_group(["en:condiments", "en:sauces", "en:ketchup"]) == (
        "Saucen & Gewürze"
    )


async def test_ws_suggest_groups(hass, data, hass_ws_client, aioclient_mock):  # noqa: F811
    aioclient_mock.get(
        OFF,
        json={
            "status": 1,
            "product": {
                "product_name": "Mais",
                "categories_tags": ["en:canned-vegetables"],
            },
        },
    )
    corn = (await add(hass, name="Irgendwas", ean="4012345678901", gruppe="Gläser"))[
        "id"
    ]
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "nachschub/suggest_groups"})
    res = await client.receive_json()
    assert res["success"]
    by_id = {i["id"]: i for i in res["result"]["items"]}
    assert by_id[corn] == {
        "id": corn,
        "name": "Irgendwas",
        "gruppe": "Gläser",
        "vorschlag": "Konservendosen",
        "quelle": "ean",
    }
    assert by_id["i1"]["vorschlag"] == "Fleisch & Wurst"  # Salami, by name
    assert by_id["i1"]["quelle"] == "name"
    assert data.get(corn).gruppe == "Gläser"  # nothing changed


async def test_ws_suggest_groups_falls_back_to_name(
    hass,
    data,  # noqa: F811
    hass_ws_client,
    aioclient_mock,
):
    for host in ("openfoodfacts", "openbeautyfacts", "openproductsfacts"):
        aioclient_mock.get(
            f"https://world.{host}.org/api/v2/product/4012345678901.json", status=500
        )
    await add(hass, name="Butterschmalz", ean="4012345678901")
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "nachschub/suggest_groups"})
    items = (await client.receive_json())["result"]["items"]
    hit = next(i for i in items if i["name"] == "Butterschmalz")
    assert (hit["vorschlag"], hit["quelle"]) == ("Butter", "name")
