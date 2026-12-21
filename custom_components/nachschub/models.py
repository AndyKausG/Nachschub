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
    foto_v: int = 0
    geprueft: str | None = None
    gekauft: str | None = None  # last time bought (finish shopping)
    chargen: list[dict[str, Any]] = field(default_factory=list)  # [{mhd, menge}]
    # shopping baskets per person (HA user id; "" = shared, e.g. automations):
    # {person: {"menge": pieces, "mhd": best-before or None}}, not yet at home
    koerbe: dict[str, dict[str, Any]] = field(default_factory=dict)
    # False: stock only (e.g. frozen portions, home-made): tracked with batches
    # and best-before dates, but never missing, never on the shopping list
    nachkauf: bool = True
    einheit: str | None = None  # shown with the count: "2 Bund"; None = pieces
    favorit: bool = False  # frequently used: own filter chip in the stock card
    # bought once (e.g. scanned onto the list): on the list until bought, then
    # stock only (nachkauf False) instead of coming back on the list
    einmal: bool = False
    # put on the list by hand, stock unchanged: {"menge": pieces, "fuer": person}
    vormerkung: dict[str, Any] | None = None
    # "not this time": missing, but left off the list until the next purchase
    ausgesetzt: bool = False
    # ids of items merged into this one: their printed labels still find it
    alte_ids: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)

    def in_basket(self) -> bool:
        return any(b.get("menge") for b in self.koerbe.values())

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
        if "koerbe" in d:
            koerbe = {k: dict(v) for k, v in (d["koerbe"] or {}).items()}
        elif d.get("korb"):
            # data from before baskets per person: one shared basket
            koerbe = {"": {"menge": d["korb"], "mhd": d.get("korb_mhd")}}
        else:
            koerbe = {}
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
            foto_v=d.get("foto_v", 0),
            geprueft=d.get("geprueft"),
            gekauft=d.get("gekauft"),
            chargen=chargen,
            koerbe=koerbe,
            nachkauf=d.get("nachkauf", True),
            einheit=d.get("einheit"),
            favorit=bool(d.get("favorit", False)),
            einmal=bool(d.get("einmal", False)),
            vormerkung=dict(d["vormerkung"]) if d.get("vormerkung") else None,
            ausgesetzt=bool(d.get("ausgesetzt", False)),
            alte_ids=list(d.get("alte_ids") or []),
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
