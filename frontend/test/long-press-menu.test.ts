import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/components/long-press-menu";
import { item } from "./helpers";

async function open(o: any = {}) {
  const el: any = document.createElement("nachschub-item-menu");
  const api = {
    setStock: vi.fn().mockResolvedValue(undefined),
    consume: vi.fn().mockResolvedValue(undefined),
    updateItem: vi.fn().mockResolvedValue({}),
  };
  el.item = item({ bestand: 2, soll: 4, schwelle: 1, gruppe: "Kühl", ...o });
  el.api = api;
  el.groups = ["Kühl", "Vorrat"];
  el.lang = "de";
  document.body.appendChild(el);
  await el.updateComplete;
  return { el, api };
}
const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
async function choose(el: any, action: string) {
  q(el, `[data-action="${action}"]`).click();
  await el.updateComplete;
}
async function type(el: any, sel: string, value: string) {
  const input = q(el, sel) as HTMLInputElement;
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await el.updateComplete;
}
async function save(el: any) {
  q(el, "[data-save]").click();
  await vi.waitFor(() => expect(q(el, "[data-save]")?.hasAttribute("disabled") ?? true).toBeDefined());
  await el.updateComplete;
}

afterEach(() => (document.body.innerHTML = ""));

describe("nachschub-item-menu", () => {
  it("lists all entries", async () => {
    const { el } = await open();
    for (const a of ["set_stock", "consume_many", "target", "threshold", "group", "name_symbol", "pause", "archive"]) {
      expect(q(el, `[data-action="${a}"]`), a).toBeTruthy();
    }
  });

  it("set stock", async () => {
    const { el, api } = await open();
    await choose(el, "set_stock");
    expect((q(el, "input") as HTMLInputElement).value).toBe("2");
    await type(el, "input", "7");
    await save(el);
    expect(api.setStock).toHaveBeenCalledWith("i1", 7);
  });

  it("consume several", async () => {
    const { el, api } = await open();
    await choose(el, "consume_many");
    await type(el, "input", "3");
    await save(el);
    expect(api.consume).toHaveBeenCalledWith("i1", 3);
  });

  it("target, threshold, group, name/symbol use update_item", async () => {
    const { el, api } = await open();
    await choose(el, "target");
    await type(el, "input", "6");
    await save(el);
    expect(api.updateItem).toHaveBeenLastCalledWith("i1", { soll: 6 });

    const b = await open();
    await choose(b.el, "threshold");
    await type(b.el, "input", "2");
    await save(b.el);
    expect(b.api.updateItem).toHaveBeenLastCalledWith("i1", { schwelle: 2 });

    const c = await open();
    await choose(c.el, "group");
    await type(c.el, "input", "Frisch");
    await save(c.el);
    expect(c.api.updateItem).toHaveBeenLastCalledWith("i1", { gruppe: "Frisch" });

    const d = await open();
    await choose(d.el, "name_symbol");
    await type(d.el, "[data-field=name]", "Salami fein");
    await type(d.el, "[data-field=symbol]", "🍖");
    await save(d.el);
    expect(d.api.updateItem).toHaveBeenLastCalledWith("i1", { name: "Salami fein", symbol: "🍖" });
  });

  it("pause and archive act immediately and announce the previous status", async () => {
    for (const [action, status] of [["pause", "pausiert"], ["archive", "archiviert"]] as const) {
      const { el, api } = await open();
      const changed = vi.fn();
      const closed = vi.fn();
      el.addEventListener("status-changed", (e: any) => changed(e.detail));
      el.addEventListener("close", closed);
      await choose(el, action);
      await vi.waitFor(() => expect(closed).toHaveBeenCalled());
      expect(api.updateItem).toHaveBeenCalledWith("i1", { status });
      expect(changed).toHaveBeenCalledWith({ itemId: "i1", name: "Salami", previous: "aktiv" });
    }
  });

  it("invalid input disables save", async () => {
    const { el, api } = await open();
    await choose(el, "target");
    await type(el, "input", "0");
    expect(q(el, "[data-save]").hasAttribute("disabled")).toBe(true);
    q(el, "[data-save]").click();
    expect(api.updateItem).not.toHaveBeenCalled();

    const b = await open();
    await choose(b.el, "set_stock");
    await type(b.el, "input", "-1");
    expect(q(b.el, "[data-save]").hasAttribute("disabled")).toBe(true);

    const c = await open();
    await choose(c.el, "name_symbol");
    await type(c.el, "[data-field=name]", "  ");
    expect(q(c.el, "[data-save]").hasAttribute("disabled")).toBe(true);
  });

  it("cancel closes without calling the server", async () => {
    const { el, api } = await open();
    const closed = vi.fn();
    el.addEventListener("close", closed);
    q(el, "[data-cancel]").click();
    expect(closed).toHaveBeenCalled();
    expect(api.setStock).not.toHaveBeenCalled();
  });
});
