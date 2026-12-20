import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/vorrat-card";
import { NachschubVorratCard, vorratConfigForm } from "../src/vorrat-card";
import { TILE_VARIANTS } from "../src/components/tile";
import { item, mount, snap, tap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];

async function push(el: any, hass: any, s: any) {
  hass.sub(s);
  await el.updateComplete;
}

const items = () => [
  item({ id: "a", name: "Bacon", gruppe: "Fleisch", bestand: 3, soll: 7 }),
  item({ id: "b", name: "Milch", gruppe: "Kühl", bestand: 1, soll: 6, favorit: true }),
  item({ id: "c", name: "Käse", gruppe: "Kühl", bestand: 0, soll: 3 }),
  item({ id: "d", name: "Brühe", bestand: 2, soll: 2 }),
];

describe("tile looks (kacheln)", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] }));
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  for (const v of TILE_VARIANTS) {
    it(`${v}: renders every item, marks empty ones and still consumes on tap`, async () => {
      const { el, hass } = await mount("nachschub-vorrat-card", { kacheln: v });
      await push(el, hass, snap(items()));
      const tiles = qa(el, "nachschub-tile");
      expect(tiles).toHaveLength(4);
      const kase = q(el, '[data-id="c"] .tile');
      expect(kase.classList.contains("empty")).toBe(true);
      if (v !== "klassisch") {
        expect(kase.classList.contains(`v-${v}`)).toBe(true);
        expect(kase.classList.contains("lvl-red")).toBe(true);
        expect(q(el, '[data-id="b"] .tile').classList.contains("lvl-yellow")).toBe(true);
        expect(q(el, '[data-id="a"] .tile').classList.contains("lvl-green")).toBe(true);
      }
      expect(q(el, '[data-id="b"] [data-favstar]')).toBeTruthy();
      tap(q(el, '[data-id="a"]'));
      expect(hass.callService).toHaveBeenCalledWith("nachschub", "consume", { item_id: "a" });
    });
  }

  it("fuellstand fills the tile by stock / target", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { kacheln: "fuellstand" });
    await push(el, hass, snap([item({ id: "a", bestand: 1, soll: 4 })]));
    expect(q(el, '[data-id="a"] .fill').style.height).toBe("25%");
    expect(q(el, '[data-id="a"] .big').textContent!.replace(/\s/g, "")).toBe("1/4");
  });

  it("ring draws the share of the circle", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { kacheln: "ring" });
    await push(el, hass, snap([item({ id: "a", bestand: 1, soll: 2 })]));
    const dash = q(el, '[data-id="a"] .prog').getAttribute("stroke-dasharray")!;
    const [on, all] = dash.split(" ").map(Number);
    expect(on / all).toBeCloseTo(0.5, 2);
  });

  it("liste shows one dot per piece and uses the list grid", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { kacheln: "liste" });
    await push(el, hass, snap([item({ id: "a", bestand: 2, soll: 5 })]));
    expect(q(el, ".grid").classList.contains("list")).toBe(true);
    expect(qa(el, '[data-id="a"] .dots i')).toHaveLength(5);
    expect(qa(el, '[data-id="a"] .dots i.on')).toHaveLength(2);
  });

  it("vollbild says 'von' and marks low stock", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { kacheln: "vollbild" });
    await push(el, hass, snap([item({ id: "a", bestand: 1, soll: 6 })]));
    expect(q(el, '[data-id="a"] .sub').textContent).toBe("1 von 6 · knapp");
  });
});

