import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/einkaufen-card";
import "../src/vorrat-card";
import { parseWish } from "../src/format";
import { item, mount, snap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
async function push(el: any, hass: any, s: any) {
  hass.sub(s);
  await el.updateComplete;
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
});
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

const W = { id: "w1", text: "Schokolade", menge: 3, person: "u1", von: "Angelika", erstellt: "2026-12-20T07:00:00Z" };

describe("parseWish", () => {
  it.each([
    ["3x Schokolade", 3, "Schokolade"],
    ["3 × Schokolade", 3, "Schokolade"],
    ["Schokolade x3", 3, "Schokolade"],
    ["2 Gurken", 2, "Gurken"],
    ["Schokolade", 1, "Schokolade"],
    ["  7up  ", 1, "7up"],
    ["0x Bier", 1, "Bier"],
  ])("%s", (input, menge, text) => {
    expect(parseWish(input)).toEqual({ menge, text });
  });
});

describe("wishes on the shopping list", () => {
  it("search without hit offers to note a wish with the amount", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    hass.callWS.mockResolvedValue({ response: { wish: { id: "w9" } } });
    await push(el, hass, snap([item()]));
    const input = q(el, "[data-search-input]") as HTMLInputElement;
    input.value = "3x Schokolade";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-wish-add]").textContent).toContain("„Schokolade“ als Wunsch merken");
    q(el, "[data-wish-add]").click();
    await vi.advanceTimersByTimeAsync(0);
    const call = hass.callWS.mock.calls.find((c: any) => c[0].service === "add_wish")[0];
    expect(call.service_data).toEqual({ text: "Schokolade", menge: 3 });
    await el.updateComplete;
    expect(q(el, ".toast").textContent).toContain("Wunsch notiert: 3 × Schokolade");
  });

  it("typing in the search keeps the same input (focus, iOS keyboard stays open)", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", bestand: 0 })], { missing: ["a"] }));
    const input = q(el, "[data-search-input]") as HTMLInputElement;
    input.value = "S";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-search-input]")).toBe(input);
    input.value = "";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-search-input]")).toBe(input);
  });

  it("wishes are listed with amount and person and count for the progress", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", bestand: 0 })], { missing: ["a"], wishes: [W] }));
    const row = q(el, '[data-wish="w1"]');
    expect(row.textContent).toContain("Schokolade");
    expect(row.textContent).toContain("Wunsch von Angelika");
    expect(row.querySelector(".qty")!.textContent).toBe("3");
    expect(q(el, "[data-progress-card] b").textContent).toContain("0 von 2");
  });

  it("ticking a wish off with an existing item puts the wished amount in the basket and removes the wish", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "s", name: "Milka Schokolade", bestand: 0 })], { wishes: [W] }));
    q(el, '[data-wish="w1"] [data-wish-open]').click();
    await el.updateComplete;
    q(el, '[data-wish-pick="s"]').click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "s", menge: 3 });
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "remove_wish", { wish_id: "w1" });
  });

  it("without an item: just ticked off, with undo", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([], { wishes: [W] }));
    q(el, '[data-wish="w1"] [data-wish-open]').click();
    await el.updateComplete;
    q(el, "[data-wish-done]").click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "remove_wish", { wish_id: "w1" });
    expect(hass.callService).not.toHaveBeenCalledWith("nachschub", "put_in_basket", expect.anything());
  });

  it("scanning for a wish opens the buy scanner with the wish as name", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([], { wishes: [W] }));
    q(el, '[data-wish="w1"] [data-wish-open]').click();
    await el.updateComplete;
    q(el, "[data-wish-scan]").click();
    await el.updateComplete;
    const flow = q(el, "nachschub-scan-flow") as any;
    expect(flow.mode).toBe("buy");
    expect(flow.wishName).toBe("Schokolade");
  });
});

describe("wishes from the stock card", () => {
  it("search without hit: note it as a wish", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    hass.callWS.mockResolvedValue({ response: { wish: { id: "w9" } } });
    await push(el, hass, snap([item()]));
    el._query = "Schokolade";
    await el.updateComplete;
    q(el, "[data-wish-add]").click();
    await vi.advanceTimersByTimeAsync(0);
    const call = hass.callWS.mock.calls.find((c: any) => c[0].service === "add_wish")[0];
    expect(call.service_data).toEqual({ text: "Schokolade", menge: 1 });
    await el.updateComplete;
    expect(q(el, "[data-wished]").textContent).toContain("Wunsch notiert: 1 × Schokolade");
  });
});
