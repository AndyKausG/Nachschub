import { css, html, LitElement } from "lit";
import { t } from "../i18n";
import { baseStyles } from "../styles";
import type { Item, Status } from "../types";

type Action =
  | "set_stock"
  | "consume_many"
  | "target"
  | "threshold"
  | "group"
  | "name_symbol";

const ENTRIES: Action[] = [
  "set_stock",
  "consume_many",
  "target",
  "threshold",
  "group",
  "name_symbol",
];

/** Long-press menu of an item: edits, pause, archive. */
export class NachschubItemMenu extends LitElement {
  static properties = {
    item: { attribute: false },
    api: { attribute: false },
    groups: { attribute: false },
    lang: {},
    _mode: { state: true },
    _v1: { state: true },
    _v2: { state: true },
    _busy: { state: true },
    _err: { state: true },
  };
  declare item: Item;
  declare api: any;
  declare groups: string[];
  declare lang: string;
  declare _mode: Action | "";
  declare _v1: string;
  declare _v2: string;
  declare _busy: boolean;
  declare _err: string;

  constructor() {
    super();
    this._mode = "";
    this._v1 = "";
    this._v2 = "";
    this._busy = false;
    this._err = "";
    this.groups = [];
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private _open(a: Action) {
    const i = this.item;
    this._mode = a;
    this._err = "";
    this._v1 = {
      set_stock: String(i.bestand),
      consume_many: "2",
      target: String(i.soll),
      threshold: String(i.schwelle),
      group: i.gruppe ?? "",
      name_symbol: i.name,
    }[a];
    this._v2 = i.symbol;
  }

  private _num(): number | null {
    return /^-?\d+$/.test(this._v1.trim()) ? Number(this._v1.trim()) : null;
  }

  private _valid(): boolean {
    const n = this._num();
    switch (this._mode) {
      case "set_stock":
      case "threshold":
        return n !== null && n >= 0;
      case "consume_many":
      case "target":
        return n !== null && n >= 1;
      case "name_symbol":
        return this._v1.trim() !== "";
      case "group":
        return true;
      default:
        return false;
    }
  }

  private async _guard(fn: () => Promise<unknown>): Promise<boolean> {
    this._busy = true;
    try {
      await fn();
      return true;
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
      return false;
    } finally {
      this._busy = false;
    }
  }

  private async _save() {
    if (!this._valid() || this._busy) return;
    const id = this.item.id;
    const n = this._num() as number;
    const calls: Record<Action, () => Promise<unknown>> = {
      set_stock: () => this.api.setStock(id, n),
      consume_many: () => this.api.consume(id, n),
      target: () => this.api.updateItem(id, { soll: n }),
      threshold: () => this.api.updateItem(id, { schwelle: n }),
      group: () => this.api.updateItem(id, { gruppe: this._v1.trim() }),
      name_symbol: () =>
        this.api.updateItem(id, { name: this._v1.trim(), symbol: this._v2.trim() || this.item.symbol }),
    };
    if (await this._guard(calls[this._mode as Action])) this._close();
  }

  private async _setStatus(status: Status) {
    const previous = this.item.status;
    const ok = await this._guard(() => this.api.updateItem(this.item.id, { status }));
    if (!ok) return;
    this.dispatchEvent(
      new CustomEvent("status-changed", {
        bubbles: true,
        composed: true,
        detail: { itemId: this.item.id, name: this.item.name, previous },
      }),
    );
    this._close();
  }

  private _editor() {
    const lang = this.lang;
    const mode = this._mode as Action;
    const numeric = mode !== "group" && mode !== "name_symbol";
    return html`<div class="editor">
      <h3>${t(mode, lang)}</h3>
      ${mode === "name_symbol"
        ? html`<input data-field="name" .value=${this._v1}
              placeholder=${t("name", lang)}
              @input=${(e: Event) => (this._v1 = (e.target as HTMLInputElement).value)} />
            <input data-field="symbol" .value=${this._v2}
              placeholder=${t("symbol", lang)}
              @input=${(e: Event) => (this._v2 = (e.target as HTMLInputElement).value)} />`
        : html`<input .value=${this._v1}
              inputmode=${numeric ? "numeric" : "text"}
              list=${mode === "group" ? "groups" : ""}
              @input=${(e: Event) => (this._v1 = (e.target as HTMLInputElement).value)} />`}
      ${mode === "group"
        ? html`<datalist id="groups">${this.groups.map((g) => html`<option value=${g}></option>`)}</datalist>`
        : ""}
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
        <button data-save class="primary" ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${t("save", lang)}</button>
      </div>
    </div>`;
  }

  render() {
    const lang = this.lang;
    return html`<div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && this._close()}>
      <div class="sheet">
        <div class="title">${this.item.symbol} ${this.item.name}</div>
        ${this._mode
          ? this._editor()
          : html`<div class="entries">
              ${ENTRIES.map(
                (a) => html`<button data-action=${a} @click=${() => this._open(a)}>${t(a, lang)}</button>`,
              )}
              <button data-action="pause" @click=${() => this._setStatus("pausiert")}>${t("pause", lang)}</button>
              <button data-action="archive" class="danger" @click=${() => this._setStatus("archiviert")}>${t("archive", lang)}</button>
              <button data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
            </div>`}
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    css`
      .backdrop {
        position: fixed;
        inset: 0;
        background: #0008;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 100;
      }
      .sheet {
        background: #fff;
        border-radius: 18px;
        padding: 18px;
        min-width: 280px;
        max-width: 92vw;
      }
      .title {
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 12px;
      }
      .entries {
        display: grid;
        gap: 8px;
      }
      button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 12px;
        padding: 14px;
        font-size: 16px;
        text-align: left;
      }
      button.primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
        text-align: center;
      }
      button[disabled] {
        opacity: 0.4;
      }
      button.danger {
        color: var(--n-red);
      }
      input {
        width: 100%;
        box-sizing: border-box;
        font-size: 20px;
        padding: 12px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
        margin-bottom: 8px;
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .err {
        color: var(--n-red);
        min-height: 1em;
      }
    `,
  ];
}
customElements.define("nachschub-item-menu", NachschubItemMenu);
