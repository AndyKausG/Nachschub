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
  // popular product types (neutral pictograms, no brand logos or trade dress)
  nussnougat:
    '<rect x="18" y="6" width="28" height="9" rx="3" fill="#eceff1"/><rect x="14" y="15" width="36" height="43" rx="8" fill="#6d4c41"/>' +
    '<rect x="14" y="27" width="36" height="20" fill="#fff8e1"/><ellipse cx="28" cy="37" rx="5" ry="6" fill="#a1662f"/><path d="M28 31c-2-3 0-6 3-6" stroke="#5d4037" stroke-width="2" fill="none"/>' +
    '<path d="M36 41c4-6 8-6 10-3" stroke="#6d4c41" stroke-width="3" fill="none" stroke-linecap="round"/>',
  cola:
    '<rect x="27" y="3" width="10" height="6" rx="2" fill="#9e9e9e"/><path d="M27 9h10v6l6 9v30a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V24l6-9z" fill="#3e2723"/>' +
    '<path d="M21 30h22v12H21z" fill="#eceff1"/><path d="M25 36h14" stroke="#90a4ae" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="29" cy="50" r="1.6" fill="#8d6e63"/><circle cx="35" cy="47" r="1.3" fill="#8d6e63"/><circle cx="33" cy="53" r="1.1" fill="#8d6e63"/>',
  limodose:
    '<rect x="20" y="8" width="24" height="5" rx="2" fill="#b0bec5"/><path d="M19 13h26v40a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5z" fill="#ff9800"/>' +
    '<path d="M19 22h26v8H19z" fill="#ffe0b2"/><circle cx="27" cy="40" r="3" fill="#fff3e0"/><circle cx="36" cy="45" r="2.2" fill="#fff3e0"/><circle cx="31" cy="49" r="1.6" fill="#fff3e0"/>',
  bier:
    '<rect x="27" y="3" width="10" height="5" rx="1.5" fill="#fbc02d"/><rect x="28" y="8" width="8" height="12" fill="#6d4c41"/>' +
    '<path d="M28 20h8l5 9v26a3 3 0 0 1-3 3H26a3 3 0 0 1-3-3V29z" fill="#795548"/><ellipse cx="32" cy="41" rx="8" ry="7" fill="#fff8e1"/><path d="M28 41h8" stroke="#a1887f" stroke-width="2"/>',
  wein:
    '<rect x="28" y="3" width="8" height="10" rx="1.5" fill="#880e4f"/><path d="M28 13h8v6c6 3 8 7 8 12v24a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V31c0-5 2-9 8-12z" fill="#4a148c"/>' +
    '<rect x="22" y="34" width="20" height="14" rx="2" fill="#f3e5f5"/><path d="M28 39c2 3 6 3 8 0" stroke="#7b1fa2" stroke-width="2" fill="none"/>',
  senf:
    '<path d="M24 10h16l4 40H20z" fill="#fdd835"/><rect x="20" y="50" width="24" height="5" rx="1" fill="#f9a825"/><path d="M28 4h8l2 6H26z" fill="#fff"/>' +
    '<rect x="23" y="22" width="18" height="14" rx="2" fill="#fff"/><circle cx="32" cy="29" r="4" fill="#f9a825"/>',
  mayo:
    '<path d="M24 10h16l4 40H20z" fill="#fffde7"/><rect x="20" y="50" width="24" height="5" rx="1" fill="#e0e0e0"/><path d="M28 4h8l2 6H26z" fill="#1e88e5"/>' +
    '<rect x="23" y="22" width="18" height="14" rx="2" fill="#1e88e5"/><ellipse cx="32" cy="29" rx="5" ry="3.5" fill="#fff59d"/>',
  muesli:
    '<rect x="14" y="8" width="36" height="50" rx="3" fill="#ffb74d"/><rect x="14" y="8" width="36" height="9" rx="3" fill="#ef6c00"/>' +
    '<path d="M20 34h24c0 10-5 16-12 16s-12-6-12-16z" fill="#fff"/><circle cx="26" cy="32" r="3" fill="#d7a35c"/><circle cx="32" cy="30" r="3" fill="#e57373"/><circle cx="38" cy="32" r="3" fill="#d7a35c"/><circle cx="31" cy="35" r="2.5" fill="#c58b3e"/>',
  toast:
    '<path d="M14 26c-6-2-6-14 4-16h28c10 2 10 14 4 16v28a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#e0a05a"/>' +
    '<path d="M18 27c-3-1-3-11 3-12h22c6 1 6 11 3 12v25H18z" fill="#fff3d6"/>',
  gummibaer:
    '<circle cx="24" cy="14" r="5" fill="#e53935"/><circle cx="40" cy="14" r="5" fill="#e53935"/><circle cx="32" cy="22" r="11" fill="#e53935"/>' +
    '<ellipse cx="32" cy="43" rx="13" ry="15" fill="#e53935"/><circle cx="20" cy="38" r="5" fill="#e53935"/><circle cx="44" cy="38" r="5" fill="#e53935"/>' +
    '<circle cx="23" cy="56" r="5" fill="#e53935"/><circle cx="41" cy="56" r="5" fill="#e53935"/><ellipse cx="27" cy="36" rx="3" ry="5" fill="#fff" opacity=".35"/>',
  chips:
    '<path d="M14 8h36l-3 8 3 6-2 30 2 6H14l2-6-2-30 3-6z" fill="#fbc02d"/><path d="M14 8l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4" stroke="#f57f17" stroke-width="2" fill="none"/>' +
    '<ellipse cx="28" cy="36" rx="9" ry="7" transform="rotate(-20 28 36)" fill="#ffe082"/><ellipse cx="38" cy="42" rx="8" ry="6" transform="rotate(25 38 42)" fill="#ffecb3"/>',
  chipsrolle:
    '<rect x="20" y="6" width="24" height="6" rx="3" fill="#9e9e9e"/><rect x="20" y="10" width="24" height="48" rx="4" fill="#43a047"/>' +
    '<rect x="20" y="24" width="24" height="18" fill="#c8e6c9"/><ellipse cx="32" cy="33" rx="8" ry="5" fill="#fbc02d"/><ellipse cx="32" cy="33" rx="8" ry="5" fill="none" stroke="#f57f17" stroke-width="1"/>',
  kekse:
    '<circle cx="24" cy="38" r="14" fill="#d7a35c"/><circle cx="20" cy="34" r="2" fill="#5d4037"/><circle cx="28" cy="42" r="2" fill="#5d4037"/><circle cx="24" cy="46" r="1.6" fill="#5d4037"/>' +
    '<rect x="32" y="14" width="24" height="18" rx="3" fill="#f0c27b"/><path d="M36 18v10M41 18v10M46 18v10M51 18v10" stroke="#d7a35c" stroke-width="2"/>',
  tee:
    '<path d="M46 30h4a6 6 0 0 1 0 12h-5" stroke="#1e88e5" stroke-width="4" fill="none"/><path d="M10 26h36v14a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14z" fill="#42a5f5"/>' +
    '<ellipse cx="28" cy="27" rx="16" ry="3" fill="#bf7a3a"/><path d="M36 27V12" stroke="#9e9e9e" stroke-width="1.5"/><rect x="31" y="4" width="10" height="9" rx="1" fill="#66bb6a"/>' +
    '<path d="M14 58h28" stroke="#1e88e5" stroke-width="3" stroke-linecap="round"/>',
  kapsel:
    '<path d="M18 22h28l-6 24H24z" fill="#8d6e63"/><ellipse cx="32" cy="22" rx="16" ry="5" fill="#bcaaa4"/><ellipse cx="32" cy="22" rx="11" ry="3" fill="#d7ccc8"/>' +
    '<path d="M24 46h16v4a8 3 0 0 1-16 0z" fill="#6d4c41"/>',
  pizza:
    '<circle cx="32" cy="32" r="24" fill="#e0a05a"/><circle cx="32" cy="32" r="19" fill="#e53935"/><path d="M18 26c4 2 8 0 10 4s6 4 10 2 8 2 8 6" stroke="#fff59d" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="24" cy="38" r="3.5" fill="#8e2a1f"/><circle cx="38" cy="24" r="3.5" fill="#8e2a1f"/><circle cx="40" cy="42" r="3.5" fill="#8e2a1f"/><path d="M28 22l2 2M44 34l-2 2" stroke="#43a047" stroke-width="2.5" stroke-linecap="round"/>',
  fischstaebchen:
    '<rect x="8" y="14" width="40" height="10" rx="3" fill="#f0a830" transform="rotate(-8 28 19)"/><rect x="14" y="28" width="40" height="10" rx="3" fill="#e69520"/>' +
    '<rect x="10" y="42" width="40" height="10" rx="3" fill="#f0a830" transform="rotate(6 30 47)"/><circle cx="20" cy="33" r="1.2" fill="#b86e10"/><circle cx="34" cy="31" r="1.2" fill="#b86e10"/><circle cx="44" cy="35" r="1.2" fill="#b86e10"/>',
  bruehe:
    '<path d="M12 28 32 18l20 10-20 10z" fill="#ffd54f"/><path d="M12 28v14l20 10V38z" fill="#ffb300"/><path d="M52 28v14L32 52V38z" fill="#ff8f00"/>' +
    '<path d="M22 31l10 5 10-5" stroke="#fff8e1" stroke-width="2" fill="none"/>',
  eis:
    '<path d="M20 30h24L32 60z" fill="#d7a35c"/><path d="M24 36l12 12M28 32l12 12M40 36 28 48" stroke="#b07c3a" stroke-width="1.5"/>' +
    '<circle cx="26" cy="24" r="9" fill="#f8bbd0"/><circle cx="38" cy="24" r="9" fill="#fff3e0"/><circle cx="32" cy="14" r="9" fill="#795548"/>',
  frischkaese:
    '<path d="M10 30h44l-4 24H14z" fill="#64b5f6"/><rect x="8" y="24" width="48" height="8" rx="3" fill="#1e88e5"/>' +
    '<path d="M20 22c3-7 21-7 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="18" y="37" width="28" height="10" rx="2" fill="#fff"/><path d="M24 42h16" stroke="#90caf9" stroke-width="3" stroke-linecap="round"/>',
  tabs:
    '<rect x="12" y="20" width="22" height="16" rx="3" fill="#e3f2fd"/><rect x="12" y="28" width="22" height="8" rx="3" fill="#1e88e5"/><circle cx="23" cy="28" r="3.5" fill="#e53935"/>' +
    '<rect x="30" y="34" width="22" height="16" rx="3" fill="#e3f2fd"/><rect x="30" y="42" width="22" height="8" rx="3" fill="#43a047"/><circle cx="41" cy="42" r="3.5" fill="#e53935"/>',
  taschentuecher:
    '<rect x="10" y="28" width="44" height="26" rx="4" fill="#4fc3f7"/><rect x="10" y="44" width="44" height="10" rx="4" fill="#0288d1"/><ellipse cx="32" cy="32" rx="10" ry="3" fill="#01579b"/>' +
    '<path d="M24 32c0-10 4-18 8-21 4 3 8 11 8 21z" fill="#fff" stroke="#90a4ae" stroke-width="1.5" stroke-linejoin="round"/>',
  deo:
    '<rect x="24" y="4" width="16" height="10" rx="4" fill="#90a4ae"/><rect x="22" y="14" width="20" height="44" rx="6" fill="#26c6da"/>' +
    '<rect x="22" y="28" width="20" height="14" fill="#fff"/><path d="M28 35h8" stroke="#00838f" stroke-width="3" stroke-linecap="round"/>',
  tierfutter:
    '<path d="M8 40h48l-4 14H12z" fill="#8d6e63"/><ellipse cx="32" cy="40" rx="24" ry="5" fill="#a1887f"/><ellipse cx="32" cy="38" rx="18" ry="3.5" fill="#6d4c41"/>' +
    '<ellipse cx="32" cy="24" rx="6" ry="5" fill="#ff8a65"/><circle cx="22" cy="16" r="3.5" fill="#ff8a65"/><circle cx="29" cy="11" r="3.5" fill="#ff8a65"/><circle cx="36" cy="11" r="3.5" fill="#ff8a65"/><circle cx="42" cy="16" r="3.5" fill="#ff8a65"/>',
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

