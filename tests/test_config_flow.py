"""Tests for config flow and translations (Task 7)."""

import json
import re
from pathlib import Path

import pytest
from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResultType

from custom_components.nachschub.const import DOMAIN

PKG = Path(__file__).parent.parent / "custom_components" / "nachschub"


async def test_flow_creates_entry_once(hass):
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    again = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": config_entries.SOURCE_USER}
    )
    assert again["type"] is FlowResultType.ABORT
    assert again["reason"] == "single_instance_allowed"


def _error_keys() -> set[str]:
    keys: set[str] = set()
    for f in PKG.glob("*.py"):
        keys |= set(re.findall(r'_error\(\s*"([a-z_]+)"', f.read_text()))
        keys |= set(re.findall(r'raise_error\(\s*"([a-z_]+)"', f.read_text()))
    return keys


@pytest.mark.parametrize("lang", ["de", "en"])
def test_all_error_keys_translated(lang):
    tr = json.loads((PKG / "translations" / f"{lang}.json").read_text())
    keys = _error_keys()
    assert {"item_not_found", "duplicate_ean", "nothing_to_undo"} <= keys
    missing = keys - set(tr["exceptions"])
    assert not missing, missing
    for key in keys:
        assert tr["exceptions"][key]["message"].strip()


@pytest.mark.parametrize("lang", ["de", "en"])
def test_services_and_entities_translated(lang):
    tr = json.loads((PKG / "translations" / f"{lang}.json").read_text())
    for action in (
        "consume restock set_stock undo get_stock add_item update_item "
        "finish_shopping put_in_basket take_from_basket merge_items add_ean"
    ).split():
        assert tr["services"][action]["name"]
    assert tr["entity"]["sensor"]["missing_count"]["name"]
    assert "single_instance_allowed" in tr["config"]["abort"]
