import { vi } from "vitest";
import type { Item, Snapshot } from "../src/types";

export const item = (o: Partial<Item> = {}): Item => ({
  id: "i1",
  name: "Salami",
  symbol: "🥓",
  gruppe: null,
  soll: 3,
  bestand: 3,
  schwelle: 0,
  status: "aktiv",
  ean: null,
  laeden: [],
  verderblich: false,
  haltbarkeit_tage: null,
  mhd: null,
  packung: null,
  weitere_eans: [],
  gebinde: 1,
  korb: null,
  kategorie: null,
  foto_v: 0,
  geprueft: null,
  gekauft: null,
  ...o,
});

export const snap = (items: Item[], o: Partial<Snapshot> = {}): Snapshot => ({
  items,
  missing: items
    .filter((i) => i.status === "aktiv" && i.nachkauf !== false && i.bestand <= i.schwelle)
    .map((i) => i.id),
  basket: [],
  recent: [],
  shopping_finished_at: null,
  shops: [...new Set(items.flatMap((i) => i.laeden))].sort(),
  ...o,
});

export function fakeHass() {
  const hass: any = {
    connected: true,
    language: "de",
    callService: vi.fn().mockResolvedValue(undefined),
    callWS: vi.fn().mockResolvedValue({ response: { item: { id: "new" } } }),
    sub: null as null | ((s: Snapshot) => void),
    connection: {
      subscribeMessage: vi.fn(async (cb: (s: Snapshot) => void) => {
        hass.sub = cb;
        return () => undefined;
      }),
    },
  };
  return hass;
}

const ev = (type: string, x = 0, y = 0) =>
  Object.assign(new Event(type, { bubbles: true }), { clientX: x, clientY: y });

export function tap(el: Element) {
  el.dispatchEvent(ev("pointerdown"));
  el.dispatchEvent(ev("pointerup"));
}

export function longPress(el: Element) {
  el.dispatchEvent(ev("pointerdown"));
  vi.advanceTimersByTime(650);
  el.dispatchEvent(ev("pointerup"));
}

export async function mount(tag: string, config: Record<string, unknown> = {}) {
  const el: any = document.createElement(tag);
  // most tests act on an unlocked grid; lock tests pass sperre: true
  el.setConfig(tag === "nachschub-vorrat-card" ? { sperre: false, ...config } : config);
  const hass = fakeHass();
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  await Promise.resolve();
  return { el, hass };
}
