import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../src/photos", async (orig) => ({
  ...(await orig<typeof import("../src/photos")>()),
  resizeImage: vi.fn().mockResolvedValue("data:image/jpeg;base64,QUJD"),
}));
import "../src/components/artikel-form";
import { item } from "./helpers";

async function mountForm(prefill?: any) {
  const el: any = document.createElement("nachschub-artikel-form");
  const api = {
    addItem: vi.fn().mockResolvedValue(item({ id: "new" })),
    setPhoto: vi.fn().mockResolvedValue(undefined),
  };
  el.api = api;
  el.lang = "de";
  el.shops = ["Lidl", "dm"];
  el.groups = ["Kühl"];
  el.prefill = prefill;
  el.hint = prefill ? "Daten von Open Food Facts" : undefined;
  document.body.appendChild(el);
  await el.updateComplete;
  return { el, api };
}
const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
afterEach(() => (document.body.innerHTML = ""));

describe("nachschub-artikel-form", () => {
  it("prefills the group from the suggestion, matching existing groups case-insensitively", async () => {
    const { el, api } = await mountForm({ name: "Mais", gruppe: "KÜHL" });
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0].gruppe).toBe("Kühl");
  });

  it("prefills the group's default symbol, but never overrides a chosen one", async () => {
    const { el, api } = await mountForm({ name: "Mais", gruppe: "Konservendosen" });
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0].symbol).toBe("nachschub:dose");
  });

  it("brand or product type in the name picks the pictogram (scan prefill and typing)", async () => {
    const { el, api } = await mountForm({ name: "Ferrero Nutella", gruppe: "Genuss" });
    expect(el._symbol).toBe("nachschub:nussnougat"); // name beats the group symbol
    const name = q(el, "[data-field=name]") as HTMLInputElement;
    name.value = "Heinz Ketchup";
    name.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(el._symbol).toBe("nachschub:ketchup");
    name.value = "Irgendwas";
    name.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(el._symbol).toBe("nachschub:schokolade"); // back to the group's symbol
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
  });

  it("a symbol picked by hand stays, whatever the name says", async () => {
    const { el } = await mountForm();
    const s: any = q(el, "[data-symbol]");
    await s.updateComplete;
    s.shadowRoot.querySelector('[data-opt="🌽"]').click();
    await el.updateComplete;
    const name = q(el, "[data-field=name]") as HTMLInputElement;
    name.value = "Coca-Cola";
    name.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(el._symbol).toBe("🌽");
  });

  it("uses the standard group when it does not exist yet", async () => {
    const { el, api } = await mountForm({ name: "Mais", gruppe: "Konservendosen" });
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0].gruppe).toBe("Konservendosen");
  });

  it("shows package and category chips from the scan and saves them with the ean", async () => {
    const { el, api } = await mountForm({ name: "Stückige Tomaten", ean: "4012345678901", packung: "400 g", kategorie: "Konserven" });
    const tags = [...el.shadowRoot.querySelectorAll(".tag")].map((t: any) => t.textContent);
    expect(tags).toEqual(["400 g", "Konserven"]);
    expect(q(el, ".hint").textContent).toContain("Open Food Facts");
    for (const s of ["Lidl", "dm"]) q(el, `[data-shop="${s}"]`).click();
    await el.updateComplete;
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem).toHaveBeenCalledWith({
      name: "Stückige Tomaten", symbol: "📦", soll: 1, schwelle: 0, laeden: ["Lidl", "dm"],
      ean: "4012345678901", packung: "400 g", kategorie: "Konserven",
    });
  });

  it("a taken photo is uploaded after the item exists", async () => {
    const { el, api } = await mountForm();
    expect(q(el, ".photo").textContent).toContain("Ohne Barcode");
    const input = q(el, "[data-photo]") as HTMLInputElement;
    Object.defineProperty(input, "files", { value: [new Blob(["x"], { type: "image/jpeg" })] });
    input.dispatchEvent(new Event("change"));
    await vi.waitFor(async () => {
      await el.updateComplete;
      expect(q(el, ".thumb.photo")).toBeTruthy();
    });
    const name = q(el, "[data-field=name]") as HTMLInputElement;
    name.value = "Reis";
    name.dispatchEvent(new Event("input"));
    await el.updateComplete;
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.setPhoto).toHaveBeenCalledWith("new", "data:image/jpeg;base64,QUJD"));
  });

  it("save is disabled without a name; threshold stepper starts at 0", async () => {
    const { el } = await mountForm();
    expect(q(el, "[data-save]").hasAttribute("disabled")).toBe(true);
    expect((q(el, "[data-schwelle]") as any).value).toBe(0);
  });

  it("group and symbol are chosen or created; pack size from the scan is saved", async () => {
    const { el, api } = await mountForm({ name: "Mais", ean: "4012345678901", gebinde: 3 });
    expect((q(el, "[data-gebinde]") as any).value).toBe(3);
    const g: any = q(el, "[data-group]");
    await g.updateComplete;
    g.shadowRoot.querySelector('[data-opt="Kühl"]').click();
    const s: any = q(el, "[data-symbol]");
    await s.updateComplete;
    s.shadowRoot.querySelector('[data-opt="🌽"]').click();
    await el.updateComplete;
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Mais", gruppe: "Kühl", symbol: "🌽", gebinde: 3 }),
    );
  });

  it("stock only: no target/shops/pack, saves nachkauf false with stock and best-before", async () => {
    const { el, api } = await mountForm({ name: "Gulasch" });
    q(el, '[data-kind="stock"]').click();
    await el.updateComplete;
    expect(q(el, "[data-soll]")).toBeNull();
    expect(q(el, "[data-gebinde]")).toBeNull();
    expect(q(el, "[data-new-shop]")).toBeNull();
    const st: any = q(el, "[data-stock]");
    await st.updateComplete;
    st.shadowRoot.querySelector("[data-plus]").click();
    await el.updateComplete;
    await st.updateComplete;
    st.shadowRoot.querySelector("[data-plus]").click();
    const d = q(el, "[data-mhd]") as HTMLInputElement;
    d.value = "2027-05-01";
    d.dispatchEvent(new Event("input"));
    await el.updateComplete;
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0]).toMatchObject({
      name: "Gulasch", nachkauf: false, soll: 1, bestand: 3, mhd: "2027-05-01",
    });
    expect(api.addItem.mock.calls[0][0].laeden).toBeUndefined();
  });

  it("MHD switch saves verderblich + days; fresh categories pre-enable it", async () => {
    const a = await mountForm();
    expect(q(a.el, "[data-perish]").classList.contains("on")).toBe(false);
    (q(a.el, "[data-field=name]") as HTMLInputElement).value = "Rumpsteak";
    q(a.el, "[data-field=name]").dispatchEvent(new Event("input"));
    q(a.el, "[data-perish]").click();
    await a.el.updateComplete;
    const days: any = q(a.el, "[data-days]");
    await days.updateComplete;
    days.shadowRoot.querySelector("[data-plus]").click();
    await a.el.updateComplete;
    q(a.el, "[data-save]").click();
    await vi.waitFor(() => expect(a.api.addItem).toHaveBeenCalled());
    expect(a.api.addItem).toHaveBeenCalledWith(expect.objectContaining({ verderblich: true, haltbarkeit_tage: 4 }));
    document.body.innerHTML = "";
    const b = await mountForm({ name: "Gouda", ean: "4012345678901", kategorie: "Milchprodukte, Käse" });
    expect(q(b.el, "[data-perish]").classList.contains("on")).toBe(true);
  });

  it("buy once: preselected when asked, no threshold, saves einmal with empty stock", async () => {
    const el: any = document.createElement("nachschub-artikel-form");
    const api = { addItem: vi.fn().mockResolvedValue(item({ id: "new" })), setPhoto: vi.fn() };
    Object.assign(el, { api, lang: "de", shops: [], groups: [], defaultKind: "once", prefill: { name: "Grillkohle" } });
    document.body.appendChild(el);
    await el.updateComplete;
    expect(q(el, '[data-kind="once"]').getAttribute("aria-checked")).toBe("true");
    expect(q(el, "[data-schwelle]")).toBeNull();
    expect(el.shadowRoot.textContent).toContain("Menge");
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0]).toMatchObject({ name: "Grillkohle", einmal: true, bestand: 0, schwelle: 0 });
  });

  it("without a preset the form starts with restock and offers all three kinds", async () => {
    const { el, api } = await mountForm({ name: "Milch" });
    expect([...el.shadowRoot.querySelectorAll("[data-kind]")].map((b: any) => b.dataset.kind)).toEqual(["once", "restock", "stock"]);
    expect(q(el, '[data-kind="restock"]').getAttribute("aria-checked")).toBe("true");
    q(el, '[data-kind="restock"]').click();
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0].einmal).toBeUndefined();
  });

  it("quick form (shop): name, amount, once or regularly; the shop is preset; 'Mehr …' opens everything", async () => {
    const el: any = document.createElement("nachschub-artikel-form");
    const api = { addItem: vi.fn().mockResolvedValue(item({ id: "new" })), setPhoto: vi.fn() };
    Object.assign(el, { api, lang: "de", shops: [], groups: [], quick: true, bought: true, defaultKind: "once", shop: "Kaufland",
      prefill: { name: "Haribo Goldbären", gruppe: "Genuss" } });
    document.body.appendChild(el);
    await el.updateComplete;
    expect(q(el, "[data-quick-form]")).toBeTruthy();
    expect(q(el, "[data-symbol]")).toBeNull();
    expect([...el.shadowRoot.querySelectorAll("[data-kind]")].map((b: any) => b.dataset.kind)).toEqual(["once", "restock"]);
    const st: any = q(el, "[data-soll]");
    await st.updateComplete;
    st.shadowRoot.querySelector("[data-plus]").click();
    q(el, '[data-kind="restock"]').click();
    await el.updateComplete;
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.addItem).toHaveBeenCalled());
    expect(api.addItem.mock.calls[0][0]).toMatchObject({ name: "Haribo Goldbären", soll: 2, bestand: 0, laeden: ["Kaufland"], gruppe: "Genuss", symbol: "nachschub:gummibaer" });
    expect(api.addItem.mock.calls[0][0].einmal).toBeUndefined();
    document.body.innerHTML = "";
    const el2: any = document.createElement("nachschub-artikel-form");
    Object.assign(el2, { api, lang: "de", shops: [], groups: [], quick: true, prefill: { name: "X" } });
    document.body.appendChild(el2);
    await el2.updateComplete;
    q(el2, "[data-more]").click();
    await el2.updateComplete;
    expect(q(el2, "[data-quick-form]")).toBeNull();
    expect(q(el2, "[data-symbol]")).toBeTruthy();
  });
});
