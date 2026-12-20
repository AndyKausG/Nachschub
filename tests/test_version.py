"""All version numbers agree, and the changelog has an entry for the current one."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).parent.parent


def _manifest_version() -> str:
    path = ROOT / "custom_components/nachschub/manifest.json"
    return json.loads(path.read_text())["version"]


def test_versions_in_sync():
    v = _manifest_version()
    pkg = json.loads((ROOT / "frontend/package.json").read_text())
    lock = json.loads((ROOT / "frontend/package-lock.json").read_text())
    assert pkg["version"] == v
    assert lock["version"] == v
    assert lock["packages"][""]["version"] == v
    barcode = (ROOT / "custom_components/nachschub/barcode.py").read_text()
    assert f"Version {v} - " in barcode
    readme = (ROOT / "README.md").read_text()
    assert f"Version-{v}-" in readme


def test_changelog_has_current_version():
    v = _manifest_version()
    log = (ROOT / "CHANGELOG.md").read_text()
    assert "## [Unveröffentlicht]" in log
    heads = re.findall(r"^## \[(\d+\.\d+\.\d+)\] – \d{4}-\d{2}-\d{2}$", log, re.M)
    assert heads, "no version headings"
    assert heads[0] == v, f"newest changelog entry {heads[0]} != manifest {v}"
