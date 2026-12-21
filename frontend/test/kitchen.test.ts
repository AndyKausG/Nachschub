import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/components/kitchen-menu";
import "../src/components/list-sheet";
import { personsOf } from "../src/components/kitchen-menu";
import { buyAmount } from "../src/components/list-sheet";
import { item } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];

function mkApi() {
  return {
    consume: vi.fn().mockResolvedValue(undefined),
    setStock: vi.fn().mockResolvedValue(undefined),
    addToList: vi.fn().mockResolvedValue(undefined),
    removeFromList: vi.fn().mockResolvedValue(undefined),
    removeWish: vi.fn().mockResolvedValue(undefined),
    addWish: vi.fn().mockResolvedValue("w2"),
  };
}

async function menu(o: any = {}, extra: any = {}) {
  const el: any = document.createElement("nachschub-kitchen-menu");
  const api = mkApi();
  Object.assign(el, { item: item({ name: "Joghurt", bestand: 2, soll: 4, ...o }), api, lang: "de", persons: [{ id: "Lena", name: "Lena" }, { id: "Tom", name: "Tom" }], ...extra });
  const done = vi.fn();
  const closed = vi.fn();
  el.addEventListener("done", (e: any) => done(e.detail));
  el.addEventListener("close", closed);
  document.body.appendChild(el);
  await el.updateComplete;
  vi.advanceTimersByTime(450); // past the ghost-click shield
  await el.updateComplete;
  return { el, api, done, closed };
}

describe("kitchen menu", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] }));
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("ignores the tap that opened it", async () => {
    const el: any = document.createElement("nachschub-kitchen-menu");
    const api = mkApi();
    Object.assign(el, { item: item(), api, lang: "de", persons: [] });
    document.body.appendChild(el);
    await el.updateComplete;
    q(el, '[data-k="one"]').click();
    expect(api.consume).not.toHaveBeenCalled();
  });

  it("opened 1 / several / empty book and report back with undo where it makes sense", async () => {
    const a = await menu();
    q(a.el, '[data-k="one"]').click();
    await vi.waitFor(() => expect(a.api.consume).toHaveBeenCalledWith("i1", 1));
    await vi.waitFor(() => expect(a.closed).toHaveBeenCalled());
    expect(a.done.mock.calls[0][0].text).toBe("Joghurt: 1 geöffnet");

    document.body.innerHTML = "";
    const b = await menu();
    q(b.el, '[data-k="many"]').click();
    await b.el.updateComplete;
    q(b.el, "[data-many-ok]").click();
    await vi.waitFor(() => expect(b.api.consume).toHaveBeenCalledWith("i1", 2));

    document.body.innerHTML = "";
    const c = await menu();
    q(c.el, '[data-k="empty"]').click();
    await vi.waitFor(() => expect(c.api.setStock).toHaveBeenCalledWith("i1", 0));
    await vi.waitFor(() => expect(c.done).toHaveBeenCalled());
    await c.done.mock.calls[0][0].undo();
    expect(c.api.setStock).toHaveBeenLastCalledWith("i1", 2);
  });

  it("on the list: amount up to the target, for whom, undo removes it again", async () => {
    const { el, api, done } = await menu();
    q(el, '[data-k="list"]').click();
    await el.updateComplete;
    const st: any = q(el, "[data-list-n]");
    expect(st.value).toBe(2);
    expect(qa(el, "[data-who] .pn").map((b) => b.textContent)).toEqual(["Lena", "Tom", "Für alle"]);
    q(el, '[data-who="Lena"]').click();
    await el.updateComplete;
    q(el, "[data-list-ok]").click();
    await vi.waitFor(() => expect(api.addToList).toHaveBeenCalledWith("i1", 2, "Lena"));
    await vi.waitFor(() => expect(done).toHaveBeenCalled());
    expect(done.mock.calls[0][0].text).toBe("Joghurt: 2 auf dem Zettel für Lena");
    await done.mock.calls[0][0].undo();
    expect(api.removeFromList).toHaveBeenCalledWith("i1");
  });

  it("an existing entry is changed, can be taken off, and the step can be the start", async () => {
    const { el, api } = await menu({ vormerkung: { menge: 5, fuer: "Tom", von: "Tom" } }, { step: "list" });
    expect((q(el, "[data-list-n]") as any).value).toBe(5);
    expect(q(el, '[data-who="Tom"]').classList.contains("on")).toBe(true);
    q(el, "[data-unlist]").click();
    await vi.waitFor(() => expect(api.removeFromList).toHaveBeenCalledWith("i1"));
  });

  it("edit only by holding the button", async () => {
    const { el } = await menu();
    const edit = vi.fn();
    el.addEventListener("edit", edit);
    const press = q(el, "nachschub-press");
    press.dispatchEvent(Object.assign(new Event("pointerdown", { bubbles: true }), { clientX: 0, clientY: 0 }));
    press.dispatchEvent(Object.assign(new Event("pointerup", { bubbles: true }), { clientX: 0, clientY: 0 }));
    expect(edit).not.toHaveBeenCalled();
    press.dispatchEvent(Object.assign(new Event("pointerdown", { bubbles: true }), { clientX: 0, clientY: 0 }));
    vi.advanceTimersByTime(950);
    expect(edit).toHaveBeenCalled();
  });

  it("persons come from person.* entities", () => {
    expect(personsOf({
      "person.tom": { entity_id: "person.tom", attributes: { friendly_name: "Tom" } },
      "light.x": { entity_id: "light.x", attributes: { friendly_name: "Licht" } },
      "person.anna": { entity_id: "person.anna", attributes: { friendly_name: "Anna", entity_picture: "/a.jpg" } },
    }).map((p) => [p.name, p.picture])).toEqual([["Anna", "/a.jpg"], ["Tom", undefined]]);
  });
});

