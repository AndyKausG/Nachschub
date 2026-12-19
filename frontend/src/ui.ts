import { css, html, LitElement, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { tint } from "./colors";
import { t } from "./i18n";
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
      border: 1.5px solid #c9d1cc;
      background: #fff;
      font-size: 22px;
      font-weight: 700;
      color: #1a1f1c;
      cursor: pointer;
      padding: 0;
    }
    button.plus {
      background: #14532d;
      border-color: #14532d;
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
      width: 38px;
      height: 38px;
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
      background: #fff;
      border-radius: 24px;
      width: min(92vw, 520px);
      max-height: 90vh;
      overflow: auto;
      box-sizing: border-box;
    }
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }
      .sheet {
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
  return html`<div class="thumb ${photo ? "photo" : ""}" style=${styleMap(style)}>${photo ? nothing : item.symbol}</div>`;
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
    border: 1.5px solid #c9d1cc;
    background: #fff;
    color: #1a1f1c;
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 16px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
  }
  .btn.primary {
    background: #14532d;
    border-color: #14532d;
    color: #fff;
  }
  .btn.danger {
    color: #b42318;
  }
  .btn[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .chipx {
    border: 1.5px solid #c9d1cc;
    border-radius: 20px;
    height: 40px;
    padding: 0 16px;
    background: #fff;
    color: #1a1f1c;
    font-size: 15px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
  }
  .chipx.on {
    background: #1a1f1c;
    border-color: #1a1f1c;
    color: #fff;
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
    border: 1.5px solid #c9d1cc;
    border-radius: 12px;
    font-family: inherit;
  }
`;

export { t };
