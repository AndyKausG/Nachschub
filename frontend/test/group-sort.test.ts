import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/components/group-sort";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];
afterEach(() => (document.body.innerHTML = ""));

const SUGGESTIONS = [
  { id: "a", name: "Butterschmalz", gruppe: "Kühlschrank", vorschlag: "Butter", quelle: "name" },
  { id: "b", name: "Mais", gruppe: "Konservendosen", vorschlag: "Konservendosen", quelle: "ean" },
  { id: "c", name: "Rajčatový protlak", gruppe: "Gläser", vorschlag: null, quelle: null },
];

async function mount() {
  const api = {
    suggestGroups: vi.fn().mockResolvedValue(SUGGESTIONS),
    updateItem: vi.fn().mockResolvedValue({}),
  };
  const el: any = document.createElement("nachschub-group-sort");
  el.api = api;
  el.lang = "de";
  document.body.appendChild(el);
  await vi.waitFor(() => expect(el._rows).toBeTruthy());
  await el.updateComplete;
  return { el, api };
}

describe("group sort", () => {
  it("lists what would change, ticks real suggestions, counts what already fits", async () => {
    const { el } = await mount();
    const rows = qa(el, "[data-group-row]");
    expect(rows.map((r) => r.getAttribute("data-group-row"))).toEqual(["a", "c"]);
    expect((q(el, '[data-group-row="a"] input[type=checkbox]') as HTMLInputElement).checked).toBe(true);
    expect((q(el, '[data-group-row="c"] input[type=checkbox]') as HTMLInputElement).checked).toBe(false);
    expect(q(el, "[data-group-fine]").textContent).toContain("1 Artikel passen schon");
    expect(q(el, "[data-group-apply]").textContent).toContain("1 übernehmen");
  });

  it("typing a group ticks the row; apply updates only ticked rows and closes", async () => {
    const { el, api } = await mount();
    const input = q(el, '[data-group-row="c"] .ziel') as HTMLInputElement;
    input.value = "Saucen & Gewürze";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-group-apply]").textContent).toContain("2 übernehmen");
    const closed = vi.fn();
    el.addEventListener("close", (e: CustomEvent) => closed(e.detail));
    q(el, "[data-group-apply]").click();
    await vi.waitFor(() => expect(closed).toHaveBeenCalledWith({ n: 2 }));
    expect(api.updateItem).toHaveBeenCalledWith("a", { gruppe: "Butter" });
    expect(api.updateItem).toHaveBeenCalledWith("c", { gruppe: "Saucen & Gewürze" });
    expect(api.updateItem).toHaveBeenCalledTimes(2);
  });

  it("unticking leaves an item alone", async () => {
    const { el, api } = await mount();
    const box = q(el, '[data-group-row="a"] input[type=checkbox]') as HTMLInputElement;
    box.checked = false;
    box.dispatchEvent(new Event("change"));
    await el.updateComplete;
    expect((q(el, "[data-group-apply]") as HTMLButtonElement).disabled).toBe(true);
    expect(api.updateItem).not.toHaveBeenCalled();
  });

  it("tap on the name renames; apply sends name (and group if ticked); Escape reverts", async () => {
    const { el, api } = await mount();
    q(el, '[data-group-row="c"] [data-rename]').click();
    await el.updateComplete;
    const f = q(el, '[data-group-row="c"] [data-rename-input]') as HTMLInputElement;
    expect(f).toBeTruthy();
    expect((q(el, '[data-group-row="c"] input[type=checkbox]') as HTMLInputElement).checked).toBe(false);
    f.value = "Tomatenmark mit Basilikum";
    f.dispatchEvent(new Event("input"));
    f.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    await el.updateComplete;
    expect(q(el, '[data-group-row="c"] [data-rename-input]')).toBeNull();
    expect(q(el, '[data-group-row="c"] .new').textContent).toBe("Tomatenmark mit Basilikum");
    expect(q(el, "[data-group-apply]").textContent).toContain("2 übernehmen");
    // rename a and revert with Escape
    q(el, '[data-group-row="a"] [data-rename]').click();
    await el.updateComplete;
    const g = q(el, '[data-group-row="a"] [data-rename-input]') as HTMLInputElement;
    g.value = "Quatsch";
    g.dispatchEvent(new Event("input"));
    g.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await el.updateComplete;
    expect(q(el, '[data-group-row="a"] .new').textContent).toBe("Butterschmalz");
    const closed = vi.fn();
    el.addEventListener("close", (e: CustomEvent) => closed(e.detail));
    q(el, "[data-group-apply]").click();
    await vi.waitFor(() => expect(closed).toHaveBeenCalledWith({ n: 2 }));
    expect(api.updateItem).toHaveBeenCalledWith("a", { gruppe: "Butter" });
    expect(api.updateItem).toHaveBeenCalledWith("c", { name: "Tomatenmark mit Basilikum" });
  });

  it("rows without a suggestion say so instead of an empty arrow", async () => {
    const { el } = await mount();
    expect(q(el, '[data-group-row="c"] .sub').textContent).toContain("kein Vorschlag");
    expect(q(el, '[data-group-row="a"] .sub').textContent).toContain("→");
  });
});
