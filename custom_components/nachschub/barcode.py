"""Product lookup via Open Food/Beauty/Products Facts (backend only, cached)."""

from __future__ import annotations

import re
import time
from dataclasses import dataclass

import aiohttp
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN

API = "https://world.openfoodfacts.org/api/v2/product/{ean}.json"
# Sister databases, asked in this order when the previous one does not know the code.
SOURCES: tuple[tuple[str, str], ...] = (
    ("off", API),
    ("obf", "https://world.openbeautyfacts.org/api/v2/product/{ean}.json"),
    ("opf", "https://world.openproductsfacts.org/api/v2/product/{ean}.json"),
)
SOURCE_GROUP = {"obf": "Drogerie"}
FIELDS = "product_name,brands,quantity,categories,categories_tags"
# Generic client name only; no contact details of the user.
USER_AGENT = (
    "Nachschub - Home Assistant - Version 0.1.0 - "
    "https://github.com/AndyKausG/Nachschub - scan"
)
_KEY_CACHE = f"{DOMAIN}_barcode_cache"
# "unknown" is cached only for a while: the databases grow
UNKNOWN_TTL = 6 * 3600
CACHE_MAX = 500


class LookupFailed(Exception):
    """The lookup could not be completed (network, server, bad response)."""


@dataclass
class ProductInfo:
    name: str
    marke: str | None = None
    menge: str | None = None
    kategorie: str | None = None
    gebinde: int = 1
    gruppe: str | None = None
    quelle: str = "off"

    def to_dict(self) -> dict[str, str | int | None]:
        return {
            "name": self.name,
            "marke": self.marke,
            "menge": self.menge,
            "kategorie": self.kategorie,
            "gebinde": self.gebinde,
            "gruppe": self.gruppe,
            "quelle": self.quelle,
        }


# Standard groups; first matching rule wins (most specific first).
# Keywords are matched as substrings against Open Food Facts category tags.
GROUP_RULES: tuple[tuple[str, tuple[str, ...]], ...] = (
    ("Tiefkühl", ("frozen",)),
    ("Konservendosen", ("canned", "preserved-", "tinned")),
    ("Butter", ("butters",)),
    ("Milchprodukte", ("dairies", "milks", "creams", "cheeses", "yogurts", "quark")),
    (
        "Fleisch & Wurst",
        ("meats", "sausages", "hams", "poultr", "fishes", "seafood"),
    ),
    ("Obst & Gemüse", ("fruits", "vegetables")),
    ("Getränke", ("beverages", "waters", "juices", "sodas", "beers", "wines")),
    (
        "Genuss",
        ("snacks", "chocolates", "biscuits", "confectioneries", "sweets", "chips"),
    ),
    (
        "Trockenware",
        ("pasta", "rices", "flours", "cereals", "legumes", "sugars", "noodles"),
    ),
    ("Haushalt", ("cleaning", "detergent", "household", "hygiene", "paper")),
)


def suggest_group(tags: list[str] | None) -> str | None:
    """Standard group for Open Food Facts category tags, else None."""
    low = [str(t).lower() for t in tags or []]
    for group, keys in GROUP_RULES:
        if any(k in t for t in low for k in keys):
            return group
    return None


_MULTI = re.compile(r"(\d{1,2})\s*[x×]\s*\d", re.IGNORECASE)


def parse_gebinde(menge: str | None) -> int:
    """'450 g (3 x 150 g)' -> 3; otherwise 1."""
    m = _MULTI.search(menge or "")
    return max(1, int(m.group(1))) if m else 1


def is_variable_code(ean: str) -> bool:
    """13-digit in-store code (prefix 2): price or weight is part of the code."""
    return len(ean) == 13 and ean.isascii() and ean.isdigit() and ean[0] == "2"


def normalize_ean(ean: str) -> str:
    """Variable-weight codes are reduced to their fixed 7-digit article part."""
    ean = ean.strip()
    return ean[:7] if is_variable_code(ean) and is_valid_ean(ean) else ean


def is_valid_code(ean: str) -> bool:
    """A real EAN, or the 7-digit article part of a variable-weight code."""
    if len(ean) == 7 and ean.isascii() and ean.isdigit() and ean[0] == "2":
        return True
    return is_valid_ean(ean)


def is_valid_ean(ean: str) -> bool:
    """GS1 length (8/12/13/14 digits) and check digit."""
    if not ean.isascii() or not ean.isdigit() or len(ean) not in (8, 12, 13, 14):
        return False
    digits = [int(c) for c in ean]
    body, check = digits[:-1], digits[-1]
    total = sum(d * (3 if i % 2 == 0 else 1) for i, d in enumerate(reversed(body)))
    return (10 - total % 10) % 10 == check


async def async_lookup(hass: HomeAssistant, ean: str) -> ProductInfo | None:
    """Return product data, None if unknown; raise LookupFailed on errors."""
    if not is_valid_ean(ean):
        raise ServiceValidationError(
            translation_domain=DOMAIN, translation_key="invalid_ean"
        )
    cache: dict[str, tuple[float, ProductInfo | None]] = hass.data.setdefault(
        _KEY_CACHE, {}
    )
    hit = cache.get(ean)
    if hit is not None and (
        hit[1] is not None or time.monotonic() - hit[0] < UNKNOWN_TTL
    ):
        return hit[1]
    session = async_get_clientsession(hass)
    info: ProductInfo | None = None
    for source, url in SOURCES:
        product = await _fetch(session, url, ean)
        if product is not None:
            info = _product_info(product, source)
            break
    if len(cache) >= CACHE_MAX:
        cache.pop(next(iter(cache)))
    cache[ean] = (time.monotonic(), info)
    return info


async def _fetch(session: aiohttp.ClientSession, url: str, ean: str) -> dict | None:
    """One database: the product dict, None if unknown; LookupFailed on errors."""
    try:
        async with session.get(
            url.format(ean=ean),
            params={"fields": FIELDS},
            headers={"User-Agent": USER_AGENT},
            timeout=aiohttp.ClientTimeout(total=5),
        ) as resp:
            if resp.status == 404:
                # API v2 answers an unknown code with 404 (body status 0)
                return None
            if resp.status != 200:
                raise LookupFailed(f"HTTP {resp.status}")
            payload = await resp.json(content_type=None)
    except (TimeoutError, aiohttp.ClientError, ValueError) as err:
        raise LookupFailed(str(err)) from err
    if not isinstance(payload, dict):
        raise LookupFailed("unexpected response")
    product = payload.get("product") if payload.get("status") == 1 else None
    if isinstance(product, dict) and (product.get("product_name") or "").strip():
        return product
    return None


def _product_info(product: dict, source: str) -> ProductInfo:
    info = ProductInfo(
        name=product["product_name"].strip(),
        marke=(product.get("brands") or "").split(",")[0].strip() or None,
        menge=(product.get("quantity") or "").strip() or None,
        kategorie=(product.get("categories") or "").split(",")[-1].strip() or None,
        quelle=source,
    )
    info.gebinde = parse_gebinde(info.menge)
    tags = product.get("categories_tags")
    info.gruppe = SOURCE_GROUP.get(source) or suggest_group(
        tags if isinstance(tags, list) else None
    )
    return info
