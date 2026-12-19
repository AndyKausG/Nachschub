import { css, html, LitElement } from "lit";
import { t } from "../i18n";
import { baseStyles } from "../styles";
import type { Item } from "../types";

/** Form to create an item. Optional prefill (name, ean) is used by the scan flow. */
export class NachschubArtikelForm extends LitElement {
  static properties = {
    api: { attribute: false },
    groups: { attribute: false },
    lang: {},
    prefill: { attribute: false },
    hint: {},
    _name: { state: true },
    _symbol: { state: true },
    _gruppe: { state: true },
    _soll: { state: true },
    _err: { state: true },
    _busy: { state: true },
  };
  declare api: any;
  declare groups: string[];
  declare lang: string;
  declare prefill?: { name?: string; ean?: string | null };
  declare hint?: string;
  declare _name: string;
  declare _symbol: string;
  declare _gruppe: string;
  declare _soll: string;
  declare _err: string;
  declare _busy: boolean;

  constructor() {
    super();
    this.groups = [];
    this._name = "";
    this._symbol = "📦";
    this._gruppe = "";
    this._soll = "1";
    this._err = "";
    this._busy = false;
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has("prefill") && this.prefill?.name && !this._name) {
      this._name = this.prefill.name;
    }
  }

  private _valid() {
    return this._name.trim() !== "" && /^\d+$/.test(this._soll.trim()) && Number(this._soll) >= 1;
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private async _save() {
    if (!this._valid() || this._busy) return;
    this._busy = true;
    try {
      const item: Item = await this.api.addItem({
        name: this._name.trim(),
        symbol: this._symbol.trim() || "📦",
        ...(this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {}),
        soll: Number(this._soll),
        ...(this.prefill?.ean ? { ean: this.prefill.ean } : {}),
      });
      this.dispatchEvent(new CustomEvent("saved", { bubbles: true, composed: true, detail: item }));
      this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    } finally {
      this._busy = false;
    }
  }

  private _bind(field: "_name" | "_symbol" | "_gruppe" | "_soll") {
    return (e: Event) => (this[field] = (e.target as HTMLInputElement).value);
  }

  render() {
    const lang = this.lang;
    return html`<div class="form">
      <h2>${t("add_item", lang)}</h2>
      <div class="hint">${this.hint ?? ""}</div>
      <label>${t("name", lang)}
        <input data-field="name" .value=${this._name} @input=${this._bind("_name")} /></label>
      <label>${t("symbol", lang)}
        <input data-field="symbol" .value=${this._symbol} @input=${this._bind("_symbol")} /></label>
      <label>${t("group", lang)}
        <input data-field="gruppe" list="groups" .value=${this._gruppe} @input=${this._bind("_gruppe")} /></label>
      <datalist id="groups">${(this.groups ?? []).map((g) => html`<option value=${g}></option>`)}</datalist>
      <label>${t("target", lang)}
        <input data-field="soll" inputmode="numeric" .value=${this._soll} @input=${this._bind("_soll")} /></label>
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
        <button data-save class="primary" ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${t("save", lang)}</button>
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    css`
      .form {
        background: #fff;
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 8px;
      }
      h2 {
        margin: 0;
      }
      label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: #3f4a45;
      }
      input {
        font-size: 18px;
        padding: 10px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
      }
      .hint {
        color: #3f4a45;
        font-size: 13px;
      }
      .err {
        color: var(--n-red);
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 12px;
        padding: 12px 18px;
        font-size: 16px;
      }
      button.primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
      }
      button[disabled] {
        opacity: 0.4;
      }
    `,
  ];
}
customElements.define("nachschub-artikel-form", NachschubArtikelForm);
