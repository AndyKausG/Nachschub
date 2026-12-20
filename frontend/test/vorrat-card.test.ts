import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/vorrat-card";
import { effectiveCols } from "../src/vorrat-card";
import { item, longPress, mount, snap, tap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) =>
  [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];

async function push(el: any, hass: any, s: any) {
  hass.sub(s);
  await el.updateComplete;
}

describe("nachschub-vorrat-card", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "performance", "Date"] });
  });
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("tap consumes once; second tap within 1.5 s is ignored and shows 'gezählt'", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    const tile = q(el, '[data-id="i1"]');
    tap(tile);
    tap(tile);
    expect(hass.callService).toHaveBeenCalledTimes(1);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "consume", { item_id: "i1" });
    await el.updateComplete;
    expect(q(el, '[data-id="i1"]').textContent).toContain("gezählt");
    vi.advanceTimersByTime(1600);
    tap(q(el, '[data-id="i1"]'));
    expect(hass.callService).toHaveBeenCalledTimes(2);
  });

  it("shows only active items, sorted as delivered, with Ist / Soll", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([
      item({ id: "a", name: "A", bestand: 2, soll: 5 }),
      item({ id: "b", name: "B", status: "pausiert" }),
      item({ id: "c", name: "C", status: "archiviert" }),
    ]));
    const tiles = qa(el, "nachschub-tile");
    expect(tiles.map((t) => t.getAttribute("data-id"))).toEqual(["a"]);
    expect(tiles[0].textContent).toContain("2 / 5");
  });

  it("header shows 'N fehlen' and group filter", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([
      item({ id: "a", name: "A", gruppe: "Kühl", bestand: 0 }),
      item({ id: "b", name: "B", gruppe: "Vorrat" }),
    ]));
    expect(q(el, ".missing").textContent).toContain("1 fehlen");
    expect(qa(el, "nachschub-tile")).toHaveLength(2);
    const chip = qa(el, ".chip").find((c) => c.textContent!.trim() === "Vorrat")!;
    chip.click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["b"]);
  });

  it("a group filter keeps the tile size of \"Alle\" (no screen-high tiles)", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { spalten: 3 });
    const many = Array.from({ length: 14 }, (_, n) =>
      item({ id: "x" + n, name: "X" + n, gruppe: n < 2 ? "Butter" : "Genuss" }));
    await push(el, hass, snap(many));
    const grid = q(el, ".grid") as HTMLElement;
    expect(grid.style.getPropertyValue("--rows")).toBe("5");
    qa(el, ".chip").find((c) => c.textContent!.trim() === "Butter")!.click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile")).toHaveLength(2);
    expect(grid.style.getPropertyValue("--rows")).toBe("5");
  });

  it("a small catalog still gets at least three rows", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { spalten: 3 });
    await push(el, hass, snap([item()]));
    expect((q(el, ".grid") as HTMLElement).style.getPropertyValue("--rows")).toBe("3");
  });

  it("long press opens the menu and does not consume", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    longPress(q(el, '[data-id="i1"]'));
    await el.updateComplete;
    expect(hass.callService).not.toHaveBeenCalled();
    expect(q(el, "nachschub-item-menu")).toBeTruthy();
  });

  it("stock-only items: never red or missing, count without target", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item({ id: "g", name: "Gulasch", nachkauf: false, bestand: 0 }),
      item({ id: "h", name: "Pesto", nachkauf: false, bestand: 2 })]));
    const g = q(el, '[data-id="g"] .tile');
    expect(g.classList.contains("empty")).toBe(false);
    expect(g.classList.contains("gone")).toBe(true);
    expect(q(el, '[data-id="h"] .count').textContent).toBe("2 Stk.");
    expect(q(el, ".missing").hasAttribute("data-some")).toBe(false);
  });

  it("used-up stock-only items are hidden unless editing, and come last", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true });
    const items = [item({ id: "g", name: "A Gulasch", nachkauf: false, bestand: 0 }), item({ id: "s", name: "Salami" })];
    await push(el, hass, snap(items));
    const ids = () => qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"));
    expect(ids()).toEqual(["s"]);
    el._mode = "edit";
    await el.updateComplete;
    expect(ids()).toEqual(["s", "g"]);
  });

  it("tap on an empty tile sends nothing (no '−0' in the history)", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item({ bestand: 0 })]));
    tap(q(el, '[data-id="i1"]'));
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("undo bar appears after consume with the log id and disappears after 5 s", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    tap(q(el, '[data-id="i1"]'));
    const entry = { id: "L1", zeit: "2026-12-19T10:00:00+00:00", item_id: "i1", art: "consume",
      vorher: 3, nachher: 2, quelle: "x", rueckgaengig: false, item_name: "Salami" };
    await push(el, hass, snap([item({ bestand: 2 })], { recent: [entry] }));
    const bar = q(el, ".undo-bar");
    expect(bar).toBeTruthy();
    (bar.querySelector("button") as HTMLElement).click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "L1" });
    vi.advanceTimersByTime(5100);
    await el.updateComplete;
    expect(q(el, ".undo-bar")).toBeNull();
  });

  it("pausing via the menu shows a restore bar that reactivates the item", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    longPress(q(el, '[data-id="i1"]'));
    await el.updateComplete;
    const menu: any = q(el, "nachschub-item-menu");
    menu.shadowRoot.querySelector('[data-action="pause"]').click();
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ service: "update_item", service_data: { item_id: "i1", status: "pausiert" } }),
    );
    await push(el, hass, snap([item({ status: "pausiert" })]));
    expect(qa(el, "nachschub-tile")).toHaveLength(0);
    (q(el, ".undo-bar button") as HTMLElement).click();
    await vi.advanceTimersByTimeAsync(0);
    expect(hass.callWS).toHaveBeenLastCalledWith(
      expect.objectContaining({ service_data: { item_id: "i1", status: "aktiv" } }),
    );
  });

  it("long press on the heading opens the scan flow", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    longPress(q(el, ".head nachschub-press"));
    await el.updateComplete;
    expect(q(el, "nachschub-scan-flow")).toBeTruthy();
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("tile shows ✓ when stocked, 'leer' when empty and an MHD badge", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
    await push(el, hass, snap([
      item({ id: "a", name: "A" }),
      item({ id: "b", name: "B", bestand: 0 }),
      item({ id: "c", name: "C", mhd: iso }),
    ]));
    expect(q(el, '[data-id="a"] .okdot')).toBeTruthy();
    expect(q(el, '[data-id="b"] .empty-pill').textContent).toBe("leer");
    expect(q(el, '[data-id="c"] .mhd.yellow').textContent).toBe("morgen");
    expect(q(el, '[data-id="a"] .mhd')).toBeNull();
  });

  const lockBtn = (el: any) => q(el, ".head nachschub-press:has([data-lock])");
  const holdLock = (el: any) => {
    const b = lockBtn(el);
    b.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    vi.advanceTimersByTime(1600);
    b.dispatchEvent(new Event("pointerup", { bubbles: true }));
  };

  it("locked: calm symbols; unlocked: the photo as help", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true });
    el.photoOf = () => "data:image/png;base64,AAAA";
    await push(el, hass, snap([item()]));
    expect((q(el, '[data-id="i1"]') as any).photo).toBeUndefined();
    tap(lockBtn(el));
    await el.updateComplete;
    expect((q(el, '[data-id="i1"]') as any).photo).toBe("data:image/png;base64,AAAA");
    tap(lockBtn(el));
    await el.updateComplete;
    expect((q(el, '[data-id="i1"]') as any).photo).toBeUndefined();
  });

  it("starts locked; tap = capture mode (tap -1, no menu); tap again = locked", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true });
    await push(el, hass, snap([item()]));
    expect(q(el, ".banner.locked")).toBeTruthy();
    expect(q(el, "[data-add-tile]")).toBeNull();
    tap(q(el, '[data-id="i1"]'));
    longPress(q(el, '[data-id="i1"]'));
    await el.updateComplete;
    expect(hass.callService).not.toHaveBeenCalled();
    expect(q(el, "nachschub-item-menu")).toBeNull();

    tap(lockBtn(el));
    await el.updateComplete;
    expect(q(el, '[data-banner="capture"]')).toBeTruthy();
    expect(q(el, "[data-add-tile]")).toBeNull();
    tap(q(el, '[data-id="i1"]'));
    expect(hass.callService).toHaveBeenCalledTimes(1);
    longPress(q(el, '[data-id="i1"]'));
    await el.updateComplete;
    expect(q(el, "nachschub-item-menu")).toBeNull(); // no menu while capturing

    tap(lockBtn(el));
    await el.updateComplete;
    expect(q(el, ".banner.locked")).toBeTruthy();
  });

  it("holding the lock enters edit mode: tap opens the menu and never subtracts", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
    try {
      const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true });
      await push(el, hass, snap([item()]));
      holdLock(el);
      await el.updateComplete;
      expect(q(el, '[data-banner="edit"]')).toBeTruthy();
      expect(q(el, "[data-add-tile]")).toBeTruthy();
      tap(q(el, '[data-id="i1"]'));
      await el.updateComplete;
      expect(q(el, "nachschub-item-menu")).toBeTruthy();
      expect(hass.callService).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("locks itself after the idle time (capture 30 s, edit 60 s); touches restart; dialogs prevent it", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
    try {
      const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true, sperre_sekunden: 10, bearbeiten_sekunden: 20 });
      await push(el, hass, snap([item()]));
      tap(lockBtn(el));
      await el.updateComplete;
      vi.advanceTimersByTime(8000);
      q(el, ".root").dispatchEvent(new Event("pointerdown", { bubbles: true }));
      vi.advanceTimersByTime(8000);
      await el.updateComplete;
      expect(q(el, ".banner.locked")).toBeNull(); // timer was restarted
      vi.advanceTimersByTime(3000);
      await el.updateComplete;
      expect(q(el, ".banner.locked")).toBeTruthy();

      holdLock(el);
      await el.updateComplete;
      tap(q(el, '[data-id="i1"]'));
      await el.updateComplete;
      expect(q(el, "nachschub-item-menu")).toBeTruthy();
      vi.advanceTimersByTime(60000);
      await el.updateComplete;
      expect(q(el, ".banner.locked")).toBeNull(); // dialog open: stays unlocked
      (q(el, "nachschub-item-menu").shadowRoot!.querySelector("[data-cancel]") as HTMLElement).click();
      await el.updateComplete;
      vi.advanceTimersByTime(21000);
      await el.updateComplete;
      expect(q(el, ".banner.locked")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("favourites: star on the tile, own chip; group and favourite chips exclude each other", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: false });
    await push(el, hass, snap([
      item({ id: "a", name: "A", gruppe: "Kühl", favorit: true } as any),
      item({ id: "b", name: "B", gruppe: "Kühl" }),
      item({ id: "c", name: "C", gruppe: "Vorrat", favorit: true } as any),
    ]));
    const ids = () => qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"));
    expect(q(el, '[data-id="a"] [data-favstar]')).toBeTruthy();
    expect(q(el, '[data-id="b"] [data-favstar]')).toBeNull();
    q(el, "[data-fav-filter]").click();
    await el.updateComplete;
    expect(ids()).toEqual(["a", "c"]);
    expect(q(el, "[data-fav-filter]").classList.contains("active")).toBe(true);
    q(el, '[data-group="Kühl"]').click();
    await el.updateComplete;
    expect(ids()).toEqual(["a", "b"]); // group replaces the favourites filter
    expect(q(el, "[data-fav-filter]").classList.contains("active")).toBe(false);
    q(el, "[data-fav-filter]").click();
    await el.updateComplete;
    q(el, "[data-fav-filter]").click(); // toggles off again: all items
    await el.updateComplete;
    expect(ids()).toEqual(["a", "b", "c"]);
    expect(q(el, '[data-group=""]').classList.contains("active")).toBe(true);
  });

  it("no favourites: no chip; config favoriten starts there and returns to it on lock", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
    try {
      const a = await mount("nachschub-vorrat-card", { sperre: false, favoriten: true });
      await push(a.el, a.hass, snap([item({ id: "a", name: "A" }), item({ id: "b", name: "B" })]));
      expect(q(a.el, "[data-fav-filter]")).toBeNull();
      expect(qa(a.el, "nachschub-tile")).toHaveLength(2); // empty filter is ignored
      document.body.innerHTML = "";
      const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true, sperre_sekunden: 10, favoriten: true });
      await push(el, hass, snap([
        item({ id: "a", name: "A", gruppe: "Kühl", favorit: true } as any),
        item({ id: "b", name: "B", gruppe: "Vorrat" }),
      ]));
      const ids = () => qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"));
      expect(ids()).toEqual(["a"]);
      tap(lockBtn(el));
      await el.updateComplete;
      q(el, '[data-group="Vorrat"]').click();
      await el.updateComplete;
      expect(ids()).toEqual(["b"]);
      vi.advanceTimersByTime(11000);
      await el.updateComplete;
      expect(q(el, ".banner.locked")).toBeTruthy();
      expect(ids()).toEqual(["a"]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("sperre: false removes the lock", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: false });
    await push(el, hass, snap([item()]));
    expect(q(el, "[data-lock]")).toBeNull();
    expect(q(el, ".banner.locked")).toBeNull();
  });

  it("phone variant: reorder button opens the shopping view", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { einkaufen_pfad: "/lovelace/einkaufen" });
    await push(el, hass, snap([item({ bestand: 0 })]));
    const located = vi.fn();
    window.addEventListener("location-changed", located);
    (q(el, "[data-reorder]") as HTMLElement).click();
    expect(location.pathname).toBe("/lovelace/einkaufen");
    expect(located).toHaveBeenCalled();
    expect(q(el, "[data-reorder]").textContent).toContain("1 Artikel nachkaufen");
    window.removeEventListener("location-changed", located);
  });

  it("history rows describe the action with device", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()], { recent: [
      { id: "L1", zeit: "2026-12-19T18:42:00+00:00", item_id: "i1", art: "consume", vorher: 2, nachher: 1, quelle: "Tablet Küche", rueckgaengig: false, item_name: "Salami" },
    ] }));
    q(el, "[data-history]").click();
    await el.updateComplete;
    const row = q(el, ".history li");
    expect(row.textContent).toContain("Salami −1");
    expect(row.textContent).toContain("Tablet Küche");
  });

  it("history shows at most 5 entries; undone entries have no undo button", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    const mk = (n: number, r = false) => ({ id: `L${n}`, zeit: "2026-12-19T10:00:00+00:00",
      item_id: "i1", art: "consume", vorher: 3, nachher: 2, quelle: "x", rueckgaengig: r, item_name: "Salami" });
    await push(el, hass, snap([item()], { recent: [mk(1), mk(2, true), mk(3), mk(4), mk(5)] }));
    expect(q(el, ".history")).toBeNull();
    q(el, "[data-history]").click();
    await el.updateComplete;
    const rows = qa(el, ".history li");
    expect(rows).toHaveLength(5);
    expect(rows[1].querySelector("button")).toBeNull();
    rows[0].querySelector("button")!.click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "L1" });
  });

  it("a merge entry in the history can be undone", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()], { recent: [
      { id: "M1", zeit: "2026-12-19T10:00:00+00:00", item_id: "i1", art: "merge", vorher: 2, nachher: 5, quelle: "Andy", rueckgaengig: false, item_name: "Tomaten" },
    ] }));
    q(el, "[data-history]").click();
    await el.updateComplete;
    expect(q(el, ".history li").textContent).toContain("zusammengeführt");
    q(el, ".history li button").click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "M1" });
  });

  it("items in the basket get an \"im Korb\" pill but stay missing", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item({ bestand: 0 })], { missing: ["i1"], basket: ["i1"] }));
    expect(q(el, "nachschub-tile .pill.basket").textContent).toBe("im Korb");
    expect(q(el, ".missing").textContent).toContain("1");
  });

  it("an item in someone else's basket is marked \"im Korb\" too", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item({ bestand: 0 })], { missing: ["i1"], basket: [], basket_andere: ["i1"] }));
    expect(q(el, "nachschub-tile .pill.basket").textContent).toBe("im Korb");
  });

  it("search filters tiles by name or group, empty hint, clear restores", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([
      item({ id: "a", name: "Schlagsahne", gruppe: "Tetrapack" }),
      item({ id: "b", name: "Mais", gruppe: "Konservendosen" }),
    ]));
    q(el, "[data-search]").click();
    await el.updateComplete;
    const input = q(el, "[data-search-input]") as HTMLInputElement;
    input.value = "SAHN";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["a"]);
    input.value = "konserv";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["b"]);
    input.value = "xyz";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(q(el, "[data-no-hits]")).toBeTruthy();
    q(el, "[data-search-close]").click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile")).toHaveLength(2);
  });

  it("MHD chip counts expiring items and filters to items with a date, soonest first", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    const iso = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
    await push(el, hass, snap([
      item({ id: "a", name: "Konserve", mhd: iso(300) }),
      item({ id: "b", name: "Quark", mhd: iso(1) }),
      item({ id: "c", name: "Reis" }),
    ], { warn_tage: 3 }));
    expect(q(el, "[data-mhd-filter]").textContent).toContain("MHD · 1");
    q(el, "[data-mhd-filter]").click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["b", "a"]);
  });

  it("search looks through all items even with favourites or a group selected; filters come back after", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: false });
    await push(el, hass, snap([
      item({ id: "a", name: "Kaffee", gruppe: "Vorrat", favorit: true } as any),
      item({ id: "b", name: "Kakao", gruppe: "Vorrat" }),
      item({ id: "c", name: "Käse", gruppe: "Kühl" }),
    ]));
    const ids = () => qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"));
    q(el, "[data-fav-filter]").click();
    await el.updateComplete;
    expect(ids()).toEqual(["a"]);
    const input = q(el, "[data-search-input]") as HTMLInputElement;
    input.value = "ka";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(ids()).toEqual(["a", "b"]); // Kakao is no favourite but found
    expect(q(el, ".chips").classList.contains("paused")).toBe(true);
    q(el, '[data-group="Kühl"]').click();
    await el.updateComplete;
    expect(ids()).toEqual(["a", "b"]); // group ignored while searching too
    input.value = "";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(ids()).toEqual(["c"]); // the group applies again
    expect(q(el, ".chips").classList.contains("paused")).toBe(false);
  });

  it("chip order: Alle, Favoriten, MHD first, then the groups", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: false });
    const d = new Date(); d.setDate(d.getDate() + 1);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    await push(el, hass, snap([
      item({ id: "a", name: "A", gruppe: "Kühl", favorit: true, mhd: iso } as any),
      item({ id: "b", name: "B", gruppe: "Vorrat" }),
    ]));
    const chips = qa(el, ".chips .chip").map((c) => c.textContent!.trim());
    expect(chips[0]).toBe("Alle");
    expect(chips[1]).toContain("Favoriten");
    expect(chips[2]).toContain("MHD");
    expect(chips.slice(3)).toEqual(["Kühl", "Vorrat"]);
  });

  it("groups that do not fit collapse into one chip that opens a group panel", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: false });
    await push(el, hass, snap([
      item({ id: "a", name: "A", gruppe: "Brot & Backwaren" }),
      item({ id: "b", name: "B", gruppe: "Fleisch & Wurst" }),
    ]));
    el._groupsCollapsed = true; // happy-dom has no layout: what the width check decides on a tablet
    await el.updateComplete;
    expect(q(el, '.chips [data-group="Fleisch & Wurst"]')).toBeNull();
    const menu = q(el, "[data-group-menu]");
    expect(menu.textContent).toContain("Gruppe ▾");
    menu.click();
    await el.updateComplete;
    q(el, '[data-group-panel] [data-group="Fleisch & Wurst"]').click();
    await el.updateComplete;
    expect(q(el, "[data-group-panel]")).toBeNull(); // closes after the choice
    expect(q(el, "[data-group-menu]").textContent).toContain("Fleisch & Wurst ▾");
    expect(q(el, "[data-group-menu]").classList.contains("active")).toBe(true);
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["b"]);
    q(el, '[data-group=""]').click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile")).toHaveLength(2);
  });

  it("typed keys in the search input do not reach window hotkeys", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    q(el, "[data-search]").click();
    await el.updateComplete;
    const seen: string[] = [];
    const onWin = (e: Event) => seen.push(e.type);
    window.addEventListener("keydown", onWin);
    q(el, "[data-search-input]").dispatchEvent(new KeyboardEvent("keydown", { key: "e", bubbles: true, composed: true }));
    window.removeEventListener("keydown", onWin);
    expect(seen).toEqual([]);
  });

  it("configured columns are capped on narrow cards", () => {
    expect(effectiveCols(6, 1280)).toBe(6);
    expect(effectiveCols(6, 800)).toBe(4);
    expect(effectiveCols(6, 390)).toBe(3);
    expect(effectiveCols(2, 390)).toBe(2);
    expect(effectiveCols(undefined, 390)).toBe(3);
    expect(effectiveCols(undefined, 1280)).toBe(6);
    expect(effectiveCols(6, 0)).toBe(6); // width unknown yet
  });

  it("plus tile opens the new-item form", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    q(el, "[data-add-tile]").click();
    await el.updateComplete;
    expect(q(el, "nachschub-artikel-form")).toBeTruthy();
  });

  it("disconnect blocks taps and shows a banner; reconnect resubscribes", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    el.hass = { ...hass, connected: false };
    await el.updateComplete;
    expect(q(el, ".banner")).toBeTruthy();
    tap(q(el, '[data-id="i1"]'));
    expect(hass.callService).not.toHaveBeenCalled();
    const before = hass.connection.subscribeMessage.mock.calls.length;
    el.hass = { ...hass, connected: true };
    await el.updateComplete;
    await Promise.resolve();
    expect(hass.connection.subscribeMessage.mock.calls.length).toBe(before + 1);
    expect(q(el, ".banner")).toBeNull();
  });

  it("a failing action shows a message in the card", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    hass.callService.mockRejectedValueOnce(new Error("boom"));
    tap(q(el, '[data-id="i1"]'));
    await vi.advanceTimersByTimeAsync(0);
    await el.updateComplete;
    expect(q(el, ".error").textContent).toContain("boom");
  });

  it("geraet config is sent as quelle", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { geraet: "Tablet" });
    await push(el, hass, snap([item()]));
    tap(q(el, '[data-id="i1"]'));
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "consume", { item_id: "i1", quelle: "Tablet" });
  });
});
