"""The shipped blueprint is valid YAML and calls an existing action."""

from pathlib import Path

import yaml

BP = (
    Path(__file__).parent.parent
    / "blueprints/automation/nachschub/verbrauch_bei_geraet.yaml"
)


class _Loader(yaml.SafeLoader):
    pass


_Loader.add_constructor("!input", lambda loader, node: {"!input": node.value})


def test_blueprint_structure():
    bp = yaml.load(BP.read_text(), Loader=_Loader)  # noqa: S506
    meta = bp["blueprint"]
    assert meta["domain"] == "automation"
    assert set(meta["input"]) == {
        "geraet",
        "laeuft",
        "fertig",
        "artikel",
        "menge",
        "quelle",
    }
    trig = bp["triggers"][0]
    assert trig["from"] == {"!input": "laeuft"}
    assert trig["to"] == {"!input": "fertig"}
    step = bp["actions"][0]["repeat"]["sequence"][0]
    assert step["action"] == "nachschub.consume"
    assert step["data"]["entity_id"] == "{{ repeat.item }}"


def test_blueprint_passes_home_assistant_validation():
    from homeassistant.components.automation.config import AUTOMATION_BLUEPRINT_SCHEMA
    from homeassistant.components.blueprint.models import Blueprint
    from homeassistant.util.yaml import load_yaml

    bp = Blueprint(
        load_yaml(BP), expected_domain="automation", schema=AUTOMATION_BLUEPRINT_SCHEMA
    )
    assert bp.name.startswith("Nachschub")
    assert bp.inputs["laeuft"]["default"] == "run"
