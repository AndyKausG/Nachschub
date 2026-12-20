import { css, html, LitElement, nothing } from "lit";
import { renderSymbol } from "../symbols";
import { styleMap } from "lit/directives/style-map.js";
import { tint } from "../colors";
import { fillRatio, isLow, restocks, unitSuffix } from "../format";
import { t } from "../i18n";
import { attachLongPress } from "../longpress";
import { mhdBadge } from "../mhd";
import type { Item } from "../types";

/** One stock tile (light DOM, styled by the card). Emits tile-tap / tile-long. */
export class NachschubTile extends LitElement {
  static properties = {
    item: { attribute: false },
    photo: {},
    counted: { type: Boolean },
    pulse: { type: Boolean },
    inBasket: { type: Boolean },
    lang: {},
  };
  declare item: Item;
  declare photo?: string;
  declare counted: boolean;
  declare pulse: boolean;
  declare inBasket: boolean;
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
    const stockOnly = !restocks(i);
    const gone = stockOnly && i.bestand <= 0;
    const badge = mhdBadge(i.mhd, this.lang);
    const imgStyle = this.photo
      ? { backgroundImage: `url(${this.photo})` }
      : { background: tint(i.name) };
    return html`
      <div class="tile ${low ? "empty" : gone ? "gone" : "ok"} ${stockOnly ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${stockOnly ? `${i.name}, ${i.bestand}` : `${i.name}, ${i.bestand} / ${i.soll}`}${low ? `, ${t("empty", this.lang)}` : ""}">
        <div class="img ${this.photo ? "photo" : ""}" style=${styleMap(imgStyle)}>
          ${this.photo ? nothing : html`<span class="symbol">${renderSymbol(i.symbol)}</span>`}
          ${i.favorit ? html`<span class="favstar" data-favstar aria-hidden="true">★</span>` : nothing}
          ${this.inBasket
            ? html`<span class="pill basket">${t("in_basket_pill", this.lang)}</span>`
            : this.counted
            ? html`<span class="pill counted">${t("counted", this.lang)}</span>`
            : low
              ? html`<span class="pill empty-pill">${t("empty", this.lang)}</span>`
              : gone
                ? html`<span class="pill gone-pill">${t("empty", this.lang)}</span>`
                : stockOnly
                  ? nothing
                  : html`<span class="okdot" aria-hidden="true">✓</span>`}
        </div>
        <div class="name">${i.name}</div>
        <div class="meta">
          <span class="count">${stockOnly ? `${i.bestand} ${i.einheit || t("pieces_short", this.lang)}` : `${i.bestand} / ${i.soll}${unitSuffix(i)}`}</span>
          ${badge ? html`<span class="mhd ${badge.level}">${badge.text}</span>` : nothing}
        </div>
        ${stockOnly
          ? html`<div class="bar none"></div>`
          : html`<div class="bar"><div style=${styleMap({ width: `${fillRatio(i) * 100}%` })}></div></div>`}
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
    box-sizing: border-box;
    height: 100%;
    border: 1.5px solid var(--n-border);
    background: var(--n-surface);
    border-radius: 18px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: hidden;
  }
  .tile.empty {
    border-color: var(--n-red-text);
    background: color-mix(in srgb, var(--n-red) 6%, var(--n-surface));
  }
  .tile.counted-on {
    border: 2.5px solid var(--n-green);
    box-shadow: 0 0 0 5px #1f8a4c33;
  }
  .tile .img {
    position: relative;
    flex: 1;
    min-height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    background-position: center;
  }
  .tile .symbol {
    font-size: clamp(28px, 4.5cqw, 56px);
    line-height: 1;
  }
  .tile .okdot {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 26px;
    height: 26px;
    border-radius: 13px;
    background: var(--n-green);
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .tile .favstar {
    position: absolute;
    top: 5px;
    left: 7px;
    font-size: 18px;
    line-height: 1;
    color: #f2b400;
    text-shadow: 0 0 3px rgba(0, 0, 0, 0.45);
  }
  .tile .pill {
    position: absolute;
    top: 6px;
    right: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    border-radius: 9px;
    padding: 2px 9px;
  }
  .tile .pill.counted {
    background: var(--n-green);
  }
  .tile .pill.basket {
    background: #b7791f;
  }
  .tile .pill.empty-pill {
    background: var(--n-red);
  }
  .tile .pill.gone-pill {
    background: var(--n-muted);
  }
  .tile.gone {
    opacity: 0.6;
  }
  .tile .bar.none {
    background: transparent;
  }
  .tile .name {
    font-weight: 700;
    font-size: 17px;
    line-height: 1.15;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tile .meta {
    /* one line: a wrapped date pill would push over the name on narrow tiles */
    flex-wrap: nowrap;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .tile .count {
    font-size: 16px;
    font-weight: 600;
    color: var(--n-muted);
    white-space: nowrap;
  }
  .tile.empty .count {
    color: var(--n-muted);
  }
  .tile .mhd {
    white-space: nowrap;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 12px;
    font-weight: 700;
    border-radius: 9px;
    padding: 2px 9px;
  }
  .tile .mhd.red {
    background: var(--n-red-bg);
    color: var(--n-red-text);
  }
  .tile .mhd.yellow {
    background: var(--n-yellow-bg);
    color: var(--n-yellow-text);
  }
  .tile .bar {
    height: 6px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile .bar div {
    height: 100%;
    border-radius: 3px;
    background: var(--n-green);
  }
  .tile.pulse {
    animation: n-pulse 0.4s ease-out;
  }
  @keyframes n-pulse {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.95);
    }
    100% {
      transform: scale(1);
    }
  }
`;
