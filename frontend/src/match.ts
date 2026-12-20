import { isLow } from "./format";
import type { Item } from "./types";

/** What a barcode lookup tells about an unknown product (Open Food Facts & co.). */
export interface ProductHint {
  name: string;
  marke?: string | null;
  kategorie?: string | null;
  gruppe?: string | null;
}

export interface MatchCandidate {
  item: Item;
  score: number;
  /** the item is on the shopping list right now */
  onList: boolean;
}

/** Words that say nothing about what a product is. */
const STOP = new Set([
  "art", "nach", "mit", "und", "der", "die", "das", "den", "dem", "des", "von", "vom", "im", "in", "aus", "auf",
  "fuer", "zum", "zur", "ein", "eine", "bio", "original", "classic", "klassisch", "fein", "feine", "feiner", "extra",
  "premium", "mini", "maxi", "gross", "klein", "stueck", "stk", "packung", "pack", "dose", "glas", "flasche", "beutel",
  "the", "and", "with", "of", "de", "la", "le", "et", "al", "con", "di",
]);

/** Lower case, umlauts spelled out, accents dropped: "Würstchen" -> "wuerstchen". */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Meaningful words of a text; units, numbers and filler words are dropped. */
export function words(s: string | null | undefined, drop: Set<string> = new Set()): string[] {
  if (!s) return [];
  return [
    ...new Set(
      norm(s)
        .split(/[^a-z]+/)
        .filter((w) => w.length >= 3 && !STOP.has(w) && !drop.has(w)),
    ),
  ];
}

/** Same word, or one is part of the other (compounds: "rostbratwuerstchen" ~ "bratwurst" no, ~ "wuerstchen" yes). */
function similar(a: string, b: string): boolean {
  if (a === b) return true;
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  if (s.length < 4) return false;
  return l.includes(s) || (s.endsWith("en") && l.includes(s.slice(0, -2))) || (s.endsWith("n") && l.includes(s.slice(0, -1)));
}

/** Share of the item's words that turn up in the given product words (0..1). */
function overlap(itemWords: string[], productWords: string[]): number {
  if (itemWords.length === 0 || productWords.length === 0) return 0;
  const hit = itemWords.filter((w) => productWords.some((p) => similar(w, p))).length;
  return hit / itemWords.length;
}

/**
 * Existing items an unknown barcode probably belongs to ("other shop, other
 * Nürnberger"): word overlap of the names, the product's category and group.
 * Items on the shopping list rank first. Never decides alone: the user confirms.
 */
export function matchCandidates(product: ProductHint | null | undefined, items: Item[], limit = 3): MatchCandidate[] {
  if (!product?.name) return [];
  const brand = new Set(words(product.marke));
  const nameWords = words(product.name, brand);
  const catWords = words(product.kategorie, brand);
  const out: MatchCandidate[] = [];
  for (const item of items) {
    if (item.status !== "aktiv") continue;
    const own = words(item.name, brand);
    const byName = overlap(own, nameWords);
    const byCat = overlap(own, catWords);
    if (byName === 0 && byCat === 0) continue; // the group alone is too vague
    const onList = isLow(item) || (item.korb ?? 0) > 0;
    const sameGroup = !!product.gruppe && product.gruppe === item.gruppe;
    // ... and how much of the scanned name the item explains ("Tomaten passiert" beats "Tomaten")
    const cover = overlap(nameWords, own);
    const score = 3 * byName + cover + 2 * byCat + (sameGroup ? 1 : 0) + (onList ? 1.5 : 0);
    // off the list a hint is not enough: the name has to fit well
    if (!onList && byName < 0.5) continue;
    out.push({ item, score, onList });
  }
  return out.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name)).slice(0, limit);
}

/** Items on the shopping list, as a fallback when nothing matches by name. */
export function listItems(items: Item[], limit = 8): Item[] {
  return items
    .filter((i) => i.status === "aktiv" && isLow(i))
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, limit);
}