/**
 * Symbol by name, brand or category words (brands only as keywords, the
 * pictograms are neutral). Most specific rules first; null = no idea.
 */
export const NAME_SYMBOLS: Array<[RegExp, string]> = [
  [/nutella|nusspli|nudossi|nuss.?nougat|schoko.?creme|haselnuss.?creme|brotaufstrich/, "nussnougat"],
  [/fischstaebchen|fish.?fingers|iglo|kaeptn/, "fischstaebchen"],
  [/pizza|ristorante|wagner|flammkuchen/, "pizza"],
  [/ketchup|heinz|develey|curry.?gewuerz/, "ketchup"],
  [/mayo|remoulade|aioli/, "mayo"],
  [/senf|loewensenf|thomy|mostrich/, "senf"],
  [/kapsel|nespresso|dolce.?gusto|tassimo|kaffeepads|senseo/, "kapsel"],
  [/kaffee|espresso|jacobs|tchibo|dallmayr|lavazza|crema/, "kaffee"],
  [/\btee\b|teebeutel|kraeutertee|teekanne|messmer|pfefferminz|kamille|rooibos|earl.?grey/, "tee"],
  [/muesli|cornflakes|kellogg|haferflocken|knusper|granola|cerealien|froot|smacks/, "muesli"],
  [/toast|sandwich/, "toast"],
  [/haribo|gummibaer|fruchtgummi|goldbaer|katjes|lakritz/, "gummibaer"],
  [/pringles/, "chipsrolle"],
  [/chips|funny.?frisch|\bchio\b|lorenz|crunchips|tortilla.?chips|nachos|flips/, "chips"],
  [/keks|leibniz|prinzen.?rolle|butterkeks|cookies|oreo|waffeln|bahlsen/, "kekse"],
  [/\beis\b|eiscreme|magnum|langnese|cornetto|schoeller|ben.?jerry/, "eis"],
  [/schokolade|milka|ritter.?sport|lindt|kinder.?(?:riegel|schokolade|country|bueno|pingui)|schokoriegel|snickers|twix|mars\b|kitkat/, "schokolade"],
  [/frischkaese|philadelphia|exquisa|buko|almette/, "frischkaese"],
  [/bruehe|bouillon|maggi|knorr|bruehwuerfel|\bfond\b/, "bruehe"],
  [/cola|pepsi|\bafri\b|fritz.?kola/, "cola"],
  [/fanta|sprite|mezzo|red.?bull|energy|limo|limonade|spezi|schorle|eistee|bionade|club.?mate/, "limodose"],
  [/\bbier\b|pils|weizenbier|hefeweizen|weissbier|helles|radler|alster|\bbeck|krombacher|warsteiner|bitburger|paulaner|augustiner|erdinger/, "bier"],
  [/\bwein\b|rotwein|weisswein|\brose\b|riesling|sekt|prosecco|merlot|grauburgunder/, "wein"],
  [/spuelmaschin|tabs|finish|somat|klarspueler/, "tabs"],
  [/taschentuch|taschentuecher|tempo|kleenex|zewa.?softis/, "taschentuecher"],
  [/\bdeo\b|deodorant|rexona|\baxe\b|antitranspirant/, "deo"],
  [/katzenfutter|hundefutter|whiskas|felix|sheba|pedigree|frolic|tierfutter|leckerli/, "tierfutter"],
  [/zahnpasta|zahncreme|elmex|blend.?a.?med|colgate|sensodyne/, "zahnpasta"],
];

/** Lower case, umlauts spelled out ("Löwensenf" -> "loewensenf"). */
const plain = (s: string): string =>
  s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function symbolForName(...texts: Array<string | null | undefined>): string | null {
  const s = plain(texts.filter(Boolean).join(" "));
  if (!s.trim()) return null;
  const hit = NAME_SYMBOLS.find(([re]) => re.test(s));
  return hit ? SYMBOL_PREFIX + hit[1] : null;
}
