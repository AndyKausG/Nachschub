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
    await push(el, hass, snap(items, { basket: ["b"] }));
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a"]);
    expect(ids(qa(el, ".basket-list [data-row]"))).toEqual(["b"]);
  });

  it("a one-off item on the list says so", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "x", name: "Grillkohle", bestand: 0, soll: 2, einmal: true } as any)]));
    expect(q(el, '[data-row="x"] .sub').textContent).toContain("einmal · 2 kaufen");
  });

  it("an item put on by hand shows amount and for whom; checking leaves the amount to the server", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "y", name: "Joghurt", bestand: 3, soll: 4, vormerkung: { menge: 2, fuer: "Lena", von: "Lena" } })], { missing: ["y"] }));
    expect(q(el, '[data-row="y"] .sub').textContent).toContain("vorgemerkt · 2 kaufen");
    expect(q(el, '[data-row="y"] [data-for]').textContent).toBe("Lena");
    expect(q(el, '[data-row="y"] [data-qty]').textContent).toBe("2");
  });

  it("tapping the picture shows it big with the full name; a tap closes it", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "k", name: "Kerrygold extra XXL ungesalzen 500 g", bestand: 0, packung: "500 g", gruppe: "Butter", laeden: ["Lidl"] })]));
    q(el, '[data-row="k"] [data-zoom]').click();
    await el.updateComplete;
    const z = q(el, "[data-zoom-view]");
    expect(z.textContent).toContain("Kerrygold extra XXL ungesalzen 500 g");
    expect(z.textContent).toContain("500 g · Butter · Lidl");
    expect(hass.callService).not.toHaveBeenCalled();
    z.click();
    await el.updateComplete;
    expect(q(el, "[data-zoom-view]")).toBeNull();
  });

  it("all items: tapping a row opens the full item menu (also for paused items)", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    q(el, "[data-menu]").click();
    await el.updateComplete;
    q(el, '[data-menu-action="all_items"]').click();
    await el.updateComplete;
    q(el, '[data-edit="c"]').click();
    await el.updateComplete;
    const menu: any = q(el, "nachschub-item-menu");
    expect(menu).toBeTruthy();
    expect(menu.item.id).toBe("c");
    menu.dispatchEvent(new CustomEvent("close"));
    await el.updateComplete;
    expect(q(el, "nachschub-item-menu")).toBeNull();
  });

  it("check restocks without amount", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    tap(q(el, '[data-row="a"] nachschub-press'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
  });

  it("long press opens the amount sheet; apply restocks with the amount", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    longPress(q(el, '[data-row="a"] nachschub-press'));
    await el.updateComplete;
    expect(hass.callService).not.toHaveBeenCalled();
    const stepper: any = q(el, ".amount nachschub-stepper");
    for (let k = 0; k < 9; k++) {
      stepper.shadowRoot.querySelector("[data-plus]").click();
      await el.updateComplete;
      await stepper.updateComplete;
    }
    (q(el, ".amount [data-save]") as HTMLElement).click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a", menge: 10 });
  });

  it("progress card counts basket against all open items", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const list = [
      item({ id: "a", name: "Milch", bestand: 0, soll: 2, gruppe: "Kühl" }),
      item({ id: "b", name: "Eier", bestand: 0, soll: 6, gruppe: "Kühl" }),
      item({ id: "c", name: "Mais", bestand: 0, soll: 3, gruppe: "Vorrat" }),
      item({ id: "d", name: "Salz", bestand: 0, soll: 1 }),
    ];
    await push(el, hass, snap(list, { basket: ["d"] }));
    expect(q(el, "[data-progress-card] b").textContent).toBe("1 von 4 im Korb");
    expect(qa(el, ".grp span:first-child").map((e) => e.textContent)).toEqual(["Kühl", "Vorrat"]);
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a", "b", "c"]);
  });

  it("no group headings when no item has a group; no progress card when empty", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Milch", bestand: 0, soll: 2 })]));
    expect(qa(el, ".grp").length).toBe(0);
    await push(el, hass, snap([item({ id: "a", name: "Milch", bestand: 2, soll: 2 })]));
    expect(qa(el, "[data-progress-card]").length).toBe(0);
  });

  it("empty state: all stocked, expiring item and last shopping", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    await push(el, hass, snap(
      [item({ id: "a", name: "Milch", bestand: 2, soll: 2, mhd: iso }), item({ id: "b", name: "Mais", bestand: 3, soll: 3 })],
      { shopping_finished_at: "2026-12-19T10:00:00" },
    ));
    expect(q(el, "[data-empty] h2").textContent).toBe("Alles da");
    expect(q(el, "[data-soon]").textContent).toContain("Milch läuft bald ab");
    expect(q(el, "[data-last]").textContent).toContain("Letzter Einkauf:");
    expect(qa(el, ".prog").length).toBe(0);
  });

  it("empty state is not shown while something is in the basket", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Milch", bestand: 0, soll: 2 })], { basket: ["a"] }));
    expect(qa(el, "[data-empty]").length).toBe(0);
  });

  describe("search and quick pick", () => {
    const list = [
      item({ id: "a", name: "Rumpsteak", bestand: 2, soll: 2, gruppe: "Fleisch", gekauft: "2026-12-18T10:00:00" }),
      item({ id: "b", name: "Hack", bestand: 1, soll: 2, gekauft: "2026-12-19T10:00:00" }),
      item({ id: "c", name: "Milch", bestand: 2, soll: 2, ean: "4012345678901", gekauft: "2026-12-19T11:00:00" }),
      item({ id: "d", name: "Salz", bestand: 1, soll: 1 }),
    ];
    const type = async (el: any, v: string) => {
      const input = q(el, "[data-search-input]") as HTMLInputElement;
      input.value = v;
      input.dispatchEvent(new Event("input"));
      await el.updateComplete;
    };

    it("quick pick: recently bought items without barcode, newest first, tap = basket + undo", async () => {
      const { el, hass } = await mount("nachschub-einkaufen-card");
      await push(el, hass, snap(list));
      expect(qa(el, "[data-recent]").map((e) => e.getAttribute("data-recent"))).toEqual(["b", "a"]);
      q(el, '[data-recent="a"]').click();
      await vi.advanceTimersByTimeAsync(0);
      await el.updateComplete;
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
      expect(q(el, "[data-toast]").textContent).toContain("Rumpsteak im Korb");
      expect(q(el, "[data-toast-undo]")).toBeTruthy();
    });

    it("search finds all active items by name or group and buys without missing", async () => {
      const { el, hass } = await mount("nachschub-einkaufen-card");
      await push(el, hass, snap(list));
      await type(el, "fleis");
      expect(qa(el, "[data-hit]").map((e) => e.getAttribute("data-hit"))).toEqual(["a"]);
      q(el, "[data-hit-add]").click();
      await vi.advanceTimersByTimeAsync(0);
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
    });

    it("no hit offers to create the item from the search text", async () => {
      const { el, hass } = await mount("nachschub-einkaufen-card");
      await push(el, hass, snap(list));
      await type(el, "Entrecôte");
      expect(qa(el, "[data-hit]").length).toBe(0);
      expect(q(el, "[data-create]").textContent).toContain("Entrecôte");
      q(el, "[data-create]").click();
      await el.updateComplete;
      const form: any = q(el, "nachschub-artikel-form");
      expect(form.prefill.name).toBe("Entrecôte");
    });
  });

  it("basket row: stepper changes the amount instantly (pieces)", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Rumpsteak", bestand: 0, soll: 1, korb: 1 })], { basket: ["a"] }));
    const st: any = q(el, '[data-row="a"] [data-basket-step]');
    expect(st.value).toBe(1);
    st.dispatchEvent(new CustomEvent("change", { detail: 3 }));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a", menge: 3 });
  });

  it("basket row: minus at 1 takes the item out of the basket", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Rumpsteak", bestand: 0, soll: 1, korb: 1 })], { basket: ["a"] }));
    const st: any = q(el, '[data-row="a"] [data-basket-step]');
    st.dispatchEvent(new CustomEvent("change", { detail: 0 }));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "take_from_basket", { item_id: "a" });
  });

  it("all items view has a search over name and group", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([
      item({ id: "a", name: "Rumpsteak", gruppe: "Fleisch" }),
      item({ id: "b", name: "Mais", gruppe: "Konserven" }),
    ]));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="all_items"]') as HTMLElement).click();
    await el.updateComplete;
    expect(qa(el, ".all-items [data-row]").length).toBe(2);
    const input = q(el, "[data-all-search]") as HTMLInputElement;
    input.value = "fleis";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(ids(qa(el, ".all-items [data-row]"))).toEqual(["a"]);
  });

  it("basket row of a multi-pack counts packs, saves pieces", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "m", name: "Mais", bestand: 0, soll: 6, gebinde: 3, korb: 3 })], { basket: ["m"] }));
    const st: any = q(el, '[data-row="m"] [data-basket-step]');
    expect(st.value).toBe(1);
    st.dispatchEvent(new CustomEvent("change", { detail: 2 }));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "m", menge: 6 });
  });

  it("tapping the amount pill opens the amount sheet", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Käse", bestand: 0, soll: 2 })]));
    q(el, '[data-row="a"] [data-qty]').click();
    await el.updateComplete;
    expect(q(el, ".amount nachschub-stepper")).toBeTruthy();
  });

  it("menu has a scan diagnosis entry that opens and closes the diagnosis", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="diag"]') as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, "nachschub-scan-diag")).toBeTruthy();
  });

  it("multi-pack: the check buys exactly one pack", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "m", name: "Mais", bestand: 1, soll: 6, schwelle: 1, gebinde: 3 })]));
    tap(q(el, '[data-row="m"] nachschub-press'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "m" });
  });

  it("multi-pack: one pack by default, more via the amount sheet", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const pack = [item({ id: "m", name: "Gemüsemais", bestand: 1, soll: 6, schwelle: 1, gebinde: 3 })];
    await push(el, hass, snap(pack));
    expect(q(el, '[data-row="m"] .qty').textContent).toBe("1");
    expect(q(el, '[data-row="m"] .sub').textContent).toContain("1 Packung(en) à 3");
    longPress(q(el, '[data-row="m"] nachschub-press'));
    await el.updateComplete;
    const stepper: any = q(el, ".amount nachschub-stepper");
    expect(stepper.value).toBe(1);
    stepper.shadowRoot.querySelector("[data-plus]").click();
    await el.updateComplete;
    (q(el, ".amount [data-save]") as HTMLElement).click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "m", menge: 6 });
  });

  it("tapping a basket entry takes it out of the basket", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items, { basket: ["b"] }));
    tap(q(el, '.basket-list [data-row="b"] nachschub-press'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "take_from_basket", { item_id: "b" });
  });

  it("finish shopping calls the action; basket then empty by snapshot", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(items, { basket: ["b"] }));
    hass.callWS.mockResolvedValueOnce({ response: { log_id: "f1" } });
    (q(el, "[data-finish]") as HTMLElement).click();
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ service: "finish_shopping", return_response: true }),
    );
    await push(el, hass, snap(items, { basket: [], shopping_finished_at: "x" }));
    expect(qa(el, ".basket-list [data-row]")).toHaveLength(0);
    // one undo takes the whole purchase back
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    (q(el, "[data-toast-undo]") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "f1" });
  });

  it("taking an item out of the basket can be undone with amount and date", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const inBasket = items.map((i) => (i.id === "b" ? { ...i, korb: 4, korb_mhd: "2027-01-02" } : i));
    await push(el, hass, snap(inBasket, { basket: ["b"] }));
    const press = q(el, '.basket-list [data-row="b"] nachschub-press') as HTMLElement;
    press.dispatchEvent(new CustomEvent("press-tap"));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "take_from_basket", { item_id: "b" });
    await el.updateComplete;
    (q(el, "[data-toast-undo]") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenLastCalledWith("nachschub", "put_in_basket", {
      item_id: "b", menge: 4, mhd: "2027-01-02",
    });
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

  it("add item form creates an item with shops", async () => {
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
    set("[data-new-shop]", "Hofladen");
    await form.updateComplete;
    form.shadowRoot.querySelector("[data-add-shop]").click();
    await form.updateComplete;
    const soll: any = form.shadowRoot.querySelector("[data-soll]");
    soll.shadowRoot.querySelector("[data-plus]").click();
    await form.updateComplete;
    form.shadowRoot.querySelector("[data-save]").click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({
        service: "add_item",
        service_data: expect.objectContaining({ name: "Reis", soll: 2, laeden: ["Hofladen"] }),
      }),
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

  it("store filter hides items of other shops and offers to show all", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const its = [
      item({ id: "a", name: "Käse", bestand: 0, laeden: ["Lidl"] }),
      item({ id: "b", name: "Wurst", bestand: 0, laeden: ["Metzger"] }),
      item({ id: "c", name: "Salz", bestand: 0, laeden: [] }),
    ];
    await push(el, hass, snap(its));
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a", "b", "c"]);
    (q(el, '[data-store="Lidl"]') as HTMLElement).click();
    await el.updateComplete;
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a", "c"]);
    expect(q(el, ".hidden-note").textContent).toContain("1 Artikel gibt es nur bei Metzger");
    (q(el, "[data-show-all]") as HTMLElement).click();
    await el.updateComplete;
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual(["a", "b", "c"]);
    expect(q(el, ".hidden-note")).toBeNull();
  });

  it("store chips show how many items are missing there, only if any", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([
      item({ id: "a", name: "Käse", bestand: 0, laeden: ["Lidl"] }),
      item({ id: "b", name: "Wurst", bestand: 0, laeden: ["Metzger"] }),
      item({ id: "c", name: "Salz", bestand: 0, laeden: ["Lidl", "Metzger"] }),
      item({ id: "d", name: "Milch", bestand: 4, soll: 4, laeden: ["dm"] }),
    ]));
    const label = (s: string) => q(el, `[data-store="${s}"]`).textContent!.trim();
    expect(label("")).toBe("Alle · 3");
    expect(label("Lidl")).toBe("Lidl · 2");
    expect(label("Metzger")).toBe("Metzger · 2");
    expect(label("dm")).toBe("dm");
  });

  describe("scan while shopping", () => {
    async function scanned(its: any[], opts: any, id: string) {
      const { el, hass } = await mount("nachschub-einkaufen-card");
      await push(el, hass, snap(its, opts));
      (q(el, "[data-scan-buy]") as HTMLElement).click();
      await el.updateComplete;
      const flow = q(el, "nachschub-scan-flow") as any;
      expect(flow.mode).toBe("buy");
      flow.dispatchEvent(new CustomEvent("item-scanned", { detail: id, bubbles: true, composed: true }));
      await el.updateComplete;
      return { el, hass };
    }

    it("scanned GS1 label with best-before date sets it without asking", async () => {
      const { el, hass } = await mount("nachschub-einkaufen-card");
      await push(el, hass, snap([item({ id: "a", name: "Rumpsteak", bestand: 0, verderblich: true, haltbarkeit_tage: 2 })]));
      (q(el, "[data-scan-buy]") as HTMLElement).click();
      await el.updateComplete;
      const flow = q(el, "nachschub-scan-flow") as any;
      flow.dispatchEvent(new CustomEvent("scan-info", { detail: { gtin: "4306528140072", mhd: "2026-12-29" }, bubbles: true, composed: true }));
      flow.dispatchEvent(new CustomEvent("item-scanned", { detail: "a", bubbles: true, composed: true }));
      await vi.advanceTimersByTimeAsync(50);
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a", mhd: "2026-12-29" });
      await el.updateComplete;
      expect(q(el, "nachschub-sheet")).toBeNull();
      expect(q(el, "[data-toast]").textContent).toContain("MHD");
    });

    it("an item already in someone else's basket is not bought twice without asking", async () => {
      const { el, hass } = await scanned(
        [item({ id: "a", name: "Käse", bestand: 0, korb_andere: [{ name: "Angelika", menge: 2 }] })],
        { missing: ["a"], basket_andere: ["a"] },
        "a",
      );
      expect(hass.callService).not.toHaveBeenCalled();
      expect(q(el, "[data-toast]").textContent).toContain("Käse liegt schon im Korb bei Angelika: 2");
      (q(el, "[data-toast-buy]") as HTMLElement).click();
      await vi.advanceTimersByTimeAsync(10);
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
    });

    it("missing item is ticked off", async () => {
      const { el, hass } = await scanned([item({ id: "a", name: "Käse", bestand: 0 })], {}, "a");
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
      await vi.waitFor(() => expect(q(el, "[data-toast]").textContent).toContain("Käse im Korb"));
      expect(q(el, "[data-toast]").textContent).toContain("Zuhause");
    });

    it("item already in the basket only reports", async () => {
      const { el, hass } = await scanned([item({ id: "a", name: "Käse", bestand: 3, soll: 3 })], { basket: ["a"] }, "a");
      expect(hass.callService).not.toHaveBeenCalled();
      expect(q(el, "[data-toast]").textContent).toContain("liegt schon im Korb");
    });

    it("item not on the list offers to buy anyway", async () => {
      const { el, hass } = await scanned([item({ id: "a", name: "Käse", bestand: 3, soll: 3 })], {}, "a");
      expect(hass.callService).not.toHaveBeenCalled();
      expect(q(el, "[data-toast]").textContent).toContain("steht nicht auf der Liste");
      (q(el, "[data-toast-buy]") as HTMLElement).click();
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "a" });
    });
  });

  it("basket entry shows home stock and what is on the way", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "b", name: "Milch", bestand: 1, soll: 4, korb: 3 })], { basket: ["b"], missing: ["b"] }));
    expect(ids(qa(el, ".missing-list [data-row]"))).toEqual([]);
    expect(q(el, '.basket-list [data-row="b"] .sub').textContent).toContain("Zuhause 1 / 4 · +3 im Korb");
  });

  it("an item with a shelf life also asks for the date, even without the perishable flag", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([item({ id: "a", name: "Mais", bestand: 0, verderblich: false, haltbarkeit_tage: 365 })]));
    tap(q(el, '[data-row="a"] nachschub-press'));
    await vi.waitFor(() => expect(q(el, ".amount [data-skip]")).toBeTruthy());
  });

  it("perishable item: after the check a best-before sheet suggests a date; accept stores it", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    const salami = item({ id: "s", name: "Salami", bestand: 0, verderblich: true, haltbarkeit_tage: 5 });
    await push(el, hass, snap([salami]));
    tap(q(el, '[data-row="s"] nachschub-press'));
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "s" });
    const sheet = q(el, ".amount [data-days='5']");
    expect(sheet.className).toContain("on");
    (q(el, ".amount [data-days='7']") as HTMLElement).click();
    await el.updateComplete;
    (q(el, ".amount [data-save]") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    const expected = new Date(); expected.setDate(expected.getDate() + 7);
    const iso = `${expected.getFullYear()}-${String(expected.getMonth() + 1).padStart(2, "0")}-${String(expected.getDate()).padStart(2, "0")}`;
    // the date goes with the pieces into the own basket
    expect(hass.callService).toHaveBeenLastCalledWith("nachschub", "put_in_basket", { item_id: "s", mhd: iso });
  });

  it("perishable: skip leaves the date alone; non-perishable shows no sheet", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([
      item({ id: "s", name: "Salami", bestand: 0, verderblich: true }),
      item({ id: "k", name: "Salz", bestand: 0 }),
    ]));
    tap(q(el, '[data-row="k"] nachschub-press'));
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(q(el, ".amount")).toBeNull();
    tap(q(el, '[data-row="s"] nachschub-press'));
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    (q(el, ".amount [data-skip]") as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, ".amount")).toBeNull();
    expect(hass.callWS).not.toHaveBeenCalled();
  });

  it("count mode: progress, stepper corrects, check keeps, 'all remaining' checks the rest", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([
      item({ id: "a", name: "A", bestand: 4, soll: 6 }),
      item({ id: "b", name: "B", bestand: 1, soll: 2 }),
      item({ id: "c", name: "C", bestand: 2, soll: 3 }),
    ]));
    (q(el, "[data-menu]") as HTMLElement).click();
    await el.updateComplete;
    (q(el, '[data-menu-action="count_mode"]') as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, "[data-progress]").textContent).toContain("0 / 3 geprüft");
    (q(el, '[data-row="a"] [data-ok]') as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "check_stock", { item_id: "a" });
    expect(q(el, "[data-progress]").textContent).toContain("1 / 3 geprüft");
    const stepper: any = q(el, '[data-row="b"] nachschub-stepper');
    stepper.shadowRoot.querySelector("[data-plus]").click();
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "set_stock", { item_id: "b", menge: 2 });
    (q(el, "[data-all-ok]") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    const checks = hass.callService.mock.calls.filter((c: any) => c[1] === "check_stock").map((c: any) => c[2].item_id);
    expect(checks).toEqual(["a", "c"]);
    expect(q(el, "[data-progress]").textContent).toContain("3 / 3 geprüft");
    (q(el, "[data-finish-count]") as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, "[data-empty]")).toBeTruthy();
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
  it("items in someone else's basket are not missing here and are shown with the name", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(
      [
        item({ id: "a", name: "Käse", bestand: 0, korb_andere: [{ name: "Angelika", menge: 2 }] }),
        item({ id: "b", name: "Milch", bestand: 0 }),
      ],
      { missing: ["a", "b"], basket_andere: ["a"] },
    ));
    expect(q(el, '.missing-list [data-row="a"]')).toBeNull();
    expect(q(el, '.missing-list [data-row="b"]')).toBeTruthy();
    expect(q(el, '[data-other="a"] .pill.who').textContent).toContain("Angelika: 2");
    expect(q(el, "[data-progress-card] b").textContent).toContain("0");
    // own basket still empty: no "Mein Korb (0)"
    expect(el.shadowRoot!.textContent).not.toContain("Mein Korb");
    await push(el, hass, snap(
      [
        item({ id: "a", name: "Käse", bestand: 0, korb_andere: [{ name: "Angelika", menge: 2 }] }),
        item({ id: "b", name: "Milch", bestand: 0, korb: 1 }),
      ],
      { missing: ["a", "b"], basket: ["b"], basket_andere: ["a"] },
    ));
    expect(el.shadowRoot!.textContent).toContain("Mein Korb (1)");
  });

  it("live: a short note when someone else puts something into their basket (not on load, can be switched off)", async () => {
    const base = [item({ id: "a", name: "Käse", bestand: 0 }), item({ id: "b", name: "Milch", bestand: 0 }), item({ id: "c", name: "Brot", bestand: 0 })];
    const withOthers = (ids: string[]) => base.map((i) => (ids.includes(i.id) ? { ...i, korb_andere: [{ name: "Angelika", menge: 1 }] } : i));
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap(withOthers(["a"]), { basket_andere: ["a"] }));
    expect(q(el, "[data-toast]")).toBeNull(); // already there on load: no news
    await push(el, hass, snap(withOthers(["a", "b"]), { basket_andere: ["a", "b"] }));
    expect(q(el, "[data-toast]").textContent).toContain("Angelika hat Milch in den Korb gelegt");
    await push(el, hass, snap(withOthers(["a", "b", "c"]), { basket_andere: ["a", "b", "c"] }));
    expect(q(el, "[data-toast]").textContent).toContain("Angelika hat Brot in den Korb gelegt");
    document.body.innerHTML = "";
    const off = await mount("nachschub-einkaufen-card", { andere_melden: false });
    await push(off.el, off.hass, snap(base));
    await push(off.el, off.hass, snap(withOthers(["a"]), { basket_andere: ["a"] }));
    expect(q(off.el, "[data-toast]")).toBeNull();
  });

  it("a person from the card config travels with basket actions and the subscription", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card", { person: "Andy" });
    expect(hass.connection.subscribeMessage).toHaveBeenCalledWith(expect.any(Function), { type: "nachschub/subscribe", person: "Andy" });
    await push(el, hass, snap([item({ id: "s", name: "Salz", bestand: 0 })]));
    tap(q(el, '[data-row="s"] nachschub-press'));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "put_in_basket", { item_id: "s", person: "Andy" });
  });
  it("scan onto the list: stock goes down to the threshold, with undo; already missing is only reported", async () => {
    const { el, hass } = await mount("nachschub-einkaufen-card");
    await push(el, hass, snap([
      item({ id: "z", name: "Zahnpasta", bestand: 2, schwelle: 0 }),
      item({ id: "m", name: "Milch", bestand: 0 }),
    ], { missing: ["m"] }));
    q(el, "[data-menu]").click();
    await el.updateComplete;
    q(el, '[data-menu-action="scan_list"]').click();
    await el.updateComplete;
    const flow = q(el, "nachschub-scan-flow") as any;
    expect(flow.mode).toBe("list");
    flow.dispatchEvent(new CustomEvent("item-scanned", { detail: "z", bubbles: true, composed: true }));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "set_stock", expect.objectContaining({ item_id: "z", menge: 0 }));
    await el.updateComplete;
    expect(q(el, ".toast").textContent).toContain("Zahnpasta steht auf der Liste");
    (q(el, "[data-toast-undo]") ?? q(el, ".toast button")).click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).toHaveBeenLastCalledWith("nachschub", "set_stock", expect.objectContaining({ item_id: "z", menge: 2 }));
    hass.callService.mockClear();
    flow.dispatchEvent(new CustomEvent("item-scanned", { detail: "m", bubbles: true, composed: true }));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).not.toHaveBeenCalled();
  });
});
