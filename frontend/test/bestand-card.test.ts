import { afterEach, describe, expect, it } from "vitest";
import "../src/bestand-card";
import { item, mount, snap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];
const iso = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
afterEach(() => (document.body.innerHTML = ""));

const items = [
  item({ id: "a", name: "Rumpsteak", gruppe: "Fleisch", bestand: 2, mhd: iso(1) }),
  item({ id: "b", name: "Mais", gruppe: "Konserven", bestand: 3 }),
  item({ id: "c", name: "Reis", gruppe: null as any, bestand: 1 }),
  item({ id: "d", name: "Leer", gruppe: "Konserven", bestand: 0 }),
  item({ id: "e", name: "Pausiert", bestand: 4, status: "pausiert" }),
];
const rows = (el: any) => qa(el, "[data-row]").map((r) => r.getAttribute("data-row"));

describe("nachschub-bestand-card", () => {
  it("lists what is in stock, grouped (no-group last); empty and paused hidden", async () => {
    const { el, hass } = await mount("nachschub-bestand-card");
    hass.sub(snap(items));
    await el.updateComplete;
    expect(qa(el, "[data-grp]").map((g) => g.getAttribute("data-grp"))).toEqual(["Fleisch", "Konserven", ""]);
    expect(rows(el)).toEqual(["a", "b", "c"]);
    expect(q(el, '[data-row="a"]').textContent).toContain("morgen");
  });

  it("is read-only: no buttons on rows, taps do nothing", async () => {
    const { el, hass } = await mount("nachschub-bestand-card");
    hass.sub(snap(items));
    await el.updateComplete;
    expect(q(el, "[data-row] button")).toBeNull();
    q(el, '[data-row="a"]').click();
    expect(hass.callService).not.toHaveBeenCalled();
    expect(hass.callWS).not.toHaveBeenCalledWith(expect.objectContaining({ type: "call_service" }));
  });

  it("search, group chip, with-empty and MHD-first", async () => {
    const { el, hass } = await mount("nachschub-bestand-card");
    hass.sub(snap(items));
    await el.updateComplete;
    const input = q(el, "[data-q]") as HTMLInputElement;
    input.value = "rei";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(rows(el)).toEqual(["c"]);
    input.value = "";
    input.dispatchEvent(new Event("input"));
    q(el, '[data-group="Konserven"]').click();
    await el.updateComplete;
    expect(rows(el)).toEqual(["b"]);
    q(el, "[data-with-empty]").click();
    await el.updateComplete;
    expect(rows(el)).toEqual(["d", "b"]); // alphabetical: Leer, Mais
    q(el, '[data-group=""]').click();
    q(el, "[data-mhd-first]").click();
    await el.updateComplete;
    expect(rows(el)[0]).toBe("a");
  });

  it("search ignores the selected group", async () => {
    const { el, hass } = await mount("nachschub-bestand-card");
    hass.sub(snap(items));
    await el.updateComplete;
    q(el, '[data-group="Konserven"]').click();
    const input = q(el, "[data-q]") as HTMLInputElement;
    input.value = "rump";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(rows(el)).toEqual(["a"]);
  });
});