describe("list sheet", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] }));
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  async function sheet() {
    const el: any = document.createElement("nachschub-list-sheet");
    const api = mkApi();
    const items = [
      item({ id: "low", name: "Brot", bestand: 0, soll: 1 }),
      item({ id: "mk", name: "Joghurt", bestand: 3, soll: 4, vormerkung: { menge: 2, fuer: "Lena", von: "Lena" } }),
      item({ id: "sk", name: "Milch", bestand: 0, soll: 6, ausgesetzt: true }),
      item({ id: "fav", name: "Nutella", favorit: true }),
      item({ id: "other", name: "Salz" }),
    ];
    Object.assign(el, { items, missing: ["low", "mk"], wishes: [{ id: "w1", text: "Schokolade", menge: 3, person: "", von: "Mama", erstellt: "" }], api, lang: "de" });
    const done = vi.fn();
    const pick = vi.fn();
    el.addEventListener("done", (e: any) => done(e.detail));
    el.addEventListener("pick", (e: any) => pick(e.detail.id));
    document.body.appendChild(el);
    await el.updateComplete;
    vi.advanceTimersByTime(450);
    return { el, api, done, pick };
  }

  it("shows missing, put on by hand (with person), skipped, wishes and favourites", async () => {
    const { el } = await sheet();
    expect(el.shadowRoot.textContent).toContain("Einkaufszettel · 3");
    expect(q(el, '[data-row="low"]').textContent).toContain("0 da · 1 kaufen");
    expect(q(el, '[data-row="mk"] [data-who-pill]').textContent).toBe("Lena");
    expect(q(el, '[data-unskip="sk"]')).toBeTruthy();
    expect(q(el, '[data-wish="w1"]').textContent).toContain("Mama");
    expect(qa(el, "[data-quick]").map((b) => b.dataset.quick)).toEqual(["fav"]);
  });

  it("not this time, take off, drop a wish; each with undo", async () => {
    const { el, api, done } = await sheet();
    q(el, '[data-skip="low"]').click();
    await vi.waitFor(() => expect(api.removeFromList).toHaveBeenCalledWith("low"));
    expect(done.mock.calls[0][0].text).toBe("Brot: diesmal nicht");
    q(el, '[data-unlist="mk"]').click();
    await vi.waitFor(() => expect(api.removeFromList).toHaveBeenCalledWith("mk"));
    await done.mock.calls[1][0].undo();
    expect(api.addToList).toHaveBeenCalledWith("mk", 2, "Lena");
    q(el, '[data-drop-wish="w1"]').click();
    await vi.waitFor(() => expect(api.removeWish).toHaveBeenCalledWith("w1"));
  });

  it("add: a grid of items not on the list, favourites first; tapping picks", async () => {
    const { el, pick } = await sheet();
    q(el, "[data-add]").click();
    await el.updateComplete;
    expect(qa(el, "[data-pick]").map((b) => b.dataset.pick)).toEqual(["fav", "sk", "other"]);
    q(el, '[data-pick="other"]').click();
    expect(pick).toHaveBeenCalledWith("other");
  });

  it("buy amount: up to the target when low, the entry when larger", () => {
    expect(buyAmount(item({ bestand: 1, soll: 6, schwelle: 1 }))).toBe(5);
    expect(buyAmount(item({ bestand: 3, soll: 4, vormerkung: { menge: 2, fuer: "" } }))).toBe(2);
    expect(buyAmount(item({ bestand: 0, soll: 2, vormerkung: { menge: 5, fuer: "" } }))).toBe(5);
  });
});
