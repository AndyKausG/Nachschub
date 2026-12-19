import { t } from "./i18n";

const DAY = 86_400_000;

export const isoDate = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function parseIso(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(base: Date, days: number): Date {
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
}

/** Whole days from `today` until `mhd` (negative = expired). */
export function daysUntil(mhd: string, today: Date = new Date()): number {
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((parseIso(mhd).getTime() - t0.getTime()) / DAY);
}

export interface Badge {
  text: string;
  level: "red" | "yellow";
}

/** Tile badge: expired/today red, up to 2 days yellow, otherwise none. */
export function mhdBadge(mhd: string | null, lang: string, today = new Date()): Badge | undefined {
  if (!mhd) return undefined;
  const d = daysUntil(mhd, today);
  if (d < 0) return { text: t("expired", lang), level: "red" };
  if (d === 0) return { text: t("today", lang), level: "red" };
  if (d === 1) return { text: t("tomorrow", lang), level: "yellow" };
  if (d === 2) return { text: t("in_days", lang, { n: 2 }), level: "yellow" };
  return undefined;
}

/** "Do 24.12." */
export function shortDate(d: Date, lang: string): string {
  const wd = new Intl.DateTimeFormat(lang.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short",
  })
    .format(d)
    .replace(".", "");
  return `${wd} ${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.`;
}