describe("layout options", () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] }));
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("seitenleiste: filters and groups in a sidebar, none in the header", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { filter: "seitenleiste" });
    await push(el, hass, snap(items()));
    expect(q(el, ".head .chip")).toBeNull();
    const side = q(el, "[data-sidebar]");
    expect(side.textContent).toContain("Gruppen");
    (side.querySelector('[data-group="Kühl"]') as HTMLElement).click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["b", "c"]);
  });

  it("seitenleiste falls back to the switch on a phone", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { filter: "seitenleiste" });
    el._width = 400;
    await push(el, hass, snap(items()));
    expect(q(el, "[data-sidebar]")).toBeNull();
    expect(q(el, "[data-segment]")).toBeTruthy();
  });

  it("umschalter: segments plus a group menu", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { filter: "umschalter" });
    await push(el, hass, snap(items()));
    const seg = q(el, "[data-segment]");
    expect([...seg.querySelectorAll(".chip")].map((c) => c.textContent!.trim())).toEqual(["Alle", "★ Favoriten"]);
    q(el, "[data-group-menu]").click();
    await el.updateComplete;
    (q(el, "[data-group-panel]").querySelector('[data-group="Fleisch"]') as HTMLElement).click();
    await el.updateComplete;
    expect(qa(el, "nachschub-tile").map((t) => t.getAttribute("data-id"))).toEqual(["a"]);
    expect(q(el, "[data-group-menu]").textContent).toContain("Fleisch");
  });

  it("statusleiste: missing, last action and a labelled lock at the bottom; no banners", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { statusleiste: true, sperre: true, einkaufen_pfad: "/e" });
    await push(el, hass, snap(items(), {
      recent: [{ id: "L1", zeit: "2026-12-19T18:42:00+00:00", item_id: "a", item_name: "Bacon", art: "consume", vorher: 4, nachher: 3, quelle: "Tablet", rueckgaengig: false } as any],
    }));
    expect(q(el, ".missing")).toBeNull();
    expect(q(el, ".banner.locked")).toBeNull();
    expect(q(el, "[data-lock]").textContent).toContain("Gesperrt");
    expect(q(el, "[data-status-missing]").textContent).toContain("1 fehlen → Einkaufen");
    expect(q(el, "[data-statusbar] [data-history]").textContent).toContain("Zuletzt: ");
    q(el, "[data-statusbar] [data-history]").click();
    await el.updateComplete;
    expect(q(el, ".history")).toBeTruthy();
  });

  it("gruppiert: one section per group under Alle, groupless last; a filter shows the plain grid", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { gruppiert: true });
    await push(el, hass, snap(items()));
    expect(qa(el, "[data-section]").map((s) => s.getAttribute("data-section"))).toEqual(["Fleisch", "Kühl", "Ohne Gruppe"]);
    expect(q(el, '[data-section="Kühl"] .sechead').textContent).toBe("Kühl · 2");
    (qa(el, ".chip").find((c) => c.textContent!.trim() === "Kühl") as HTMLElement).click();
    await el.updateComplete;
    expect(q(el, "[data-sections]")).toBeNull();
    expect(qa(el, ".grid nachschub-tile")).toHaveLength(2);
  });

  it("kacheln_wachsen: a filter with few items gets fewer, taller rows (30 items + plus tile = 6 rows)", async () => {
    const many = Array.from({ length: 30 }, (_, k) => item({ id: `x${k}`, name: `X${k}`, gruppe: k < 2 ? "A" : "B" }));
    for (const [cfg, rows] of [[{}, 6], [{ kacheln_wachsen: true }, 3]] as const) {
      const { el, hass } = await mount("nachschub-vorrat-card", cfg);
      await push(el, hass, snap(many));
      (qa(el, ".chip").find((c) => c.textContent!.trim() === "A") as HTMLElement).click();
      await el.updateComplete;
      expect(q(el, ".grid").style.getPropertyValue("--rows")).toBe(String(rows));
      el.remove();
    }
  });

  it("visual editor: schema lists the look options with labels", () => {
    const form = (NachschubVorratCard as any).getConfigForm();
    const names = JSON.stringify(form.schema);
    for (const n of ["kacheln", "filter", "statusleiste", "gruppiert", "kacheln_wachsen", "sperre"]) expect(names).toContain(`"${n}"`);
    expect(form.computeLabel({ name: "kacheln" })).toBeTruthy();
    expect(vorratConfigForm().schema.length).toBeGreaterThan(5);
  });

  it("scan button opens the scanner; a scanned item opens its menu, even while locked", async () => {
    const { el, hass } = await mount("nachschub-vorrat-card", { sperre: true });
    await push(el, hass, snap(items()));
    q(el, "[data-scan]").click();
    await el.updateComplete;
    const flow = q(el, "nachschub-scan-flow") as any;
    expect(flow.openable).toBe(true);
    flow.dispatchEvent(new CustomEvent("open-item", { detail: "c", bubbles: true, composed: true }));
    await el.updateComplete;
    expect(q(el, "nachschub-item-menu")).toBeTruthy();
    expect((q(el, "nachschub-item-menu") as any).item.id).toBe("c");
  });
});
