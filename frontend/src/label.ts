import qrcode from "qrcode-generator";
import { t } from "./i18n";
import { DEFAULT_SYMBOL, SYMBOL_PREFIX, SYMBOLS } from "./symbols";
import type { Item } from "./types";

/** Own labels for items without a barcode (loose goods, freezer bags, jars). */
export const LABEL_PREFIX = "NSB:";

export const labelCode = (id: string) => `${LABEL_PREFIX}${id}`;

/** Item id from a scanned label, null for anything else (EAN, GS1 ...). */
export function parseLabel(raw: string | undefined | null): string | null {
  const m = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((raw ?? "").trim());
  return m ? m[1] : null;
}

/** The item a label belongs to; labels of merged items lead to the target. */
export function findByLabel(items: Item[], id: string): Item | undefined {
  const live = items.filter((i) => i.status !== "archiviert");
  return live.find((i) => i.id === id) ?? live.find((i) => (i.alte_ids ?? []).includes(id)) ?? items.find((i) => i.id === id);
}

export function qrSvg(text: string): string {
  const q = qrcode(0, "M");
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function symbolHtml(sym: string | null | undefined): string {
  const s = sym ?? "";
  if (!s.startsWith(SYMBOL_PREFIX)) return esc(s || DEFAULT_SYMBOL);
  const body = SYMBOLS[s.slice(SYMBOL_PREFIX.length)];
  return body ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${body}</svg>` : DEFAULT_SYMBOL;
}

export type LabelFormat = "a4" | "small";

export interface LabelOptions {
  format: LabelFormat;
  count: number;
  /** printed as "eingefroren / abgefüllt: <date>" (ISO date), optional */
  datum?: string;
  lang: string;
}

/** 2 × 6 labels of 42 mm on A4, or one 50 × 25 mm label per page (label printers). */
export const SHEET_SIZE = 12;

/** One label as HTML (also used for the preview). */
export function labelHtml(item: Item, opts: Pick<LabelOptions, "datum" | "lang">): string {
  const sub = [item.gruppe, item.einheit].filter(Boolean).map((x) => esc(x!)).join(" · ");
  const date = opts.datum
    ? `<div class="d">${esc(t("label_date", opts.lang, { d: new Date(opts.datum + "T00:00:00").toLocaleDateString(opts.lang) }))}</div>`
    : "";
  return `<div class="lbl"><div class="qr">${qrSvg(labelCode(item.id))}</div><div class="txt">`
    + `<div class="sym">${symbolHtml(item.symbol)}</div><div class="nm">${esc(item.name)}</div>`
    + (sub ? `<div class="gr">${sub}</div>` : "") + date + `<div class="hint">Nachschub</div></div></div>`;
}

export const LABEL_CSS = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;

/** Complete print document. */
export function labelDocument(item: Item, opts: LabelOptions): string {
  const one = labelHtml(item, opts);
  const n = Math.max(1, Math.min(opts.format === "a4" ? SHEET_SIZE : 50, Math.round(opts.count)));
  const page = opts.format === "a4"
    ? `@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}`
    : `@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(item.name)}</title>`
    + `<style>html,body{margin:0;background:#fff}${LABEL_CSS}${page}</style></head>`
    + `<body><div class="${opts.format}">${one.repeat(n)}</div></body></html>`;
}

/**
 * Print through a hidden frame outside the card (the HA page itself must not be
 * printed). Falls back to a new tab where frames cannot print.
 */
export function printDocument(doc: string): void {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
  frame.onload = () => {
    const w = frame.contentWindow;
    try {
      w!.focus();
      w!.print();
    } catch {
      const url = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
      window.open(url, "_blank");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    }
    setTimeout(() => frame.remove(), 60_000);
  };
  frame.srcdoc = doc;
  document.body.appendChild(frame);
}
