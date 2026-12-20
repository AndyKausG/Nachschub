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
});
