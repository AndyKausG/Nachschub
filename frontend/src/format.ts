import type { Item } from "./types";

/** Stock-only items (nachkauf false) are never "missing". */
export const restocks = (i: Item): boolean => i.nachkauf !== false;

export const isLow = (i: Item): boolean => restocks(i) && i.bestand <= i.schwelle;

export const fillRatio = (i: Item): number =>
  Math.max(0, Math.min(1, i.bestand / Math.max(1, i.soll)));

export const visible = (items: Item[]): Item[] =>
  items.filter((i) => i.status === "aktiv");

export function groups(items: Item[]): string[] {
  return [
    ...new Set(items.map((i) => i.gruppe).filter((g): g is string => !!g)),
  ].sort((a, b) => a.localeCompare(b));
}

/** GS1 length (8/12/13/14) and check digit; mirrors the backend. */
export function isValidEan(ean: string): boolean {
  if (!/^\d+$/.test(ean) || ![8, 12, 13, 14].includes(ean.length)) return false;
  const d = [...ean].map(Number);
  const check = d.pop() as number;
  const total = d.reverse().reduce((a, v, i) => a + v * (i % 2 === 0 ? 3 : 1), 0);
  return (10 - (total % 10)) % 10 === check;
}

/** " Bund" after a count when the item has a unit, "" for pieces. */
export const unitSuffix = (i: { einheit?: string | null }): string => (i.einheit ? ` ${i.einheit}` : "");

/** Units offered for loose goods (free text is allowed too). */
export const UNITS = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
