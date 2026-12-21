import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/components/long-press-menu";
import { item } from "./helpers";

async function open(o: any = {}) {
  const el: any = document.createElement("nachschub-item-menu");
  const api = {
    setStock: vi.fn().mockResolvedValue(undefined),
    consume: vi.fn().mockResolvedValue(undefined),
    updateItem: vi.fn().mockResolvedValue({}),
    mergeItem: vi.fn().mockResolvedValue({}),
    setPhoto: vi.fn().mockResolvedValue(undefined),
    restock: vi.fn().mockResolvedValue(undefined),
  };
  el.item = item({ bestand: 2, soll: 4, schwelle: 1, gruppe: "Kühl", laeden: ["Lidl"], ...o });
  el.api = api;
  el.groups = ["Kühl", "Vorrat"];
  el.shops = ["dm", "Lidl", "Metzger"];
  el.items = [el.item, item({ id: "i2", name: "Salami Aldi", bestand: 3 }), item({ id: "i3", name: "Käse" }), item({ id: "i4", name: "Alt", status: "archiviert" })];
  el.lang = "de";
  document.body.appendChild(el);
  await el.updateComplete;
  return { el, api };
}
const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];
async function choose(el: any, action: string) {
  if (!q(el, `.link[data-action="${action}"]`)) {
    q(el, '[data-action="more"]').click();
    await el.updateComplete;
  }
  q(el, `.link[data-action="${action}"]`).click();
  await el.updateComplete;
}
async function step(stepper: any, which: "plus" | "minus", times = 1) {
  for (let i = 0; i < times; i++) {
    await stepper.updateComplete;
    stepper.shadowRoot.querySelector(`[data-${which}]`).click();
  }
  await stepper.updateComplete;
}
async function type(el: any, sel: string, value: string) {
  const input = q(el, sel) as HTMLInputElement;
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await el.updateComplete;
}
const saveBtn = (el: any) => q(el, "[data-save]");

afterEach(() => (document.body.innerHTML = ""));

