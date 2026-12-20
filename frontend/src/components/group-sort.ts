import { css, html, LitElement, nothing } from "lit";
import { t } from "../i18n";
import { baseStyles } from "../styles";
import { uiStyles } from "../ui";

export interface GroupSuggestion {
  id: string;
  name: string;
  gruppe: string | null;
  vorschlag: string | null;
  quelle: "ean" | "name" | null;
}

/** Standard groups offered while sorting (same names as the backend rules). */
export const STANDARD_GROUPS = [
  "Brot & Backwaren",
  "Butter",
  "Fleisch & Wurst",
  "Genuss",
  "Getränke",
  "Haushalt",
  "Konservendosen",
  "Milchprodukte",
  "Obst & Gemüse",
  "Saucen & Gewürze",
  "Tiefkühl",
  "Trockenware",
];

interface Row extends GroupSuggestion {
  ziel: string;
  an: boolean;
}

/** Re-group all items at once: suggestions to check, then one tap applies them. */
export class NachschubGroupSort extends LitElement {
  static properties = {
    api: { attribute: false },
    lang: {},
    _rows: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _done: { state: true },
  };
  declare api: any;
  declare lang: string;
  declare _rows: Row[] | undefined;
  declare _busy: boolean;
  declare _error: string;
  declare _done: number;

  constructor() {
    super();
    this.lang = "de";
    this._busy = false;
    this._error = "";
    this._done = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._rows) void this._load();
  }

  private async _load() {
    this._busy = true;
    try {
      const list: GroupSuggestion[] = await this.api.suggestGroups();
      this._rows = list
        .map((s) => ({ ...s, ziel: s.vorschlag ?? "", an: !!s.vorschlag && s.vorschlag !== s.gruppe }))
        .sort((a, b) => a.name.localeCompare(b.name));
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    } finally {
      this._busy = false;
    }
  }

  private _set(id: string, patch: Partial<Row>) {
    this._rows = this._rows!.map((r) => (r.id === id ? { ...r, ...patch } : r));
  }

  private _changes(): Row[] {
    return (this._rows ?? []).filter((r) => r.an && r.ziel.trim() && r.ziel.trim() !== r.gruppe);
  }

  private async _apply() {
    const todo = this._changes();
    this._busy = true;
    this._done = 0;
    try {
      for (const r of todo) {
        await this.api.updateItem(r.id, { gruppe: r.ziel.trim() });
        this._done += 1;
      }
      this.dispatchEvent(new CustomEvent("close", { detail: { n: todo.length }, bubbles: true, composed: true }));
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    } finally {
      this._busy = false;
    }
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { detail: { n: 0 }, bubbles: true, composed: true }));
  }

  private _row(r: Row) {
    const lang = this.lang;
    return html`<label class="row ${r.an ? "on" : ""}" data-group-row=${r.id}>
      <input type="checkbox" .checked=${r.an} @change=${(e: Event) => this._set(r.id, { an: (e.target as HTMLInputElement).checked })} />
      <div class="txt">
        <div class="nm">${r.name}</div>
        <div class="sub">${r.gruppe ?? t("no_group", lang)} →
          ${r.quelle ? html`<span class="src">${t(r.quelle === "ean" ? "group_src_ean" : "group_src_name", lang)}</span>` : nothing}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${r.ziel} placeholder=${t("group_none_found", lang)}
        @input=${(e: Event) => { const v = (e.target as HTMLInputElement).value; this._set(r.id, { ziel: v, an: v.trim() !== "" && v.trim() !== r.gruppe }); }} />
    </label>`;
  }

  render() {
    const lang = this.lang;
    const rows = this._rows ?? [];
    const open = rows.filter((r) => r.vorschlag !== r.gruppe || !r.vorschlag);
    const fine = rows.filter((r) => r.vorschlag && r.vorschlag === r.gruppe);
    const n = this._changes().length;
    const groups = [...new Set([...STANDARD_GROUPS, ...rows.map((r) => r.gruppe).filter((g): g is string => !!g)])].sort();
    return html`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${t("group_sort", lang)}</b></div>
      <div class="hint">${t("group_sort_hint", lang)}</div>
      ${this._error ? html`<div class="err">${this._error}</div>` : nothing}
      ${!this._rows && this._busy ? html`<div class="hint" data-group-loading>${t("group_loading", lang)}</div>` : nothing}
      <datalist id="nachschub-groups">${groups.map((g) => html`<option value=${g}></option>`)}</datalist>
      <div class="list">${open.map((r) => this._row(r))}</div>
      ${fine.length ? html`<div class="hint" data-group-fine>${t("group_fine", lang, { n: fine.length })}</div>` : nothing}
      ${this._rows
        ? html`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || n === 0} @click=${() => this._apply()}>
            ${this._busy && n ? `${this._done} / ${n}` : t("group_apply", lang, { n })}</button>`
        : nothing}
    </div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      .sort {
        display: grid;
        gap: 10px;
        container-type: inline-size;
      }
      .top {
        display: flex;
        gap: 12px;
        align-items: center;
        font-size: 18px;
      }
      .hint {
        font-size: 13px;
        color: var(--n-muted);
      }
      .err {
        color: var(--n-red-text);
        background: var(--n-red-bg);
        padding: 8px 12px;
        border-radius: 10px;
      }
      .list {
        display: grid;
        gap: 8px;
      }
      .row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.1fr);
        gap: 10px;
        align-items: center;
        padding: 8px 10px;
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        background: var(--n-surface);
      }
      .row.on {
        border-color: color-mix(in srgb, var(--n-green) 45%, var(--n-surface));
        background: var(--n-green-bg);
      }
      .row input[type="checkbox"] {
        width: 22px;
        height: 22px;
        accent-color: var(--n-green);
      }
      .nm {
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sub {
        font-size: 12px;
        color: var(--n-muted);
      }
      .src {
        opacity: 0.8;
      }
      .field {
        font-size: 16px;
        padding: 10px;
        border: 1.5px solid var(--n-line);
        border-radius: 10px;
        background: var(--n-surface);
        color: var(--n-text);
        min-width: 0;
      }
      .apply {
        position: sticky;
        bottom: 8px;
      }
      @container (max-width: 520px) {
        .row {
          grid-template-columns: auto minmax(0, 1fr);
        }
        .ziel {
          grid-column: 2;
        }
      }
    `,
  ];
}
if (!customElements.get("nachschub-group-sort")) customElements.define("nachschub-group-sort", NachschubGroupSort);
