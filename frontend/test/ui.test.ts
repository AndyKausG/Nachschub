import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/ui";
import { addDays, daysUntil, isoDate, mhdBadge, shortDate } from "../src/mhd";
import { PhotoCache } from "../src/photos";
import { tint } from "../src/colors";
import { item } from "./helpers";

afterEach(() => (document.body.innerHTML = ""));

describe("stepper", () => {
  it("emits the new value, respects min and max", async () => {
    const el: any = document.createElement("nachschub-stepper");
    el.value = 1;
    el.min = 0;
    el.max = 2;
    document.body.appendChild(el);
    await el.updateComplete;
    const seen: number[] = [];
    el.addEventListener("change", (e: any) => seen.push(e.detail));
    el.shadowRoot.querySelector("[data-plus]").click();
    el.shadowRoot.querySelector("[data-minus]").click();
    expect(seen).toEqual([2, 0]);
    el.value = 2;
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("[data-plus]").hasAttribute("disabled")).toBe(true);
    el.value = 0;
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("[data-minus]").hasAttribute("disabled")).toBe(true);
  });
});

describe("mhd", () => {
  const today = new Date(2026, 11, 20);
  it("badges: expired/today red, tomorrow and 2 days yellow, later none", () => {
    expect(mhdBadge("2026-12-19", "de", today)).toEqual({ text: "abgelaufen", level: "red" });
    expect(mhdBadge("2026-12-20", "de", today)).toEqual({ text: "heute", level: "red" });
    expect(mhdBadge("2026-12-21", "de", today)).toEqual({ text: "morgen", level: "yellow" });
    expect(mhdBadge("2026-12-22", "de", today)?.level).toBe("yellow");
    expect(mhdBadge("2026-12-23", "de", today)).toBeUndefined();
    expect(mhdBadge(null, "de", today)).toBeUndefined();
  });
  it("date helpers", () => {
    expect(daysUntil("2026-12-24", today)).toBe(4);
    expect(isoDate(addDays(today, 5))).toBe("2026-12-25");
    expect(shortDate(new Date(2026, 11, 24), "de")).toBe("Do 24.12.");
  });
});

describe("photo cache and tint", () => {
  it("fetches photos once per version and serves them by version", async () => {
    const api: any = { getPhotos: vi.fn().mockResolvedValue({ i1: "data:image/jpeg;base64,AAA" }) };
    const cache = new PhotoCache();
    const it1 = item({ foto_v: 1 });
    expect(cache.get(it1)).toBeUndefined();
    const changed = vi.fn();
    await cache.sync([it1, item({ id: "x", foto_v: 0 })], api, changed);
    expect(api.getPhotos).toHaveBeenCalledWith(["i1"]);
    expect(cache.get(it1)).toBe("data:image/jpeg;base64,AAA");
    await cache.sync([it1], api, changed);
    expect(api.getPhotos).toHaveBeenCalledTimes(1);
    expect(cache.get({ ...it1, foto_v: 2 })).toBeUndefined();
  });
  it("tint is stable", () => {
    expect(tint("Salami")).toBe(tint("Salami"));
  });
});

describe("picker", () => {
  async function mk(o: any = {}) {
    const el: any = document.createElement("nachschub-picker");
    Object.assign(el, { options: ["Kühl", "Vorrat"], value: "", ...o });
    document.body.appendChild(el);
    await el.updateComplete;
    const seen: string[] = [];
    el.addEventListener("change", (e: any) => seen.push(e.detail));
    return { el, seen };
  }
  it("selects an option, deselects when allowNone", async () => {
    const { el, seen } = await mk({ allowNone: true });
    el.shadowRoot.querySelector('[data-opt="Kühl"]').click();
    await el.updateComplete;
    el.shadowRoot.querySelector('[data-opt="Kühl"]').click();
    expect(seen).toEqual(["Kühl", ""]);
  });
  it("keeps the selection without allowNone", async () => {
    const { el, seen } = await mk({ value: "Kühl" });
    el.shadowRoot.querySelector('[data-opt="Kühl"]').click();
    expect(seen).toEqual(["Kühl"]);
  });
  it("creates a new entry and shows it selected", async () => {
    const { el, seen } = await mk();
    const input = el.shadowRoot.querySelector("[data-new]") as HTMLInputElement;
    input.value = " Tiefkühl ";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    el.shadowRoot.querySelector("[data-add]").click();
    await el.updateComplete;
    expect(seen).toEqual(["Tiefkühl"]);
    expect(el.shadowRoot.querySelector('[data-opt="Tiefkühl"]').classList.contains("on")).toBe(true);
  });
});