describe("nachschub-item-menu", () => {
  it("shows the status line and all entries", async () => {
    const { el } = await open({ mhd: "2999-01-01" });
    expect(q(el, ".mtitle .sub").textContent).toContain("Bestand 2 von 4");
    expect(q(el, ".mtitle .sub").textContent).toContain("Lidl");
    for (const a of ["target", "stores", "shelf_life", "more", "pause", "archive"]) {
      expect(q(el, `[data-action="${a}"]`), a).toBeTruthy();
    }
    expect(q(el, '[data-action="threshold"]')).toBeNull();
    q(el, '[data-action="more"]').click();
    await el.updateComplete;
    for (const a of ["threshold", "pack", "group", "name_symbol", "merge"]) {
      expect(q(el, `[data-action="${a}"]`), a).toBeTruthy();
    }
  });

  it("add stock books +n with a best-before date (own batch)", async () => {
    const { el, api } = await open({ haltbarkeit_tage: 2, verderblich: true });
    q(el, '[data-action="add_stock"]').click();
    await el.updateComplete;
    const st: any = q(el, "[data-add-n]");
    await step(st, "plus", 2);
    const d = q(el, "[data-add-mhd]") as HTMLInputElement;
    expect(d.value).toMatch(/^\d{4}-\d{2}-\d{2}$/); // prefilled from the shelf life
    d.value = "2027-02-03";
    d.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-save]").textContent).toContain("+3");
    q(el, "[data-save]").click();
    await vi.waitFor(() => expect(api.restock).toHaveBeenCalledWith("i1", 5, "2027-02-03"));
  });

  it("stock-only item: no target, shops, threshold or pack; kind can be switched", async () => {
    const { el, api } = await open({ nachkauf: false });
    expect(q(el, ".mtitle .sub").textContent).toContain("nur Bestand");
    expect(q(el, '[data-action="target"]')).toBeNull();
    expect(q(el, '[data-action="stores"]')).toBeNull();
    q(el, '[data-action="more"]').click();
    await el.updateComplete;
    expect(q(el, '[data-action="threshold"]')).toBeNull();
    expect(q(el, '[data-action="pack"]')).toBeNull();
    q(el, '[data-action="kind"]').click();
    await vi.waitFor(() => expect(api.updateItem).toHaveBeenCalledWith("i1", { nachkauf: true }));
  });

  it("star in the header toggles the favourite without closing", async () => {
    const { el, api } = await open();
    const star = q(el, "[data-fav]");
    expect(star.textContent).toBe("☆");
    star.click();
    await vi.waitFor(() => expect(api.updateItem).toHaveBeenCalledWith("i1", { favorit: true }));
    expect(q(el, "[data-cancel]")).toBeTruthy();
    el.item = { ...el.item, favorit: true };
    await el.updateComplete;
    expect(q(el, "[data-fav]").textContent).toBe("★");
    q(el, "[data-fav]").click();
    await vi.waitFor(() => expect(api.updateItem).toHaveBeenCalledWith("i1", { favorit: false }));
  });

  it("set stock applies itself shortly after the last tap, once", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      const { el, api } = await open();
      const stepper = qa(el, "nachschub-stepper")[0];
      await step(stepper, "plus", 5);
      expect(api.setStock).not.toHaveBeenCalled();
      vi.advanceTimersByTime(800);
      expect(api.setStock).toHaveBeenCalledTimes(1);
      expect(api.setStock).toHaveBeenCalledWith("i1", 7);
    } finally {
      vi.useRealTimers();
    }
  });

  it("closing the menu flushes a pending stock change", async () => {
    const { el, api } = await open();
    await step(qa(el, "nachschub-stepper")[0], "minus", 1);
    q(el, "[data-cancel]").click();
    expect(api.setStock).toHaveBeenCalledWith("i1", 1);
  });

  it("target and threshold via steppers", async () => {
    const a = await open();
    await choose(a.el, "target");
    await step(q(a.el, ".editor nachschub-stepper"), "plus", 2);
    await a.el.updateComplete;
    saveBtn(a.el).click();
    expect(a.api.updateItem).toHaveBeenLastCalledWith("i1", { soll: 6 });

    const b = await open();
    await choose(b.el, "threshold");
    await step(q(b.el, ".editor nachschub-stepper"), "plus");
    await b.el.updateComplete;
    saveBtn(b.el).click();
    expect(b.api.updateItem).toHaveBeenLastCalledWith("i1", { schwelle: 2 });
  });

  it("group and name/symbol", async () => {
    const c = await open();
    await choose(c.el, "group");
    const pk: any = q(c.el, "[data-group]");
    await pk.updateComplete;
    pk.shadowRoot.querySelector("[data-new]").value = "Frisch";
    pk.shadowRoot.querySelector("[data-new]").dispatchEvent(new Event("input"));
    await pk.updateComplete;
    pk.shadowRoot.querySelector("[data-add]").click();
    await c.el.updateComplete;
    saveBtn(c.el).click();
    expect(c.api.updateItem).toHaveBeenLastCalledWith("i1", { gruppe: "Frisch" });

    const d = await open();
    await choose(d.el, "name_symbol");
    await type(d.el, "[data-field=name]", "Salami fein");
    const sp: any = q(d.el, "[data-symbol]");
    await sp.updateComplete;
    sp.shadowRoot.querySelector('[data-opt="🥩"]').click();
    await d.el.updateComplete;
    saveBtn(d.el).click();
    expect(d.api.updateItem).toHaveBeenLastCalledWith("i1", { name: "Salami fein", symbol: "🥩" });
  });

  it("merge: filter candidates, pick target, confirm", async () => {
    const { el, api } = await open();
    await choose(el, "merge");
    expect(qa(el, "[data-merge-target]").map((b) => b.getAttribute("data-merge-target"))).toEqual(["i2", "i3"]);
    await type(el, "[data-merge-filter]", "aldi");
    expect(qa(el, "[data-merge-target]")).toHaveLength(1);
    expect(saveBtn(el).hasAttribute("disabled")).toBe(true);
    q(el, '[data-merge-target="i2"]').click();
    await el.updateComplete;
    expect(q(el, "[data-merge-summary]").textContent).toContain("Bestand zusammen 5");
    saveBtn(el).click();
    expect(api.mergeItem).toHaveBeenCalledWith("i1", "i2");
  });

  it("pack size editor saves gebinde", async () => {
    const { el, api } = await open();
    await choose(el, "pack");
    await step(q(el, ".editor nachschub-stepper"), "plus", 2);
    saveBtn(el).click();
    expect(api.updateItem).toHaveBeenLastCalledWith("i1", { gebinde: 3 });
  });

  it("stores: toggle existing, add a new one", async () => {
    const { el, api } = await open();
    await choose(el, "stores");
    expect(qa(el, "[data-shop]").map((b) => b.getAttribute("data-shop"))).toEqual(["dm", "Lidl", "Metzger"]);
    q(el, '[data-shop="Metzger"]').click();
    q(el, '[data-shop="Lidl"]').click();
    await el.updateComplete;
    await type(el, "[data-new-shop]", "Hofladen");
    q(el, "[data-add-shop]").click();
    await el.updateComplete;
    saveBtn(el).click();
    expect(api.updateItem).toHaveBeenLastCalledWith("i1", { laeden: ["Metzger", "Hofladen"] });
  });

  it("shelf life: perishable with days, or off", async () => {
    const { el, api } = await open();
    await choose(el, "shelf_life");
    q(el, "[data-perish]").click();
    await el.updateComplete;
    await step(q(el, ".editor nachschub-stepper"), "minus", 2);
    await el.updateComplete;
    saveBtn(el).click();
    expect(api.updateItem).toHaveBeenLastCalledWith("i1", { verderblich: true, haltbarkeit_tage: 5 });

    const b = await open({ verderblich: true, haltbarkeit_tage: 7 });
    await choose(b.el, "shelf_life");
    q(b.el, "[data-perish]").click();
    await b.el.updateComplete;
    saveBtn(b.el).click();
    expect(b.api.updateItem).toHaveBeenLastCalledWith("i1", { verderblich: false, haltbarkeit_tage: null });
  });

  it("pause acts at once, archive asks once more; both announce the previous status", async () => {
    for (const [action, status] of [["pause", "pausiert"], ["archive", "archiviert"]] as const) {
      const { el, api } = await open();
      const changed = vi.fn();
      const closed = vi.fn();
      el.addEventListener("status-changed", (e: any) => changed(e.detail));
      el.addEventListener("close", closed);
      q(el, `[data-action="${action}"]`).click();
      if (action === "archive") {
        await el.updateComplete;
        expect(api.updateItem).not.toHaveBeenCalled();
        expect(q(el, '[data-action="archive"]').textContent).toContain("Wirklich archivieren?");
        q(el, '[data-action="archive"]').click();
      }
      await vi.waitFor(() => expect(closed).toHaveBeenCalled());
      expect(api.updateItem).toHaveBeenCalledWith("i1", { status });
      expect(changed).toHaveBeenCalledWith({ itemId: "i1", name: "Salami", previous: "aktiv" });
    }
  });

  it("invalid input disables save (empty name)", async () => {
    const c = await open();
    await choose(c.el, "name_symbol");
    await type(c.el, "[data-field=name]", "  ");
    expect(saveBtn(c.el).hasAttribute("disabled")).toBe(true);
    saveBtn(c.el).click();
    expect(c.api.updateItem).not.toHaveBeenCalled();
  });

  it("cancel closes without calling the server", async () => {
    const { el, api } = await open();
    const closed = vi.fn();
    el.addEventListener("close", closed);
    q(el, ".x").click();
    expect(closed).toHaveBeenCalled();
    expect(api.setStock).not.toHaveBeenCalled();
  });

  it("a guard layer swallows touches in the first moments after opening", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      const { el } = await open();
      expect(q(el, "[data-guard]")).toBeTruthy();
      vi.advanceTimersByTime(450);
      await el.updateComplete;
      expect(q(el, "[data-guard]")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("lists the batches read-only when there are dated ones", async () => {
    const { el } = await open({ chargen: [{ mhd: "2026-12-23", menge: 2 }, { mhd: null, menge: 1 }] } as any);
    const row = el.shadowRoot.querySelector("[data-batches]") as HTMLElement;
    expect(row.textContent).toContain("2 ×");
    expect(row.textContent).toContain("1 × ohne Datum");
  });

  it("no batches row without dated batches", async () => {
    const { el } = await open();
    expect(el.shadowRoot.querySelector("[data-batches]")).toBeNull();
  });
  it("print label: options, preview, print through a frame with the item's QR", async () => {
    const { el } = await open({ nachkauf: false, einheit: "Portion" });
    await choose(el, "label");
    expect(q(el, "[data-label-preview]").innerHTML).toContain("Portion");
    expect((q(el, "[data-label-date-on]") as HTMLInputElement).checked).toBe(true); // stock-only: dated
    q(el, '[data-label-fmt="a4"]').click();
    await el.updateComplete;
    await step(q(el, "[data-label-n]"), "plus", 2);
    expect(saveBtn(el).textContent).toContain("Drucken");
    saveBtn(el).click();
    await new Promise((r) => setTimeout(r, 0));
    const frame = document.body.querySelector("iframe") as HTMLIFrameElement;
    expect(frame.srcdoc).toContain("size:A4");
    expect(frame.srcdoc.match(/class="lbl"/g)).toHaveLength(3);
  });

  it("unit: pick from the list, empty means pieces", async () => {
    const { el, api } = await open();
    await choose(el, "unit");
    const picker: any = q(el, "[data-unit]");
    picker.dispatchEvent(new CustomEvent("change", { detail: "Bund" }));
    await el.updateComplete;
    saveBtn(el).click();
    await new Promise((r) => setTimeout(r, 0));
    expect(api.updateItem).toHaveBeenCalledWith("i1", { einheit: "Bund" });
  });

  it("one-off item: can be made a permanent restock item", async () => {
    const { el, api } = await open({ einmal: true });
    q(el, '[data-action="more"]').click();
    await el.updateComplete;
    q(el, '[data-action="permanent"]').click();
    await vi.waitFor(() => expect(api.updateItem).toHaveBeenCalledWith("i1", { einmal: false }));
  });

  it("a menu opened by a long press ignores touches until the finger is lifted", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    try {
      window.dispatchEvent(new Event("pointerdown"));
      const el: any = document.createElement("nachschub-item-menu");
      el.item = item();
      el.api = { updateItem: vi.fn() };
      el.lang = "de";
      document.body.appendChild(el);
      await el.updateComplete;
      vi.advanceTimersByTime(2000);
      await el.updateComplete;
      expect(q(el, "[data-guard]")).toBeTruthy(); // finger still down
      window.dispatchEvent(new Event("pointerup"));
      vi.advanceTimersByTime(450);
      await el.updateComplete;
      expect(q(el, "[data-guard]")).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
