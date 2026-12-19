import { css, html, LitElement } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { attachLongPress } from "../longpress";
import { fillRatio, isLow } from "../format";
import { t } from "../i18n";
import type { Item } from "../types";

/** One stock tile (light DOM, styled by the card). Emits tile-tap / tile-long. */
export class NachschubTile extends LitElement {
  static properties = {
    item: { attribute: false },
    counted: { type: Boolean },
    pulse: { type: Boolean },
    lang: {},
  };
  declare item: Item;
  declare counted: boolean;
  declare pulse: boolean;
  declare lang: string;
  private detach?: () => void;

  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.detach = attachLongPress(
      this,
      () => this.dispatchEvent(new CustomEvent("tile-tap", { bubbles: true })),
      () => this.dispatchEvent(new CustomEvent("tile-long", { bubbles: true })),
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.detach?.();
  }

  render() {
    const i = this.item;
    const low = isLow(i);
    return html`
      <div class="tile ${low ? "empty" : "ok"} ${this.pulse ? "pulse" : ""}"
        role="button" aria-label="${i.name}, ${i.bestand} / ${i.soll}">
        <div class="symbol">${i.symbol}</div>
        <div class="name">${i.name}</div>
        <div class="count">${i.bestand} / ${i.soll}</div>
        <div class="bar"><div style=${styleMap({ width: `${fillRatio(i) * 100}%` })}></div></div>
        ${this.counted
          ? html`<div class="counted">${t("counted", this.lang)}</div>`
          : ""}
      </div>
    `;
  }
}
customElements.define("nachschub-tile", NachschubTile);

export const tileStyles = css`
  nachschub-tile {
    display: block;
    min-height: 0;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .tile {
    position: relative;
    box-sizing: border-box;
    height: 100%;
    border: 1.5px solid var(--n-border);
    background: #fff;
    border-radius: 18px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    overflow: hidden;
  }
  .tile.empty {
    border-color: #f1b5af;
    background: #fff7f6;
  }
  .tile .symbol {
    font-size: clamp(24px, 4cqw, 44px);
    line-height: 1;
  }
  .tile .name {
    font-weight: 700;
    font-size: 15px;
    text-align: center;
  }
  .tile .count {
    font-size: 14px;
    color: #4b5650;
  }
  .tile.empty .count {
    color: var(--n-red);
    font-weight: 700;
  }
  .tile .bar {
    width: 80%;
    height: 6px;
    border-radius: 3px;
    background: #e3e8e4;
  }
  .tile .bar div {
    height: 100%;
    border-radius: 3px;
    background: var(--n-green);
  }
  .tile.empty .bar div {
    background: var(--n-red);
  }
  .tile .counted {
    position: absolute;
    top: 6px;
    right: 8px;
    font-size: 12px;
    font-weight: 700;
    color: var(--n-dark);
    background: #e8f3ec;
    border-radius: 8px;
    padding: 2px 8px;
  }
  .tile.pulse {
    animation: n-pulse 0.4s ease-out;
  }
  @keyframes n-pulse {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.94);
      box-shadow: 0 0 0 4px #1f8a4c55;
    }
    100% {
      transform: scale(1);
    }
  }
`;
