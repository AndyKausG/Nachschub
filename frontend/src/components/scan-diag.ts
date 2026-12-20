import { css, html, LitElement } from "lit";
import { isValidEan } from "../format";
import { t } from "../i18n";
import { extractGtin, getLastScan, parseGs1, scanBarcode, scanEnv } from "../scan";
import { baseStyles } from "../styles";
import { uiStyles } from "../ui";

/** Expected EAN check digit for the digits before it ("" if not computable). */
export function expectedCheck(code: string): string {
  if (!/^\d{7,}$/.test(code)) return "";
  const d = [...code.slice(0, -1)].map(Number).reverse();
  const total = d.reduce((a, v, i) => a + v * (i % 2 === 0 ? 3 : 1), 0);
  return String((10 - (total % 10)) % 10);
}

/** Plain-text report about one scanned/typed code. Exported for tests. */
export function analyse(input: string): string[] {
  const gtin = extractGtin(input);
  const g = parseGs1(input);
  const lines0: string[] = gtin ? [`GS1-Daten erkannt → EAN ${gtin}`] : [];
  if (g?.mhd) lines0.push(`  MHD: ${g.mhd}`);
  if (g?.kg !== undefined) lines0.push(`  Gewicht: ${g.kg} kg`);
  if (g?.preis !== undefined) lines0.push(`  Preis: ${g.preis.toFixed(2)}`);
  if (g?.charge) lines0.push(`  Charge: ${g.charge}`);
  const code = gtin ?? input;
  const digits = /^\d+$/.test(code);
  const lines = [
    ...lines0,
    `Code: "${code}" (${code.length} Zeichen)`,
    `Nur Ziffern: ${digits ? "ja" : "nein"}`,
  ];
  if (digits) {
    lines.push(`Länge ${code.length}: ${[8, 12, 13, 14].includes(code.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`);
    lines.push(`Erstes Zeichen: ${code[0]}`);
    const exp = expectedCheck(code);
    lines.push(`Prüfziffer: ${code.slice(-1)} (erwartet ${exp}) → ${isValidEan(code) ? "gültig" : "UNGÜLTIG"}`);
    if (code.length === 13 && code[0] === "2") {
      lines.push(`Gewichtsware (Präfix 2): Artikelteil = ${code.slice(0, 7)}, Rest = ${code.slice(7)}`);
    }
  }
  return lines;
}

/** Hidden diagnosis: raw scanner output, how the code is read, what the lookup says. */
export class NachschubScanDiag extends LitElement {
  static properties = {
    api: { attribute: false },
    lang: {},
    _code: { state: true },
    _report: { state: true },
    _busy: { state: true },
  };
  declare api: any;
  declare lang: string;
  declare _code: string;
  declare _report: string;
  declare _busy: boolean;

  constructor() {
    super();
    this.lang = "de";
    this._code = "";
    this._report = "";
    this._busy = false;
  }

  private _env(): string[] {
    const e = scanEnv(this.api?.hass);
    const l = getLastScan();
    return [
      `Companion-App-Bus: ${e.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(e.hasBarCodeScanner)}, BarcodeDetector: ${e.barcodeDetector ? "ja" : "nein"}`,
      l ? `Letzter Scan ${l.at} (${l.via}): ${l.raw}` : "Noch kein Scan in dieser Sitzung.",
    ];
  }

  private async _scan() {
    const res = await scanBarcode(this.api?.hass, { title: t("diag", this.lang), description: t("diag_hint", this.lang) });
    if (res.status === "ok") {
      this._code = res.raw ?? res.code;
      await this._check();
    } else {
      this._report = [...this._env(), `Scan: ${res.status}`].join("\n");
    }
  }

  private async _check() {
    const typed = this._code.trim();
    const code = extractGtin(typed) ?? typed;
    this._busy = true;
    const lines = [...this._env(), "", ...analyse(typed)];
    if (code && isValidEan(code)) {
      try {
        const r = await this.api.lookupBarcode(code);
        lines.push("", "Abfrage: " + JSON.stringify(r));
      } catch (e) {
        lines.push("", "Abfrage-Fehler: " + (e instanceof Error ? e.message : String(e)));
      }
    } else if (code) {
      lines.push("", "Abfrage übersprungen (keine gültige EAN)");
    }
    this._report = lines.join("\n");
    this._busy = false;
  }

  private async _copy() {
    try {
      await navigator.clipboard.writeText(this._report);
    } catch {
      /* clipboard may be unavailable; the report stays selectable */
    }
  }

  render() {
    const lang = this.lang;
    return html`<div class="diag">
      <div class="top"><button class="btn" data-diag-close @click=${() => this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }))}>←</button>
        <b>${t("diag", lang)}</b></div>
      <div class="hint">${t("diag_hint", lang)}</div>
      <div class="row-actions">
        <button class="btn primary" data-diag-scan @click=${() => this._scan()}>${t("diag_scan", lang)}</button>
      </div>
      <input class="field" data-diag-input inputmode="numeric" autocomplete="off" .value=${this._code} placeholder="EAN"
        @input=${(e: Event) => (this._code = (e.target as HTMLInputElement).value)} />
      <div class="row-actions">
        <button class="btn" data-diag-check ?disabled=${this._busy} @click=${() => this._check()}>${t("diag_check", lang)}</button>
        <button class="btn" data-diag-copy @click=${() => this._copy()}>${t("diag_copy", lang)}</button>
      </div>
      <pre data-diag-report>${this._report || this._env().join("\n")}</pre>
    </div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      .diag {
        display: grid;
        gap: 10px;
      }
      .top {
        display: flex;
        gap: 12px;
        align-items: center;
        font-size: 18px;
      }
      .hint {
        font-size: 12px;
        color: var(--n-muted);
      }
      .field {
        font-size: 16px;
        padding: 12px;
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        background: var(--n-surface);
        color: var(--n-text);
      }
      pre {
        background: var(--n-surface);
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        padding: 12px;
        font-size: 12px;
        white-space: pre-wrap;
        word-break: break-all;
        user-select: text;
        -webkit-user-select: text;
        margin: 0;
      }
    `,
  ];
}
customElements.define("nachschub-scan-diag", NachschubScanDiag);
