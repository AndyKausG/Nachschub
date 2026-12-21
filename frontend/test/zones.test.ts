import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/einkaufen-card";
import { currentZone, myPerson, shopForZone } from "../src/zones";
import { item, mount, snap } from "./helpers";

const st = (entity_id: string, state: string, attributes: Record<string, any> = {}) => ({ entity_id, state, attributes });
const states = (where: string) => ({
  "person.andy": st("person.andy", where, { friendly_name: "Andy", user_id: "u1" }),
  "person.mama": st("person.mama", "home", { friendly_name: "Mama", user_id: "u2" }),
  "zone.kaufland_nord": st("zone.kaufland_nord", "1", { friendly_name: "Kaufland Nord" }),
  "zone.lidl": st("zone.lidl", "0", { friendly_name: "Lidl" }),
  "zone.metzgerei_mayer": st("zone.metzgerei_mayer", "0", { friendly_name: "Metzgerei Mayer" }),
});

describe("zones", () => {
  it("finds my person by user or by configuration", () => {
    expect(myPerson(states("home"), "u1")?.entity_id).toBe("person.andy");
    expect(myPerson(states("home"), "u9")).toBeUndefined();
    expect(myPerson(states("home"), "u1", "Mama")?.entity_id).toBe("person.mama");
    expect(myPerson(states("home"), undefined, "person.mama")?.entity_id).toBe("person.mama");
  });

  it("current zone ignores home and away", () => {
    const s = states("Kaufland Nord");
    expect(currentZone(s, s["person.andy"])).toEqual({ id: "zone.kaufland_nord", name: "Kaufland Nord" });
    expect(currentZone(s, { state: "home" })).toBeUndefined();
    expect(currentZone(s, { state: "not_home" })).toBeUndefined();
  });

  it("shop by name (also a branch) or by explicit mapping", () => {
    const shops = ["Kaufland", "Lidl", "Metzger", "Edeka", "Edeka Center"];
    expect(shopForZone({ id: "zone.lidl", name: "Lidl" }, shops)).toBe("Lidl");
    expect(shopForZone({ id: "zone.kaufland_nord", name: "Kaufland Nord" }, shops)).toBe("Kaufland");
    expect(shopForZone({ id: "zone.x", name: "Edeka Center Süd" }, shops)).toBe("Edeka Center");
    expect(shopForZone({ id: "zone.metzgerei_mayer", name: "Metzgerei Mayer" }, shops)).toBeUndefined();
    expect(shopForZone({ id: "zone.metzgerei_mayer", name: "Metzgerei Mayer" }, shops, { Metzger: "zone.metzgerei_mayer" })).toBe("Metzger");
    expect(shopForZone({ id: "zone.k2", name: "K2" }, shops, { Kaufland: ["zone.kaufland_nord", "K2"] })).toBe("Kaufland");
    expect(shopForZone(undefined, shops)).toBeUndefined();
  });
});

describe("shopping card follows the zone", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    localStorage.clear();
  });
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
  const items = [item({ id: "a", name: "Milch", bestand: 0, laeden: ["Kaufland"] }), item({ id: "b", name: "Brot", bestand: 0, laeden: ["Lidl"] })];

  async function setup(where: string, config: any = {}) {
    const { el, hass } = await mount("nachschub-einkaufen-card", config);
    hass.user = { id: "u1" };
    hass.states = states(where);
    el.hass = hass;
    hass.sub(snap(items));
    await el.updateComplete;
    return { el, hass };
  }
  const move = async (el: any, hass: any, where: string) => {
    hass.states = states(where);
    el.hass = hass;
    await el.updateComplete;
  };

  it("in a shop's zone the shop is preselected with 📍; leaving goes back to Alle", async () => {
    const { el, hass } = await setup("Kaufland Nord");
    expect(el._store).toBe("Kaufland");
    expect(q(el, '[data-store="Kaufland"]').textContent).toContain("📍");
    await move(el, hass, "not_home");
    expect(el._store).toBe("");
    expect(q(el, '[data-store="Kaufland"]').textContent).not.toContain("📍");
  });

  it("a shop chosen by hand stays when leaving the zone", async () => {
    const { el, hass } = await setup("Kaufland Nord");
    q(el, '[data-store="Lidl"]').click();
    await el.updateComplete;
    vi.advanceTimersByTime(25_000);
    await move(el, hass, "home");
    expect(el._store).toBe("Lidl");
  });

  it("does not switch while the list is in use; does so after a pause", async () => {
    const { el, hass } = await setup("home");
    expect(el._store).toBe("");
    q(el, ".root").dispatchEvent(new Event("pointerdown", { bubbles: true }));
    await move(el, hass, "Lidl");
    expect(el._store).toBe("");
    vi.advanceTimersByTime(21_000);
    await el.updateComplete;
    expect(el._store).toBe("Lidl");
  });

  it("zonen: false switches it off; laden_zonen maps other names", async () => {
    const off = await setup("Lidl", { zonen: false });
    expect(off.el._store).toBe("");
    document.body.innerHTML = "";
    localStorage.clear();
    const { el } = await setup("Metzgerei Mayer", { laden_zonen: { Lidl: "zone.metzgerei_mayer" } });
    expect(el._store).toBe("Lidl");
  });
});
