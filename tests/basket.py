"""Test helpers: the (shared) basket of an item, as before 0.3."""

from custom_components.nachschub.data import NachschubData


def korb(item, person: str = ""):
    menge, _ = NachschubData.own_basket(item, person)
    return menge or None


def korb_mhd(item, person: str = ""):
    menge, mhd = NachschubData.own_basket(item, person)
    return mhd if menge else None
