import { afterEach, describe, expect, it, vi } from "vitest";
import "../src/components/scan-diag";
import { analyse, expectedCheck } from "../src/components/scan-diag";

const q = (el: any, sel: string) => el.shadowRoot.querySelector(sel) as HTMLElement;
afterEach(() => (document.body.innerHTML = ""));

describe("scan diagnosis", () => {
  it("expectedCheck computes the EAN check digit", () => {
    expect(expectedCheck("4012345678901")).toBe("1");
    expect(expectedCheck("4012345678900")).toBe("1");
    expect(expectedCheck("abc")).toBe("");
  });

  it("analyse: valid EAN, invalid check digit, non-digits, weighed goods", () => {
    expect(analyse("4012345678901").join("\n")).toContain("→ gültig");
    expect(analyse("4012345678900").join("\n")).toContain("UNGÜLTIG");
    expect(analyse("]C1012345").join("\n")).toContain("Nur Ziffern: nein");
    const w = analyse("2244448007407").join("\n");
    expect(w).toContain("Artikelteil = 2244448");
    expect(w).toContain("Rest = 007407");
  });

  it("analyse unwraps a GS1 link first", () => {
    const out = analyse("https://kauf.land/t1?01=4306528140072&10=0057642242#f").join("\n");
    expect(out).toContain("GS1-Link/QR erkannt");
    expect(out).toContain("→ gültig");
  });

  it("check button shows the lookup answer; invalid codes skip the lookup", async () => {
    const api = { hass: {}, lookupBarcode: vi.fn().mockResolvedValue({ known_item_id: null, variable: true, ean: "2244448" }) };
    const el: any = document.createElement("nachschub-scan-diag");
    el.api = api;
    document.body.appendChild(el);
    await el.updateComplete;
    el._code = "2244448007407";
    q(el, "[data-diag-check]").click();
    await vi.waitFor(() => expect(q(el, "[data-diag-report]").textContent).toContain("Abfrage:"));
    expect(api.lookupBarcode).toHaveBeenCalledWith("2244448007407");
    el._code = "123";
    q(el, "[data-diag-check]").click();
    await vi.waitFor(() => expect(q(el, "[data-diag-report]").textContent).toContain("übersprungen"));
    expect(api.lookupBarcode).toHaveBeenCalledTimes(1);
  });
});
