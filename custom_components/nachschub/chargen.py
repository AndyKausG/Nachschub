"""Batches ("Chargen"): stock split by best-before date. Pure helpers, no I/O.

A batch is ``{"mhd": "yyyy-mm-dd" | None, "menge": int}``. Consuming takes the
earliest dated batch first (FIFO); batches without a date are used last.
"""

from __future__ import annotations

from typing import Any

Batch = dict[str, Any]


def _key(b: Batch) -> tuple[bool, str]:
    return (b["mhd"] is None, b["mhd"] or "")


def normalize(batches: list[Batch]) -> list[Batch]:
    """Merge equal dates, drop empty batches, sort (dated first, by date)."""
    merged: dict[str | None, int] = {}
    for b in batches:
        if b["menge"] > 0:
            merged[b["mhd"]] = merged.get(b["mhd"], 0) + int(b["menge"])
    return sorted(
        ({"mhd": m, "menge": n} for m, n in merged.items()),
        key=_key,
    )


def total(batches: list[Batch]) -> int:
    return sum(b["menge"] for b in batches)


def earliest(batches: list[Batch]) -> str | None:
    """Earliest best-before date, None without any dated batch."""
    dated = [b["mhd"] for b in batches if b["mhd"]]
    return min(dated) if dated else None


def add(batches: list[Batch], mhd: str | None, menge: int) -> list[Batch]:
    return normalize([*batches, {"mhd": mhd, "menge": menge}])


def consume(batches: list[Batch], menge: int) -> tuple[list[Batch], list[Batch]]:
    """Take `menge` pieces FIFO; returns (remaining, removed)."""
    left, removed = menge, []
    out: list[Batch] = []
    for b in normalize(batches):
        take = min(left, b["menge"])
        if take:
            removed.append({"mhd": b["mhd"], "menge": take})
            left -= take
        if b["menge"] - take:
            out.append({"mhd": b["mhd"], "menge": b["menge"] - take})
    return out, removed


def remove_exact(batches: list[Batch], mhd: str | None, menge: int) -> list[Batch]:
    """Take pieces from the batch with this date first, the rest FIFO."""
    out, left = [], menge
    for b in normalize(batches):
        if b["mhd"] == mhd and left:
            take = min(left, b["menge"])
            left -= take
            b = {"mhd": b["mhd"], "menge": b["menge"] - take}
        out.append(b)
    rest, _ = consume(out, left)
    return rest


def fit(batches: list[Batch], bestand: int) -> list[Batch]:
    """Never more pieces in batches than in stock: trim from the latest."""
    out = normalize(batches)
    over = total(out) - bestand
    for b in reversed(out):
        if over <= 0:
            break
        cut = min(over, b["menge"])
        b["menge"] -= cut
        over -= cut
    return normalize(out)


def set_earliest(batches: list[Batch], mhd: str | None, bestand: int) -> list[Batch]:
    """Set (or clear) the date of the first batch; creates one for loose stock."""
    out = normalize(batches)
    if not out:
        return [{"mhd": mhd, "menge": bestand}] if mhd and bestand > 0 else []
    out[0] = {"mhd": mhd, "menge": out[0]["menge"]}
    return normalize(out)
