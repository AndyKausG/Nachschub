import { html, type TemplateResult } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";

/** Own flat symbols (viewBox 64x64, fixed palette, no external files). Stored as `nachschub:<name>`. */
export const SYMBOLS: Record<string, string> = {
  dose:
    '<rect x="16" y="14" width="32" height="38" rx="4" fill="#cfd8dc"/><rect x="16" y="26" width="32" height="14" fill="#e53935"/>' +
    '<rect x="14" y="10" width="36" height="6" rx="3" fill="#90a4ae"/><rect x="14" y="50" width="36" height="6" rx="3" fill="#90a4ae"/>' +
    '<circle cx="32" cy="33" r="4" fill="#fff"/>',
  glas:
    '<rect x="14" y="20" width="36" height="38" rx="9" fill="#ffe0b2"/><rect x="14" y="30" width="36" height="28" rx="9" fill="#c62828"/>' +
    '<rect x="18" y="8" width="28" height="12" rx="3" fill="#f9a825"/><rect x="21" y="36" width="22" height="14" rx="3" fill="#fff"/>',
  tetrapack:
    '<rect x="14" y="8" width="36" height="7" rx="2" fill="#b0bec5"/><rect x="17" y="15" width="30" height="42" rx="2" fill="#26a69a"/>' +
    '<path d="M32 26c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12z" fill="#fff"/>',
  karton:
    '<path d="M14 24 32 8l18 16z" fill="#ef5350"/><rect x="14" y="24" width="36" height="34" rx="2" fill="#e3f2fd"/>' +
    '<rect x="14" y="34" width="36" height="10" fill="#42a5f5"/><rect x="27" y="5" width="10" height="7" rx="2" fill="#1565c0"/>',
  flasche:
    '<rect x="27" y="4" width="10" height="7" rx="2" fill="#1565c0"/><rect x="26" y="11" width="12" height="9" fill="#81d4fa"/>' +
    '<path d="M26 20h12l8 11v24a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V31z" fill="#4fc3f7"/><rect x="20" y="36" width="24" height="12" rx="2" fill="#fff"/>',
  tuete:
    '<path d="M16 10h32l4 44H12z" fill="#ffcc80"/><path d="M16 10h32v8l-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3z" fill="#ffa726"/>' +
    '<circle cx="32" cy="38" r="10" fill="#fff"/><path d="M32 31v14M28 35l4-4 4 4M28 40l4-4 4 4" stroke="#ffa726" stroke-width="2" fill="none"/>',
  ketchup:
    '<path d="M28 22h8l-2-12h-4z" fill="#fff"/><rect x="29" y="4" width="6" height="8" rx="2" fill="#fdd835"/>' +
    '<rect x="20" y="22" width="24" height="36" rx="9" fill="#e53935"/><rect x="23" y="34" width="18" height="16" rx="3" fill="#fff"/>' +
    '<circle cx="32" cy="42" r="4" fill="#e53935"/>',
  eierkarton:
    '<ellipse cx="20" cy="29" rx="8" ry="11" fill="#fff3e0"/><ellipse cx="44" cy="29" rx="8" ry="11" fill="#ffe0b2"/>' +
    '<path d="M8 36h24l-4 18H12zM32 36h24l-4 18H36z" fill="#a1887f"/>',
};

export const SYMBOL_PREFIX = "nachschub:";

/** Default symbol per group (prefill only). */
export const GROUP_SYMBOLS: Record<string, string> = {
  Konservendosen: "nachschub:dose",
  Milchprodukte: "nachschub:karton",
  Getränke: "nachschub:flasche",
  Trockenware: "nachschub:tuete",
};

export const DEFAULT_SYMBOL = "📦";

/** Emoji/text as is; `nachschub:<name>` as inline SVG (unknown name -> default). */
export function renderSymbol(sym: string | null | undefined): TemplateResult | string {
  const s = sym ?? "";
  if (!s.startsWith(SYMBOL_PREFIX)) return s;
  const body = SYMBOLS[s.slice(SYMBOL_PREFIX.length)];
  if (!body) return DEFAULT_SYMBOL;
  return html`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${unsafeSVG(body)}</svg>`;
}
