import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/components/scan-flow";
import { item } from "./helpers";

vi.mock("../src/scan", () => ({ scanBarcode: vi.fn() }));
import { scanBarcode } from "../src/scan";

function mkApi(lookup: any) {
  return {
    hass: {},
    lookupBarcode: vi.fn().mockResolvedValue(lookup),
    addItem: vi.fn().mockResolvedValue(item({ id: "new" })),
    updateItem: vi.fn().mockResolvedValue({}),
  };
}

async function start(api: any, items = [item()], extra: any = {}) {
  const el: any = document.createElement("nachschub-scan-flow");
  el.api = api;
  el.items = items;
  el.lang = "de";
  Object.assign(el, extra);
  document.body.appendChild(el);
  await vi.waitFor(() => expect(scanBarcode).toHaveBeenCalled());
  await new Promise((r) => setTimeout(r, 0));
  await el.updateComplete;
  return el;
}
const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const form = (el: any) => q(el, "nachschub-artikel-form") as any;

afterEach(() => {
  document.body.innerHTML = "";
  vi.mocked(scanBarcode).mockReset();
});

describe("nachschub-scan-flow", () => {
  it("hit: opens the form prefilled with name (incl. brand) and ean; save calls add_item with ean", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: null, product: { name: "Hafermilch", marke: "Alpro", menge: "1 l" }, lookup_failed: false });
    const el = await start(api);
    expect(api.lookupBarcode).toHaveBeenCalledWith("4012345678901");
    const f = form(el);
    await f.updateComplete;
    expect((f.shadowRoot.querySelector("[data-field=name]") as HTMLInputElement).value).toBe("Alpro Hafermilch");
    f.shadowRoot.querySelector("[data-save]").click();
    await vi.waitFor(() =>
      expect(api.addItem).toHaveBeenCalledWith(
        expect.objectContaining({ name: "Alpro Hafermilch", ean: "4012345678901" }),
      ),
    );
  });

  it("brand already in the name is not duplicated", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: null, product: { name: "Alpro Hafermilch", marke: "Alpro", menge: null }, lookup_failed: false });
    const f = form(await start(api));
    await f.updateComplete;
    expect((f.shadowRoot.querySelector("[data-field=name]") as HTMLInputElement).value).toBe("Alpro Hafermilch");
  });

  it("scanning onto the list: a new item is preset to 'buy once', elsewhere to restock", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const lookup = { known_item_id: null, product: { name: "Grillkohle", marke: null, menge: null }, lookup_failed: false };
    expect(form(await start(mkApi(lookup), [], { mode: "list" })).defaultKind).toBe("once");
    document.body.innerHTML = "";
    expect(form(await start(mkApi(lookup), [])).defaultKind).toBeUndefined();
  });

  it("offline or unknown product: empty form with ean and a hint; creation still possible", async () => {
    for (const lookup of [
      { known_item_id: null, product: null, lookup_failed: true },
      { known_item_id: null, product: null, lookup_failed: false },
    ]) {
      vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
      const api = mkApi(lookup);
      const el = await start(api);
      const f = form(el);
      await f.updateComplete;
      expect(f.prefill.ean).toBe("4012345678901");
      expect(f.hint).toBeTruthy();
      expect(f.shadowRoot.querySelector("[data-save]").hasAttribute("disabled")).toBe(true); // name empty
      document.body.innerHTML = "";
      vi.mocked(scanBarcode).mockReset();
    }
  });

  it("known ean: no duplicate form, offers reactivation for paused items", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: "i1", product: null, lookup_failed: false });
    const el = await start(api, [item({ status: "pausiert" })]);
    expect(form(el)).toBeNull();
    expect(q(el, ".known").textContent).toContain("Salami");
    (q(el, "[data-reactivate]") as HTMLElement).click();
    await vi.waitFor(() => expect(api.updateItem).toHaveBeenCalledWith("i1", { status: "aktiv" }));
    expect(api.addItem).not.toHaveBeenCalled();
  });

  it("stock card (openable): a known active item opens its menu right away", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: "i1", product: null, lookup_failed: false });
    const opened = vi.fn();
    const el: any = document.createElement("nachschub-scan-flow");
    el.addEventListener("open-item", (e: any) => opened(e.detail));
    el.api = api; el.items = [item()]; el.lang = "de"; el.openable = true;
    document.body.appendChild(el);
    await vi.waitFor(() => expect(opened).toHaveBeenCalledWith("i1"));
  });

  it("stock card (openable): an archived item still shows the reactivate step", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: "i1", product: null, lookup_failed: false });
    const el = await start(api, [item({ status: "archiviert" })], { openable: true });
    expect(q(el, "[data-reactivate]")).toBeTruthy();
  });

  it("unavailable scanner: manual EAN entry; invalid check digit is refused", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "unavailable" });
    const api = mkApi({ known_item_id: null, product: { name: "X", marke: null, menge: null }, lookup_failed: false });
    const el = await start(api);
    const input = q(el, ".manual input") as HTMLInputElement;
    input.value = "4012345678900";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-ok]").hasAttribute("disabled")).toBe(true);
    input.value = "4012345678901";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    (q(el, "[data-ok]") as HTMLElement).click();
    await vi.waitFor(() => expect(api.lookupBarcode).toHaveBeenCalledWith("4012345678901"));
  });

  it("cancelled scan closes the flow", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "cancelled" });
    const closed = vi.fn();
    const el: any = document.createElement("nachschub-scan-flow");
    el.api = mkApi(null);
    el.items = [];
    el.lang = "de";
    el.addEventListener("close", closed);
    document.body.appendChild(el);
    await vi.waitFor(() => expect(closed).toHaveBeenCalled());
  });

  it("buy mode: a known item is reported and the flow closes, no extra step", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: "i1", product: null, lookup_failed: false });
    const seen: string[] = [];
    let closed = false;
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, { api, items: [item()], lang: "de", mode: "buy" });
    el.addEventListener("item-scanned", (e: any) => seen.push(e.detail));
    el.addEventListener("close", () => (closed = true));
    document.body.appendChild(el);
    await vi.waitFor(() => expect(seen).toEqual(["i1"]));
    expect(closed).toBe(true);
  });

  it("unknown barcode can be assigned to an existing item (buy mode reports it)", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api: any = { ...mkApi({ known_item_id: null, product: null, lookup_failed: false }), addEan: vi.fn().mockResolvedValue({}) };
    const seen: string[] = [];
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, { api, items: [item({ id: "i1", name: "Sahne" }), item({ id: "i2", name: "Milch" })], lang: "de", mode: "buy" });
    el.addEventListener("item-scanned", (e: any) => seen.push(e.detail));
    document.body.appendChild(el);
    await vi.waitFor(() => expect(q(el, "[data-assign]")).toBeTruthy());
    q(el, "[data-assign]").click();
    await el.updateComplete;
    const f = q(el, "[data-assign-filter]") as HTMLInputElement;
    f.value = "sah";
    f.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(el.shadowRoot.querySelectorAll("[data-assign-to]")).toHaveLength(1);
    q(el, '[data-assign-to="i1"]').click();
    await vi.waitFor(() => expect(api.addEan).toHaveBeenCalledWith("i1", "4012345678901"));
    expect(seen).toEqual(["i1"]);
  });

  it("buy mode, unknown barcode: asks 'is this your item?' with the matching list item; one tap assigns and reports", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api: any = {
      ...mkApi({ known_item_id: null, product: { name: "Nürnberger Rostbratwürstchen", marke: "Schlütter", kategorie: "Bratwürste", gruppe: "Fleisch & Wurst" }, lookup_failed: false }),
      addEan: vi.fn().mockResolvedValue({}),
    };
    const seen: string[] = [];
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, {
      api, lang: "de", mode: "buy",
      items: [item({ id: "n", name: "Nürnberger", bestand: 0, gruppe: "Fleisch & Wurst" }), item({ id: "m", name: "Milch", bestand: 0 })],
    });
    el.addEventListener("item-scanned", (e: any) => seen.push(e.detail));
    document.body.appendChild(el);
    await vi.waitFor(() => expect(q(el, "[data-match]")).toBeTruthy());
    const hits = [...el.shadowRoot.querySelectorAll("[data-match-to]")] as HTMLElement[];
    expect(hits.map((h) => h.getAttribute("data-match-to"))).toEqual(["n"]);
    expect(hits[0].textContent).toContain("auf der Liste");
    hits[0].click();
    await vi.waitFor(() => expect(api.addEan).toHaveBeenCalledWith("n", "4012345678901"));
    expect(seen).toEqual(["n"]);
  });

  it("unknown code without data: no list to wade through – straight to the quick form", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api: any = { ...mkApi({ known_item_id: null, product: null, lookup_failed: false }), addEan: vi.fn().mockResolvedValue({}) };
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, { api, lang: "de", mode: "buy", shop: "Kaufland", items: [item({ id: "z", name: "Zucker", bestand: 0 })] });
    document.body.appendChild(el);
    await vi.waitFor(() => expect(form(el)).toBeTruthy());
    expect(q(el, "[data-match]")).toBeNull();
    const f = form(el);
    expect(f.quick).toBe(true);
    expect(f.shop).toBe("Kaufland");
  });

  it("match step: 'Anderer Artikel' and back return to the question; 'Neu anlegen' opens the form", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api: any = { ...mkApi({ known_item_id: null, product: { name: "Zucker fein" }, lookup_failed: false }), addEan: vi.fn().mockResolvedValue({}) };
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, { api, lang: "de", mode: "buy", items: [item({ id: "z", name: "Zucker", bestand: 0 }), item({ id: "v", name: "Voll" })] });
    document.body.appendChild(el);
    await vi.waitFor(() => expect(q(el, "[data-match]")).toBeTruthy());
    expect([...el.shadowRoot.querySelectorAll("[data-match-to]")].map((b: any) => b.getAttribute("data-match-to"))).toEqual(["z"]);
    q(el, "[data-match-other]").click();
    await el.updateComplete;
    expect(q(el, "[data-assign-filter]")).toBeTruthy();
    q(el, "[data-back]").click();
    await el.updateComplete;
    expect(q(el, "[data-match]")).toBeTruthy();
    q(el, "[data-match-new]").click();
    await el.updateComplete;
    expect(form(el)).toBeTruthy();
  });

  it("add mode and wishes skip the question", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const product = { known_item_id: null, product: { name: "Nürnberger" }, lookup_failed: false };
    const items = [item({ id: "n", name: "Nürnberger", bestand: 0 })];
    const a = await start(mkApi(product), items);
    expect(q(a, "[data-match]")).toBeNull();
    expect(form(a)).toBeTruthy();
    document.body.innerHTML = "";
    const b = await start(mkApi(product), items, { mode: "buy", wishName: "Wurst" });
    expect(q(b, "[data-match]")).toBeNull();
  });

  it("buy mode: a known product resembling nothing of ours goes straight to the form (no unrelated list)", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4001686301265" });
    const api = mkApi({ known_item_id: null, product: { name: "Goldbären", marke: "Haribo", menge: null }, lookup_failed: false });
    const items = [item({ id: "s", name: "Barilla Spaghetti N°5", bestand: 0 }), item({ id: "m", name: "Maultaschen", bestand: 0 })];
    const el = await start(api, items, { mode: "buy" });
    await vi.waitFor(() => expect(form(el)).toBeTruthy());
    expect(q(el, "[data-match]")).toBeNull();
  });

  it("buy mode: a newly created item starts at stock 0 and is reported as created", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: null, product: { name: "Hafermilch", marke: null, menge: null }, lookup_failed: false });
    const created: any[] = [];
    const el: any = document.createElement("nachschub-scan-flow");
    Object.assign(el, { api, items: [item()], lang: "de", mode: "buy" });
    el.addEventListener("item-created", (e: any) => created.push(e.detail));
    document.body.appendChild(el);
    await vi.waitFor(() => expect(form(el)).toBeTruthy());
    const f = form(el);
    await f.updateComplete;
    f.shadowRoot.querySelector("[data-save]").click();
    await vi.waitFor(() => expect(created.length).toBe(1));
    expect(api.addItem).toHaveBeenCalledWith(expect.objectContaining({ bestand: 0 }));
  });

  it("add mode: a newly created item keeps the default stock and no created event", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "4012345678901" });
    const api = mkApi({ known_item_id: null, product: { name: "Hafermilch", marke: null, menge: null }, lookup_failed: false });
    const el = await start(api);
    const f = form(el);
    await f.updateComplete;
    f.shadowRoot.querySelector("[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0].bestand).toBeUndefined();
  });

  it("weighed-goods code: no product data, form with the weighed-goods hint", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "2244448007407" });
    const api = mkApi({ known_item_id: null, product: null, lookup_failed: false, variable: true, ean: "2244448" });
    const el = await start(api);
    const f = form(el);
    await f.updateComplete;
    expect(f.hint).toContain("Gewichtsware");
  });
  it("own label: shopping puts the item straight in the basket, no lookup", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "NSB:i1" });
    const api = mkApi(null);
    const seen = vi.fn();
    const el: any = document.createElement("nachschub-scan-flow");
    el.addEventListener("item-scanned", (e: CustomEvent) => seen(e.detail));
    el.api = api; el.items = [item()]; el.lang = "de"; el.mode = "buy";
    document.body.appendChild(el);
    await vi.waitFor(() => expect(seen).toHaveBeenCalledWith("i1"));
    expect(api.lookupBarcode).not.toHaveBeenCalled();
  });

  it("own label in the stock card opens the item; unknown label says so", async () => {
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "NSB:i1" });
    const opened = vi.fn();
    const el: any = document.createElement("nachschub-scan-flow");
    el.addEventListener("open-item", (e: CustomEvent) => opened(e.detail));
    el.api = mkApi(null); el.items = [item()]; el.lang = "de"; el.openable = true;
    document.body.appendChild(el);
    await vi.waitFor(() => expect(opened).toHaveBeenCalledWith("i1"));
    vi.mocked(scanBarcode).mockResolvedValue({ status: "ok", code: "NSB:weg" });
    const el2 = await start(mkApi(null));
    expect(el2.shadowRoot.textContent).toContain("Etikett gehört zu keinem Artikel");
  });
});
