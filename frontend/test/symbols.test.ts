import { afterEach, describe, expect, it } from "vitest";
import { render } from "lit";
import { DEFAULT_SYMBOL, GROUP_SYMBOLS, NAME_SYMBOLS, renderSymbol, SYMBOLS, SYMBOL_PREFIX } from "../src/symbols";
import { DEFAULT_SYMBOLS } from "../src/ui";

afterEach(() => (document.body.innerHTML = ""));

function draw(sym: string) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  render(renderSymbol(sym) as any, host);
  return host;
}

describe("symbols", () => {
  it("emoji stay text", () => {
    expect(renderSymbol("🥫")).toBe("🥫");
    expect(draw("🥫").textContent).toBe("🥫");
  });

  it("nachschub:<name> renders inline svg", () => {
    const h = draw("nachschub:dose");
    const svg = h.querySelector("svg");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 64 64");
    // children are checked in the E2E test (happy-dom does not render unsafeSVG content)
  });

  it("unknown name falls back to the default symbol", () => {
    expect(renderSymbol("nachschub:gibtsnicht")).toBe(DEFAULT_SYMBOL);
  });

  it("all symbols exist, are valid svg and offered by the picker", () => {
    expect(Object.keys(SYMBOLS).length).toBe(59);
    for (const k of Object.keys(SYMBOLS)) {
      const h = draw(SYMBOL_PREFIX + k);
      expect(h.querySelector("svg")).not.toBeNull();
      expect(DEFAULT_SYMBOLS).toContain(SYMBOL_PREFIX + k);
    }
  });

  it("group symbols point to existing symbols", () => {
    for (const s of Object.values(GROUP_SYMBOLS)) expect(SYMBOLS[s.slice(SYMBOL_PREFIX.length)]).toBeTruthy();
  });
});

describe("symbols chosen by name", () => {
  it("every rule points to an existing symbol", () => {
    expect(NAME_SYMBOLS.length).toBeGreaterThan(20);
    for (const [, n] of NAME_SYMBOLS) expect(SYMBOLS[n], n).toBeTruthy();
  });
});
