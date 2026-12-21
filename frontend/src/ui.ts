import { css, html, LitElement, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { tint } from "./colors";
import { t } from "./i18n";
import { renderSymbol, SYMBOLS, SYMBOL_PREFIX } from "./symbols";
import type { Item } from "./types";

/** Round −/+ stepper. Fires `change` with `detail` = new value. */
export class NachschubStepper extends LitElement {
  static properties = {
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    big: { type: Boolean },
    compact: { type: Boolean },
  };
  declare value: number;
  declare min: number;
  declare max: number;
  declare big: boolean;
  declare compact: boolean;

  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = 999;
    this.big = false;
    this.compact = false;
  }

  private _set(v: number) {
    const next = Math.max(this.min, Math.min(this.max, v));
    if (next === this.value) return;
    this.dispatchEvent(new CustomEvent("change", { detail: next, bubbles: true, composed: true }));
  }

  render() {
    return html`<div class="st ${this.big ? "big" : ""} ${this.compact ? "compact" : ""}">
      <button data-minus aria-label="−" ?disabled=${this.value <= this.min} @click=${() => this._set(this.value - 1)}>−</button>
      <span class="val">${this.value}</span>
      <button data-plus class="plus" aria-label="+" ?disabled=${this.value >= this.max} @click=${() => this._set(this.value + 1)}>+</button>
    </div>`;
  }

  static styles = css`
    .st {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    button {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      border: 1.5px solid var(--n-line);
      background: var(--n-surface);
      font-size: 22px;
      font-weight: 700;
      color: var(--n-text);
      cursor: pointer;
      padding: 0;
    }
    button.plus {
      background: var(--n-dark);
      border-color: var(--n-dark);
      color: #fff;
    }
    button[disabled] {
      opacity: 0.35;
    }
    .val {
      min-width: 36px;
      text-align: center;
      font-size: 22px;
      font-weight: 700;
    }
    .compact {
      gap: 6px;
    }
    .compact button {
      width: 44px;
      height: 44px;
      font-size: 20px;
    }
    .compact .val {
      min-width: 24px;
      font-size: 20px;
    }
    .big button {
      width: 48px;
      height: 48px;
    }
    .big .val {
      font-size: 28px;
      min-width: 56px;
    }
  `;
}
customElements.define("nachschub-stepper", NachschubStepper);

