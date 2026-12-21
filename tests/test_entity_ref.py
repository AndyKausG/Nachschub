"""Actions name the item by its sensor (entity picker in automations)."""

import pytest
import voluptuous as vol
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er

from custom_components.nachschub.const import DOMAIN

from .test_actions import call, data  # noqa: F401


def _sensor(hass, unique_id):
    return er.async_get(hass).async_get_entity_id("sensor", DOMAIN, unique_id)


async def test_consume_restock_by_entity(hass, data):  # noqa: F811
    ent = _sensor(hass, "i1")
    await call(hass, "consume", entity_id=ent, quelle="Spülmaschine")
    assert data.get("i1").bestand == 2
    assert data.recent(1)[0].quelle == "Spülmaschine"
    await call(hass, "restock", entity_id=[ent])  # a target list with one entity
    assert data.get("i1").bestand == 3
    await call(hass, "add_to_list", entity_id=ent, menge=2)
    assert data.get("i1").vormerkung["menge"] == 2


async def test_wrong_or_missing_reference_is_refused(hass, data):  # noqa: F811
    with pytest.raises(vol.Invalid):
        await call(hass, "consume", menge=1)
    with pytest.raises(ServiceValidationError):
        await call(hass, "consume", entity_id=_sensor(hass, "missing_count"))
    with pytest.raises(ServiceValidationError):
        await call(hass, "consume", entity_id="sensor.gibt_es_nicht")
