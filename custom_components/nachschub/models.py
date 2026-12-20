"""Data models for Nachschub."""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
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
    weitere_eans: list[str] = field(default_factory=list)
    laeden: list[str] = field(default_factory=list)
    verderblich: bool = False
    haltbarkeit_tage: int | None = None
    mhd: str | None = None
    packung: str | None = None
    gebinde: int = 1
    kategorie: str | None = None
    korb: int | None = None  # pieces in the shopping basket, not yet at home
    foto_v: int = 0
    geprueft: str | None = None
    gekauft: str | None = None  # last time bought (finish shopping)
    chargen: list[dict[str, Any]] = field(default_factory=list)  # [{mhd, menge}]
    korb_mhd: str | None = None  # best-before date of the basket pieces
    # False: stock only (e.g. frozen portions, home-made): tracked with batches
    # and best-before dates, but never missing, never on the shopping list
    nachkauf: bool = True

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    def all_eans(self) -> list[str]:
        return ([self.ean] if self.ean else []) + list(self.weitere_eans)

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Item:
        if "chargen" in d:
            chargen = [dict(b) for b in d["chargen"]]
        elif d.get("mhd") and d.get("bestand", 0) > 0:
            # data from before batches: one batch with the whole stock
            chargen = [{"mhd": d["mhd"], "menge": d["bestand"]}]
        else:
            chargen = []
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
            weitere_eans=list(d.get("weitere_eans", [])),
            laeden=list(d.get("laeden", [])),
            verderblich=d.get("verderblich", False),
            haltbarkeit_tage=d.get("haltbarkeit_tage"),
            mhd=d.get("mhd"),
            packung=d.get("packung"),
            gebinde=d.get("gebinde", 1),
            kategorie=d.get("kategorie"),
            korb=d.get("korb"),
            foto_v=d.get("foto_v", 0),
            geprueft=d.get("geprueft"),
            gekauft=d.get("gekauft"),
            chargen=chargen,
            korb_mhd=d.get("korb_mhd"),
            nachkauf=d.get("nachkauf", True),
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
    daten: dict[str, Any] | None = None  # merge: items before the merge

    def to_dict(self) -> dict[str, Any]:
        # by hand: asdict() deep-copies and is slow for thousands of entries
        return {
            "id": self.id,
            "zeit": self.zeit,
            "item_id": self.item_id,
            "art": self.art,
            "vorher": self.vorher,
            "nachher": self.nachher,
            "quelle": self.quelle,
            "rueckgaengig": self.rueckgaengig,
            "daten": self.daten,
        }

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
            daten=d.get("daten"),
        )
