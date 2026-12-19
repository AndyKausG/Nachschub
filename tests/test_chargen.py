"""Tests for the batch helpers."""

from custom_components.nachschub import chargen as c


def b(mhd, n):
    return {"mhd": mhd, "menge": n}


def test_normalize_merges_sorts_and_drops_empty():
    out = c.normalize(
        [
            b("2026-12-30", 1),
            b(None, 2),
            b("2026-12-25", 1),
            b("2026-12-30", 2),
            b("2026-12-01", 0),
        ]
    )
    assert out == [b("2026-12-25", 1), b("2026-12-30", 3), b(None, 2)]


def test_earliest_ignores_undated():
    assert (
        c.earliest([b(None, 1), b("2026-12-30", 1), b("2026-12-25", 1)]) == "2026-12-25"
    )
    assert c.earliest([b(None, 3)]) is None
    assert c.earliest([]) is None


def test_consume_is_fifo_and_returns_removed():
    ch = [b("2026-12-25", 2), b("2026-12-30", 3), b(None, 1)]
    rest, removed = c.consume(ch, 3)
    assert rest == [b("2026-12-30", 2), b(None, 1)]
    assert removed == [b("2026-12-25", 2), b("2026-12-30", 1)]
    rest, removed = c.consume(ch, 99)
    assert rest == [] and c.total(removed) == 6


def test_remove_exact_prefers_the_named_batch():
    ch = [b("2026-12-25", 2), b("2026-12-30", 3)]
    assert c.remove_exact(ch, "2026-12-30", 2) == [
        b("2026-12-25", 2),
        b("2026-12-30", 1),
    ]
    assert c.remove_exact(ch, "2026-12-30", 4) == [b("2026-12-25", 1)]


def test_fit_trims_from_the_latest():
    assert c.fit([b("2026-12-25", 2), b("2026-12-30", 3)], 3) == [
        b("2026-12-25", 2),
        b("2026-12-30", 1),
    ]
    assert c.fit([b("2026-12-25", 2)], 5) == [b("2026-12-25", 2)]


def test_set_earliest():
    assert c.set_earliest([], "2026-12-25", 3) == [b("2026-12-25", 3)]
    assert c.set_earliest([], "2026-12-25", 0) == []
    assert c.set_earliest(
        [b("2026-12-25", 1), b("2026-12-30", 2)], "2026-12-31", 3
    ) == [b("2026-12-30", 2), b("2026-12-31", 1)]
    assert c.set_earliest([b("2026-12-25", 1), b(None, 2)], None, 3) == [b(None, 3)]
