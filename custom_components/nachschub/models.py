"""Data models for Nachschub."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any, Literal

Status = Literal["aktiv", "pausiert", "archiviert"]


@dataclass
class Item:
    """A catalog item."""

    id: str
    name: str
    symbol: str
    gruppe: str | None
    soll: int
    bestand: int
    schwelle: int
    status: Status
    ean: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Item:
        return cls(
            id=d["id"],
            name=d["name"],
            symbol=d.get("symbol", "📦"),
            gruppe=d.get("gruppe"),
            soll=d["soll"],
            bestand=d["bestand"],
            schwelle=d.get("schwelle", 0),
            status=d.get("status", "aktiv"),
            ean=d.get("ean"),
        )


@dataclass
class LogEntry:
    """One logged action."""

    id: str
    zeit: str
    item_id: str
    art: str
    vorher: int
    nachher: int
    quelle: str
    rueckgaengig: bool = False

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> LogEntry:
        return cls(
            id=d["id"],
            zeit=d["zeit"],
            item_id=d["item_id"],
            art=d["art"],
            vorher=d["vorher"],
            nachher=d["nachher"],
            quelle=d["quelle"],
            rueckgaengig=d.get("rueckgaengig", False),
        )
