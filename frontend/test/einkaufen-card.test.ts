import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/einkaufen-card";
import { item, longPress, mount, snap, tap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];
const ids = (els: HTMLElement[]) => els.map((e) => e.getAttribute("data-row"));

async function push(el: any, hass: any, s: any) {
  hass.sub(s);
  await el.updateComplete;
}

const items = [
  item({ id: "a", name: "Käse", bestand: 0, soll: 1 }),
  item({ id: "b", name: "Mais", bestand: 4, soll: 4 }),
  item({ id: "c", name: "Milch", bestand: 0, soll: 2, status: "pausiert" }),
  item({ id: "d", name: "Alt", bestand: 0, status: "archiviert" }),
];

describe("nachschub-einkaufen-card", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
  });
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("lists missing and basket; paused/archived appear in neither", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items, { basket: ["b"], basket_log: { b: "L9" } }));
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a"]);
    expect(ids(qa(el, ".basket-list [data-row]"))).toEqual(["b"]);
  });

  it("check restocks without amount", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    tap(q(el, '[data-row="a"] nachschub-press'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "restock", { item_id: "a" });
  });

  it("long press asks for an amount and restocks with it", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    longPress(q(el, '[data-row="a"] nachschub-press'));
    await el.updateComplete;
    expect(hass.callService).not.toHaveBeenCalled();
    const input = q(el, ".amount input") as HTMLInputElement;
    input.value = "10";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await el.updateComplete;
    (q(el, ".amount [data-save]") as HTMLElement).click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "restock", { item_id: "a", menge: 10 });
  });

  it("tapping a basket entry undoes the matching purchase", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items, { basket: ["b"], basket_log: { b: "L9" } }));
    tap(q(el, '.basket-list [data-row="b"] nachschub-press'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "L9" });
  });

  it("finish shopping calls the action; basket then empty by snapshot", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items, { basket: ["b"], basket_log: { b: "L9" } }));
    (q(el, "[data-finish]") as HTMLElement).click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "finish_shopping", {});
    await push(el, hass, snap(items, { basket: [], basket_log: {}, shopping_finished_at: "x" }));
    expect(qa(el, ".basket-list [data-row]")).toHaveLength(0);
  });

  it("all items shows paused and archived and can reactivate them", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="all_items"]') as HTMLElement).click();
    await el.updateComplete;
    expect(ids(qa(el, ".all-items [data-row]")).sort()).toEqual(["a", "b", "c", "d"]);
    (q(el, '.all-items [data-row="c"] [data-reactivate]') as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ service: "update_item", service_data: { item_id: "c", status: "aktiv" } }),
    );
  });

  it("add item form creates an item", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="add_item"]') as HTMLElement).click();
    await el.updateComplete;
    const form: any = q(el, "nachschub-artikel-form");
    expect(form).toBeTruthy();
    const set = (sel: string, v: string) => {
      const i = form.shadowRoot.querySelector(sel) as HTMLInputElement;
      i.value = v;
      i.dispatchEvent(new Event("input", { bubbles: true }));
    };
    set("[data-field=name]", "Reis");
    set("[data-field=soll]", "2");
    await form.updateComplete;
    form.shadowRoot.querySelector("[data-save]").click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ service: "add_item", service_data: expect.objectContaining({ name: "Reis", soll: 2 }) }),
    );
  });

  it("menu offers scanning, which opens the scan flow", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="scan_item"]') as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, "nachschub-scan-flow")).toBeTruthy();
  });

  it("disconnected: banner and no restock", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    el.hass = { ...hass, connected: false };
    await el.updateComplete;
    expect(q(el, ".banner")).toBeTruthy();
    tap(q(el, '[data-row="a"] nachschub-press'));
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("failed restock shows message", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    hass.callService.mockRejectedValueOnce(new Error("boom"));
    tap(q(el, '[data-row="a"] nachschub-press'));
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(q(el, ".error").textContent).toContain("boom");
  });
});
