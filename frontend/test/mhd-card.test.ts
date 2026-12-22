import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/mhd-card";
import "../src/einkaufen-card";
import "../src/bestand-card";
import { item, mount, snap } from "./helpers";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
const qa = (el: any, sel: string) => [...el.shadowRoot.querySelectorAll(sel)] as HTMLElement[];
const iso = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
afterEach(() => (document.body.innerHTML = ""));

const items = [
  item({ id: "a", name: "Konserve", mhd: iso(300) }),
  item({ id: "b", name: "Quark", mhd: iso(1) }),
  item({ id: "c", name: "Joghurt", mhd: iso(-2) }),
  item({ id: "d", name: "Reis" }),
  item({ id: "e", name: "Pausiert", mhd: iso(1), status: "pausiert" }),
];

describe("nachschub-mhd-card", () => {
  it("lists active items with a date, soonest first, with colored urgency", async () => {
    const { el, hass } = await mount("nachschub-mhd-card", { tage: 400 });
    hass.sub(snap(items, { warn_tage: 3 }));
    await el.updateComplete;
    const rows = qa(el, "[data-row]");
    expect(rows.map((r) => r.getAttribute("data-row"))).toEqual(["c", "b", "a"]);
    expect(rows[0].classList.contains("red")).toBe(true);
    expect(rows[0].querySelector(".when")!.textContent).toBe("abgelaufen");
    expect(rows[0].querySelector(".sub")!.textContent).toContain("vor 2 Tagen");
    expect(rows[1].classList.contains("yellow")).toBe(true);
    expect(rows[1].textContent).toContain("morgen");
    expect(rows[2].classList.contains("ok")).toBe(true);
    expect(q(el, "[data-count-due]").textContent).toBe("1 fällig");
    expect(q(el, "[data-count-soon]").textContent).toBe("1 bald");
  });

  it("config tage limits the list", async () => {
    const { el, hass } = await mount("nachschub-mhd-card", { tage: 7 });
    hass.sub(snap(items));
    await el.updateComplete;
    expect(qa(el, "[data-row]").map((r) => r.getAttribute("data-row"))).toEqual(["c", "b"]);
  });

  it("tap opens the sheet: save a new date, or remove it", async () => {
    const { el, hass } = await mount("nachschub-mhd-card", { tage: 400 });
    hass.sub(snap(items));
    await el.updateComplete;
    q(el, '[data-row="b"]').click();
    await el.updateComplete;
    const input = q(el, "[data-date]") as HTMLInputElement;
    input.value = "2027-01-15";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    q(el, "[data-save]").click();
    expect(hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ service: "update_item", service_data: expect.objectContaining({ item_id: "b", mhd: "2027-01-15" }) }));
    await el.updateComplete;
    q(el, '[data-row="a"]').click();
    await el.updateComplete;
    q(el, "[data-remove]").click();
    expect(hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ service: "update_item", service_data: expect.objectContaining({ item_id: "a", mhd: null }) }));
  });

  it("default window is 7 days: far dates are not listed", async () => {
    const { el, hass } = await mount("nachschub-mhd-card");
    hass.sub(snap(items));
    await el.updateComplete;
    expect(qa(el, "[data-row]").map((r) => r.getAttribute("data-row"))).toEqual(["c", "b"]);
  });

  it("is hidden while nothing expires, unless leer_anzeigen", async () => {
    const far = [item({ id: "a", name: "Konserve", mhd: iso(300) })];
    const a = await mount("nachschub-mhd-card");
    a.hass.sub(snap(far));
    await a.el.updateComplete;
    expect(a.el.hasAttribute("hidden")).toBe(true);
    document.body.innerHTML = "";
    const b = await mount("nachschub-mhd-card", { leer_anzeigen: true });
    b.hass.sub(snap(far));
    await b.el.updateComplete;
    expect(b.el.hasAttribute("hidden")).toBe(false);
  });

  it("empty state", async () => {
    const { el, hass } = await mount("nachschub-mhd-card", { leer_anzeigen: true });
    hass.sub(snap([item({ id: "d", name: "Reis" })]));
    await el.updateComplete;
    expect(q(el, "[data-empty]")).toBeTruthy();
  });

  it("one row per batch; editing a batch sends the changed batch list", async () => {
    const { el, hass } = await mount("nachschub-mhd-card");
    hass.sub(
      snap([
        item({
          id: "s", name: "Rumpsteak", bestand: 3, mhd: iso(1),
          chargen: [{ mhd: iso(1), menge: 2 }, { mhd: iso(5), menge: 1 }, { mhd: null, menge: 0 }],
        } as any),
      ]),
    );
    await el.updateComplete;
    const rows = [...el.shadowRoot.querySelectorAll("[data-row]")] as HTMLElement[];
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain("2 Stk.");
    rows[1].click();
    await el.updateComplete;
    (el.shadowRoot.querySelector("[data-remove]") as HTMLElement).click();
    await vi.waitFor(() => expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ service: "update_item", service_data: expect.objectContaining({ item_id: "s", chargen: expect.arrayContaining([{ mhd: null, menge: 1 }]) }) }),
    ));
  });
});

describe("mhd card options", () => {
  afterEach(() => (document.body.innerHTML = ""));

  it("gruppen limits the rows, titel replaces the heading; the visual editor offers both", async () => {
    const { mhdConfigForm } = await import("../src/config-forms");
    const { el, hass } = await mount("nachschub-mhd-card", { gruppen: ["tiefkühl"], titel: "Truhe", tage: 400 });
    const soon = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10);
    hass.sub(snap([
      item({ id: "a", name: "Gulasch", gruppe: "Tiefkühl", mhd: soon, chargen: [{ mhd: soon, menge: 2 }] } as any),
      item({ id: "b", name: "Milch", gruppe: "Kühl", mhd: soon, chargen: [{ mhd: soon, menge: 1 }] } as any),
    ]));
    await el.updateComplete;
    const text = el.shadowRoot.textContent;
    expect(text).toContain("Truhe");
    expect(text).toContain("Gulasch");
    expect(text).not.toContain("Milch");
    const names = JSON.stringify(mhdConfigForm().schema);
    for (const n of ["tage", "gruppen", "titel", "leer_anzeigen"]) expect(names).toContain(`"${n}"`);
    expect((customElements.get("nachschub-mhd-card") as any).getConfigForm).toBeTypeOf("function");
    expect((customElements.get("nachschub-einkaufen-card") as any).getConfigForm().schema.length).toBeGreaterThan(0);
    expect((customElements.get("nachschub-bestand-card") as any).getConfigForm().schema.length).toBeGreaterThan(0);
  });
});
