"""Tests for models and persistence (Task 1)."""

from custom_components.nachschub.const import STORAGE_CATALOG, STORAGE_LOG
from custom_components.nachschub.data import NachschubData
from custom_components.nachschub.models import Item, LogEntry


def make_item(**kw) -> Item:
    base = dict(
        id="i1",
        name="Salami",
        symbol="🥓",
        gruppe=None,
        soll=3,
        bestand=3,
        schwelle=0,
        status="aktiv",
    )
    base.update(kw)
    return Item(**base)


def test_item_roundtrip():
    item = make_item(gruppe="Kühlschrank", ean="4000000000000")
    assert Item.from_dict(item.to_dict()) == item


def test_item_from_dict_without_ean():
    d = make_item().to_dict()
    d.pop("ean")
    assert Item.from_dict(d).ean is None


def test_logentry_roundtrip():
    e = LogEntry(
        "l1", "2026-12-19T10:00:00+00:00", "i1", "consume", 3, 2, "andy", False
    )
    assert LogEntry.from_dict(e.to_dict()) == e


async def _data(hass, items):
    data = NachschubData(hass)
    await data.async_load()
    data._items = {i.id: i for i in items}
    return data


async def test_missing_only_active_at_or_below_threshold(hass):
    data = await _data(
        hass,
        [
            make_item(id="a", name="A", bestand=0, schwelle=0),
            make_item(id="b", name="B", bestand=1, schwelle=1),
            make_item(id="c", name="C", bestand=2, schwelle=1),
            make_item(id="d", name="D", bestand=0, status="pausiert"),
            make_item(id="e", name="E", bestand=0, status="archiviert"),
        ],
    )
    assert [i.id for i in data.missing()] == ["a", "b"]


async def test_sorted_by_gruppe_then_name(hass):
    data = await _data(
        hass,
        [
            make_item(id="1", name="Zucker", gruppe="Vorrat"),
            make_item(id="2", name="Butter", gruppe="Kühl"),
            make_item(id="3", name="Apfel", gruppe="Kühl"),
            make_item(id="4", name="Mais", gruppe=None),
        ],
    )
    assert [i.id for i in data.items] == ["4", "3", "2", "1"]


async def test_load_from_existing_storage(hass, hass_storage):
    hass_storage[STORAGE_CATALOG] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_CATALOG,
        "data": {
            "items": [make_item().to_dict()],
            "shopping_finished_at": "2026-12-19T09:00:00+00:00",
        },
    }
    hass_storage[STORAGE_LOG] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_LOG,
        "data": {
            "entries": [
                LogEntry(
                    "l1", "2026-12-19T10:00:00+00:00", "i1", "consume", 3, 2, "x", False
                ).to_dict()
            ]
        },
    }
    data = NachschubData(hass)
    await data.async_load()
    assert data.get("i1").name == "Salami"
    assert data.shopping_finished_at == "2026-12-19T09:00:00+00:00"
    assert [e.id for e in data.recent()] == ["l1"]
    assert data.get("nope") is None


async def test_old_log_entries_are_dropped_on_load(hass, hass_storage):
    """Entries older than LOG_KEEP_DAYS go, the newest LOG_KEEP_MIN and merges stay."""
    from custom_components.nachschub.const import LOG_KEEP_MIN

    old = "2020-01-01T10:00:00+00:00"
    entries = [
        LogEntry(f"o{n}", old, "i1", "consume", 3, 2, "x").to_dict()
        for n in range(LOG_KEEP_MIN + 50)
    ]
    entries.insert(0, LogEntry("m", old, "i1", "merge", 1, 2, "x").to_dict())
    hass_storage[STORAGE_LOG] = {
        "version": 1,
        "minor_version": 1,
        "key": STORAGE_LOG,
        "data": {"entries": entries},
    }
    data = NachschubData(hass)
    await data.async_load()
    ids = [e.id for e in data._log]
    assert len(ids) == LOG_KEEP_MIN + 1
    assert ids[0] == "m"
    assert ids[-1] == f"o{LOG_KEEP_MIN + 49}"