/** Modal frame: bottom sheet on narrow screens, centered card otherwise. Content is slotted. */
export class NachschubSheet extends LitElement {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  render() {
    return html`<div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }

  static styles = css`
    .backdrop {
      position: fixed;
      inset: 0;
      background: #1a1f1c99;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
    }
    .sheet {
      background: var(--n-surface);
      border-radius: 24px;
      width: min(92vw, 520px);
      max-height: 90vh;
      overflow: auto;
      box-sizing: border-box;
    }
    /* class="wide": the shopping list on the kitchen tablet */
    :host(.wide) .sheet {
      width: min(94vw, 1000px);
    }
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }
      .sheet,
      :host(.wide) .sheet {
        width: 100%;
        border-radius: 24px 24px 0 0;
      }
    }
  `;
}
customElements.define("nachschub-sheet", NachschubSheet);

/** Photo or tinted emoji tile. */
export function thumb(item: Item, photo: string | undefined, size = 44) {
  const style = photo
    ? { width: `${size}px`, height: `${size}px`, backgroundImage: `url(${photo})` }
    : { width: `${size}px`, height: `${size}px`, background: tint(item.name), fontSize: `${Math.round(size * 0.6)}px` };
  return html`<div class="thumb ${photo ? "photo" : ""}" style=${styleMap(style)}>${photo ? nothing : renderSymbol(item.symbol)}</div>`;
}

export const uiStyles = css`
  .thumb {
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    background-size: cover;
    background-position: center;
  }
  .btn {
    border: 1.5px solid var(--n-line);
    background: var(--n-surface);
    color: var(--n-text);
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 16px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
  }
  .btn.primary {
    background: var(--n-dark);
    border-color: var(--n-dark);
    color: #fff;
  }
  .btn.danger {
    color: var(--n-red-text);
  }
  .btn[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .chipx {
    border: 1.5px solid var(--n-line);
    border-radius: 20px;
    height: 44px;
    padding: 0 16px;
    background: var(--n-surface);
    color: var(--n-text);
    font-size: 15px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
  }
  .chipx.on {
    background: var(--n-inverse);
    border-color: var(--n-inverse);
    color: var(--n-on-inverse);
  }
  .row-actions {
    display: flex;
    gap: 10px;
  }
  .row-actions .btn {
    flex: 1;
    min-width: 0;
  }
  .row-actions .btn.primary {
    flex: 1.6;
  }
  .row-actions input.field {
    flex: 1;
    width: auto;
    min-width: 0;
  }
  .row-actions .btn[data-add-shop] {
    flex: none;
  }
  input.field {
    width: 100%;
    box-sizing: border-box;
    font-size: 18px;
    padding: 12px;
    border: 1.5px solid var(--n-line);
    border-radius: 12px;
    font-family: inherit;
    background: var(--n-surface);
    color: var(--n-text);
  }
`;

export const DEFAULT_SYMBOLS = [
  ...Object.keys(SYMBOLS).map((k) => SYMBOL_PREFIX + k),
  "📦", "🥫", "🍝", "🍚", "🥛", "🧀", "🥚", "🍞", "🍎", "🥕", "🍅", "🧅", "🧂", "🫒",
  "☕", "🍫", "🥜", "🌽", "🐟", "🥩", "🥤", "🍺", "🍷", "🧴", "🧻", "🧼",
];

/** Choose one of the options or create a new one (like the shop chips).
 *  Fires `change` with the new value ("" = none, only if `allowNone`). */
export class NachschubPicker extends LitElement {
  static properties = {
    options: { attribute: false },
    value: {},
    placeholder: {},
    addLabel: {},
    allowNone: { type: Boolean },
    symbols: { type: Boolean },
    _text: { state: true },
  };
  declare options: string[];
  declare value: string;
  declare placeholder: string;
  declare addLabel: string;
  declare allowNone: boolean;
  declare symbols: boolean;
  declare _text: string;

  constructor() {
    super();
    this.options = [];
    this.value = "";
    this.placeholder = "";
    this.addLabel = "+";
    this.allowNone = false;
    this.symbols = false;
    this._text = "";
  }

  private _set(v: string) {
    this.value = v;
    this.dispatchEvent(new CustomEvent("change", { detail: v, bubbles: true, composed: true }));
  }

  private _pick(o: string) {
    this._set(this.value === o && this.allowNone ? "" : o);
  }

  private _add() {
    const v = this._text.trim();
    if (!v) return;
    this._text = "";
    this._set(v);
  }

  render() {
    const opts = [...new Set([...(this.options ?? []), ...(this.value ? [this.value] : [])])];
    return html`<div class="pick">
      <div class="chips-wrap">
        ${opts.map((o) => html`<button class="chipx ${this.symbols ? "sym" : ""} ${o === this.value ? "on" : ""}"
          data-opt=${o} @click=${() => this._pick(o)}>${this.symbols ? renderSymbol(o) : o}</button>`)}
      </div>
      <div class="row-actions">
        <input class="field" data-new .value=${this._text} placeholder=${this.placeholder}
          @input=${(e: Event) => (this._text = (e.target as HTMLInputElement).value)}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._add()} />
        <button class="btn" data-add @click=${() => this._add()}>${this.addLabel}</button>
      </div>
    </div>`;
  }

  static styles = [
    uiStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .pick {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        min-width: 0;
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chipx.sym {
        font-size: 22px;
        padding: 0 10px;
        min-width: 44px;
      }
      .row-actions .btn {
        flex: none;
      }
    `,
  ];
}
customElements.define("nachschub-picker", NachschubPicker);

export { t };
