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
  brot:
    '<path d="M8 38C8 26 18 16 32 16s24 10 24 22v10a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#d98e3f"/><path d="M22 28l6 8M32 25l6 8M42 28l6 8" stroke="#f3c48a" stroke-width="3" stroke-linecap="round"/>',
  kaese:
    '<path d="M6 30 48 14l10 16z" fill="#ffee58"/><rect x="6" y="30" width="52" height="20" rx="2" fill="#fbc02d"/><circle cx="18" cy="40" r="3" fill="#f9a825"/><circle cx="34" cy="39" r="4" fill="#f9a825"/><circle cx="48" cy="42" r="3" fill="#f9a825"/><circle cx="40" cy="23" r="2" fill="#f9a825"/>',
  ei:
    '<path d="M10 34c0-12 10-20 22-20s24 6 22 20-8 18-22 18S10 46 10 34z" fill="#fff"/><circle cx="30" cy="34" r="10" fill="#ffb300"/><circle cx="27" cy="31" r="3" fill="#ffe082"/>',
  nudeln:
    '<path d="M14 34c4-8-2-12 2-18M26 34c4-8-2-14 2-22M38 34c4-8-2-12 2-18M50 34c3-6-1-10 1-14" stroke="#ffca28" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 32h52c0 14-10 24-26 24S6 46 6 32z" fill="#5c6bc0"/><rect x="6" y="30" width="52" height="4" rx="2" fill="#3949ab"/>',
  reis:
    '<path d="M10 36c0-12 10-18 22-18s22 6 22 18z" fill="#fff"/><circle cx="24" cy="30" r="1.8" fill="#cfd8dc"/><circle cx="34" cy="26" r="1.8" fill="#cfd8dc"/><circle cx="42" cy="32" r="1.8" fill="#cfd8dc"/><path d="M6 36h52c0 12-10 20-26 20S6 48 6 36z" fill="#e57373"/>',
  mehl:
    '<rect x="14" y="10" width="36" height="46" rx="4" fill="#f5f5f5"/><rect x="14" y="10" width="36" height="8" rx="3" fill="#bdbdbd"/><path d="M32 26v26" stroke="#c8a04a" stroke-width="2"/><ellipse cx="27" cy="31" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="37" cy="31" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="27" cy="40" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="37" cy="40" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="32" cy="23" rx="3" ry="5" fill="#e0b04c"/>',
  butter:
    '<path d="M8 30 20 18h38l-2 12z" fill="#fff59d"/><rect x="8" y="30" width="48" height="22" rx="3" fill="#ffe082"/><rect x="8" y="40" width="48" height="12" rx="3" fill="#cfd8dc"/>',
  apfel:
    '<path d="M32 20c-8-6-22-2-22 14 0 12 8 22 14 22 4 0 5-2 8-2s4 2 8 2c6 0 14-10 14-22 0-16-14-20-22-14z" fill="#e53935"/><rect x="30" y="8" width="4" height="12" rx="2" fill="#6d4c41"/><ellipse cx="42" cy="14" rx="8" ry="4" transform="rotate(-25 42 14)" fill="#43a047"/>',
  karotte:
    '<path d="M24 22h16l-6 36h-4z" fill="#fb8c00"/><path d="M27 32h6M28 42h5" stroke="#ef6c00" stroke-width="2" stroke-linecap="round"/><path d="M32 22C24 18 22 10 26 6c4 2 6 8 6 16zM32 22c0-8 2-14 6-16 2 6-2 12-6 16zM32 22V4" fill="#43a047" stroke="#43a047" stroke-width="2" stroke-linejoin="round"/>',
  tomate:
    '<circle cx="32" cy="36" r="20" fill="#e53935"/><ellipse cx="24" cy="28" rx="5" ry="3" transform="rotate(-35 24 28)" fill="#fff" opacity=".35"/><path d="M32 16l-8 5 6 1-2 6 4-3 4 3-2-6 6-1z" fill="#43a047"/>',
  fisch:
    '<path d="M44 32 60 20v24z" fill="#26c6da"/><ellipse cx="28" cy="32" rx="20" ry="13" fill="#4dd0e1"/><path d="M24 20c6 2 10 6 12 12" stroke="#00acc1" stroke-width="3" fill="none"/><circle cx="16" cy="29" r="3" fill="#fff"/><circle cx="15" cy="29" r="1.5" fill="#263238"/>',
  steak:
    '<path d="M10 30c0-10 12-16 24-14s20 8 20 20-10 18-24 16S10 42 10 30z" fill="#d84343" stroke="#ffcdd2" stroke-width="4"/><circle cx="40" cy="34" r="6" fill="#fff3e0"/><circle cx="40" cy="34" r="2.5" fill="#f5c6a5"/>',
  wurst:
    '<rect x="6" y="26" width="52" height="14" rx="7" transform="rotate(-20 32 33)" fill="#bf5b3a"/><path d="M20 38l4-8M30 35l4-8M40 31l4-8" stroke="#8d3b22" stroke-width="2.5" stroke-linecap="round"/>',
  joghurt:
    '<path d="M14 22h36l-4 34H18z" fill="#eceff1"/><polygon points="16,32 48,32 47,46 17,46" fill="#f48fb1"/><circle cx="32" cy="39" r="4" fill="#e91e63"/><rect x="12" y="14" width="40" height="9" rx="2" fill="#ec407a"/>',
  schokolade:
    '<rect x="10" y="12" width="44" height="44" rx="4" fill="#6d4c41"/><path d="M25 22v34M39 22v34M10 34h44M10 45h44" stroke="#4e342e" stroke-width="2"/><rect x="10" y="12" width="44" height="12" rx="3" fill="#ef5350"/>',
  kaffee:
    '<path d="M44 30h4a6 6 0 0 1 0 12h-6" stroke="#8d6e63" stroke-width="4" fill="none"/><path d="M12 26h32v14a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z" fill="#8d6e63"/><ellipse cx="28" cy="26" rx="16" ry="4" fill="#4e342e"/><ellipse cx="28" cy="57" rx="20" ry="4" fill="#bcaaa4"/><path d="M22 18c-3-4 3-6 0-10M32 18c-3-4 3-6 0-10" stroke="#b0bec5" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  banane:
    '<path d="M12 12c-2 24 12 42 44 38-2 4-8 8-18 8C16 58 4 40 8 14z" fill="#ffd54f"/><path d="M12 12c-2 24 12 42 44 38" stroke="#ffb300" stroke-width="2" fill="none"/><rect x="8" y="8" width="6" height="8" rx="2" fill="#6d4c41"/>',
  zwiebel:
    '<path d="M32 14c6 8 20 12 20 28 0 10-8 16-20 16S12 52 12 42c0-16 14-20 20-28z" fill="#ba68c8"/><path d="M32 18c-6 10-10 22-6 38M32 18c6 10 10 22 6 38" stroke="#e1bee7" stroke-width="2" fill="none"/><rect x="30" y="6" width="4" height="10" rx="2" fill="#8bc34a"/>',
  spuelmittel:
    '<rect x="24" y="6" width="16" height="6" rx="2" fill="#f9a825"/><path d="M28 12h8v6h-8z" fill="#fdd835"/><path d="M24 18h16l6 8v28a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V26z" fill="#66bb6a"/><rect x="20" y="32" width="24" height="14" rx="2" fill="#fff"/><circle cx="32" cy="39" r="4" fill="#fdd835"/>',
  kuechenrolle:
    '<rect x="14" y="14" width="36" height="42" rx="4" fill="#fff"/><rect x="14" y="14" width="36" height="6" fill="#e0e0e0"/><ellipse cx="32" cy="14" rx="18" ry="6" fill="#f5f5f5"/><ellipse cx="32" cy="14" rx="6" ry="2.5" fill="#bcaaa4"/><path d="M20 30h24M20 38h24M20 46h24" stroke="#90caf9" stroke-width="3" stroke-linecap="round"/>',
  klopapier:
    '<rect x="12" y="20" width="40" height="34" rx="6" fill="#fff"/><ellipse cx="32" cy="20" rx="20" ry="7" fill="#f5f5f5"/><ellipse cx="32" cy="20" rx="7" ry="3" fill="#bcaaa4"/><path d="M52 40c6 0 8 6 8 12" stroke="#e0e0e0" stroke-width="4" fill="none" stroke-linecap="round"/>',
  seife:
    '<rect x="8" y="26" width="48" height="26" rx="10" fill="#f48fb1"/><path d="M14 32h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><circle cx="46" cy="18" r="6" fill="#b3e5fc"/><circle cx="36" cy="12" r="4" fill="#e1f5fe"/><circle cx="54" cy="8" r="3" fill="#b3e5fc"/>',
  waschmittel:
    '<path d="M12 20h40l-3 36H15z" fill="#42a5f5"/><rect x="10" y="10" width="44" height="10" rx="3" fill="#1565c0"/><rect x="18" y="30" width="28" height="16" rx="3" fill="#fff"/><circle cx="32" cy="38" r="5" fill="#90caf9"/>',
  muellbeutel:
    '<path d="M20 14c0-6 8-6 12-2 4-4 12-4 12 2l-4 6H24z" fill="#455a64"/><path d="M18 22h28l6 30a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="#546e7a"/><path d="M26 22v36M38 22v36" stroke="#37474f" stroke-width="2" opacity=".5"/>',
  schwamm:
    '<rect x="10" y="26" width="44" height="24" rx="6" fill="#fdd835"/><rect x="10" y="40" width="44" height="10" rx="5" fill="#43a047"/><circle cx="20" cy="32" r="2" fill="#f9a825"/><circle cx="32" cy="30" r="2.5" fill="#f9a825"/><circle cx="43" cy="34" r="2" fill="#f9a825"/>',
  shampoo:
    '<rect x="26" y="4" width="12" height="8" rx="2" fill="#7e57c2"/><rect x="29" y="12" width="6" height="6" fill="#9575cd"/><rect x="18" y="18" width="28" height="40" rx="9" fill="#ab47bc"/><rect x="22" y="30" width="20" height="16" rx="3" fill="#fff"/><path d="M32 33c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z" fill="#ce93d8"/>',
  zahnpasta:
    '<path d="M12 36 46 24l4 12-34 12z" fill="#fff"/><path d="M12 36l34-12" stroke="#1e88e5" stroke-width="0"/><path d="M10 34 18 32 22 46 12 50z" fill="#1e88e5"/><rect x="46" y="20" width="10" height="16" rx="2" transform="rotate(-20 51 28)" fill="#e53935"/><path d="M22 36l22-8" stroke="#1e88e5" stroke-width="4" stroke-linecap="round"/>',
};

export const SYMBOL_PREFIX = "nachschub:";

/** Default symbol per group (prefill only). */
export const GROUP_SYMBOLS: Record<string, string> = {
  Konservendosen: "nachschub:dose",
  Milchprodukte: "nachschub:karton",
  Getränke: "nachschub:flasche",
  Trockenware: "nachschub:tuete",
  Butter: "nachschub:butter",
  "Fleisch & Wurst": "nachschub:steak",
  "Obst & Gemüse": "nachschub:apfel",
  Genuss: "nachschub:schokolade",
  Haushalt: "nachschub:spuelmittel",
  Drogerie: "nachschub:shampoo",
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
