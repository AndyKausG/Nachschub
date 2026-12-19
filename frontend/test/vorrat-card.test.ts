import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/vorrat-card";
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

  it("long press opens the menu and does not consume", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    await push(el, hass, snap([item()]));
    longPress(q(el, '[data-id="i1"]'));
    await el.updateComplete;
    expect(hass.callService).not.toHaveBeenCalled();
    expect(q(el, "nachschub-item-menu")).toBeTruthy();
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

  it("history shows at most 5 entries; undone entries have no undo button", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card");
    const mk = (n: number, r = false) => ({ id: `L${n}`, zeit: "2026-12-19T10:00:00+00:00",
      item_id: "i1", art: "consume", vorher: 3, nachher: 2, quelle: "x", rueckgaengig: r, item_name: "Salami" });
    await push(el, hass, snap([item()], { recent: [mk(1), mk(2, true), mk(3), mk(4), mk(5)] }));
    const rows = qa(el, ".history li");
    expect(rows).toHaveLength(5);
    expect(rows[1].querySelector("button")).toBeNull();
    rows[0].querySelector("button")!.click();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", { log_id: "L1" });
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
