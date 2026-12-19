import type { Item } from "./types";

export const isLow = (i: Item): boolean => i.bestand <= i.schwelle;

export const fillRatio = (i: Item): number =>
  Math.max(0, Math.min(1, i.bestand / Math.max(1, i.soll)));

export const visible = (items: Item[]): Item[] =>
  items.filter((i) => i.status === "aktiv");

export function groups(items: Item[]): string[] {
  return [
    ...new Set(items.map((i) => i.gruppe).filter((g): g is string => !!g)),
  ].sort((a, b) => a.localeCompare(b));
}
