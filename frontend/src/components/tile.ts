import { css, html, LitElement, nothing } from "lit";
import { renderSymbol } from "../symbols";
import { styleMap } from "lit/directives/style-map.js";
import { tint } from "../colors";
import { fillRatio, isLow, restocks, unitSuffix } from "../format";
import { t } from "../i18n";
import { attachLongPress } from "../longpress";
import { mhdBadge } from "../mhd";
import type { Item } from "../types";

/** Tile looks, chosen per card (`kacheln:`). */
export type TileVariant = "klassisch" | "fuellstand" | "vollbild" | "ring" | "liste";
export const TILE_VARIANTS: TileVariant[] = ["klassisch", "fuellstand", "vollbild", "ring", "liste"];

/** Fills while a tile is held; the long press books when it is full. */
const HOLD_RING = html`<svg class="holdsvg" viewBox="0 0 100 100" aria-hidden="true"><circle class="trk" cx="50" cy="50" r="44"></circle><circle class="run" cx="50" cy="50" r="44"></circle></svg>`;

/** One stock tile (light DOM, styled by the card). Emits tile-tap / tile-long. */
export class NachschubTile extends LitElement {
  static properties = {
    item: { attribute: false },
    photo: {},
    counted: { type: Boolean },
    pulse: { type: Boolean },
    inBasket: { type: Boolean },
    lang: {},
    variant: {},
    holdRing: { type: Boolean },
  };
  declare item: Item;
  declare photo?: string;
  declare counted: boolean;
  declare pulse: boolean;
  declare inBasket: boolean;
  declare lang: string;
  declare variant?: TileVariant;
  /** show a ring that fills while the tile is held (hold = 1 opened) */
  declare holdRing: boolean;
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
      {
        onStart: () => this.holdRing && this.setAttribute("holding", ""),
        onEnd: () => this.removeAttribute("holding"),
      },
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.detach?.();
  }

  render() {
    // wrapper with display: contents (a template made only of child parts confuses happy-dom)
    return html`<div class="tw">${this._tile()}${this.holdRing ? HOLD_RING : nothing}</div>`;
  }

  private _tile() {
    const i = this.item;
    const v = this.variant ?? "klassisch";
    const low = isLow(i);
    const stockOnly = !restocks(i);
    const gone = stockOnly && i.bestand <= 0;
    const badge = mhdBadge(i.mhd, this.lang);
    const state = `${low ? "empty" : gone ? "gone" : "ok"} ${stockOnly ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}`;
    const label = `${stockOnly ? `${i.name}, ${i.bestand}` : `${i.name}, ${i.bestand} / ${i.soll}`}${low ? `, ${t("empty", this.lang)}` : ""}`;
    if (v !== "klassisch") return this._modern(v, { low, stockOnly, gone, badge, state, label });
    const imgStyle = this.photo
      ? { backgroundImage: `url(${this.photo})` }
      : { background: tint(i.name) };
    return html`
      <div class="tile ${state}" role="button" aria-label=${label}>
        <div class="img ${this.photo ? "photo" : ""}" style=${styleMap(imgStyle)}>
          ${this.photo ? nothing : html`<span class="symbol">${renderSymbol(i.symbol)}</span>`}
          ${i.favorit ? html`<span class="favstar" data-favstar aria-hidden="true">★</span>` : nothing}
          ${this._pill(low, gone) ?? (stockOnly ? nothing : html`<span class="okdot" aria-hidden="true">✓</span>`)}
        </div>
        <div class="name" lang=${this.lang}>${i.name}</div>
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

  /** basket / counted / empty: the one state worth a label (nothing for a normal tile) */
  private _pill(low: boolean, gone: boolean) {
    const lang = this.lang;
    if (this.inBasket) return html`<span class="pill basket">${t("in_basket_pill", lang)}</span>`;
    if (this.counted) return html`<span class="pill counted">${t("counted", lang)}</span>`;
    if (low) return html`<span class="pill empty-pill">${t("empty", lang)}</span>`;
    if (gone) return html`<span class="pill gone-pill">${t("empty", lang)}</span>`;
    return undefined;
  }

  /** Fill level, ring, full picture and list row: calm tiles that only mark exceptions. */
  private _modern(
    v: TileVariant,
    s: { low: boolean; stockOnly: boolean; gone: boolean; badge: ReturnType<typeof mhdBadge>; state: string; label: string },
  ) {
    const i = this.item;
    const lang = this.lang;
    const ratio = s.stockOnly ? (i.bestand > 0 ? 1 : 0) : fillRatio(i);
    const level = s.low || s.gone ? "red" : !s.stockOnly && ratio <= 1 / 3 ? "yellow" : "green";
    const star = i.favorit ? html`<span class="favstar" data-favstar aria-hidden="true">★</span>` : nothing;
    const pill = this._pill(s.low, s.gone) ?? nothing;
    const badge = s.badge ? html`<span class="mhd ${s.badge.level}">${s.badge.text}</span>` : nothing;
    const unit = s.stockOnly ? i.einheit || t("pieces_short", lang) : i.einheit ?? "";
    const big = html`<span class="big">${i.bestand}<small>${s.stockOnly ? ` ${unit}` : `/${i.soll}`}</small></span>`;
    const pic = this.photo
      ? html`<span class="pic" style=${styleMap({ backgroundImage: `url(${this.photo})` })}></span>`
      : html`<span class="symbol">${renderSymbol(i.symbol)}</span>`;
    const cls = `tile v-${v} lvl-${level} ${s.state} ${this.photo ? "has-photo" : ""}`;
    if (v === "fuellstand")
      return html`<div class=${cls} role="button" aria-label=${s.label}>
        <div class="fill" style=${styleMap({ height: `${ratio * 100}%` })}></div>
        ${star}${big}
        <div class="vis">${pic}</div>
        <div class="name" lang=${this.lang}>${i.name}</div>
        <div class="tags">${pill}${badge}</div>
      </div>`;
    if (v === "vollbild") {
      const bg = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: tint(i.name) };
      const sub = s.stockOnly
        ? `${i.bestand} ${unit}`
        : `${t("count_of", lang, { n: i.bestand, m: i.soll })}${unit ? ` ${unit}` : ""}${level === "yellow" ? ` · ${t("tile_low", lang)}` : ""}`;
      return html`<div class=${cls} role="button" aria-label=${s.label}>
        <div class="bg ${this.photo ? "photo" : ""}" style=${styleMap(bg)}>${this.photo ? nothing : html`<span class="symbol">${renderSymbol(i.symbol)}</span>`}</div>
        ${star}
        <div class="tags">${pill}${badge}</div>
        <div class="shade"><div class="name" lang=${this.lang}>${i.name}</div><div class="sub">${sub}</div></div>
      </div>`;
    }
    if (v === "ring") {
      const c = 2 * Math.PI * 44;
      return html`<div class=${cls} role="button" aria-label=${s.label}>
        ${star}
        <div class="tags">${pill}${badge}</div>
        <div class="ringwrap">
          <svg class="ringsvg" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="track" cx="50" cy="50" r="44"></circle>
            <circle class="prog" cx="50" cy="50" r="44" stroke-dasharray="${(ratio * c).toFixed(1)} ${c.toFixed(1)}"></circle>
          </svg>
          <div class="vis">${pic}</div>
        </div>
        <div class="name" lang=${this.lang}>${i.name}</div>
        <div class="sub">${s.stockOnly ? `${i.bestand} ${unit}` : `${i.bestand} / ${i.soll}${unitSuffix(i)}`}</div>
      </div>`;
    }
    // liste: one row per item, one dot per piece up to the target
    const n = Math.max(1, i.soll);
    const dots =
      !s.stockOnly && n <= 12
        ? html`<div class="dots">${Array.from({ length: n }, (_, k) => html`<i class=${k < i.bestand ? "on" : ""}></i>`)}</div>`
        : html`<div class="dots bar"><i class="on" style=${styleMap({ width: `${ratio * 100}%` })}></i></div>`;
    const thumbStyle = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: tint(i.name) };
    return html`<div class=${cls} role="button" aria-label=${s.label}>
      <div class="thumb ${this.photo ? "photo" : ""}" style=${styleMap(thumbStyle)}>${this.photo ? nothing : html`<span class="symbol">${renderSymbol(i.symbol)}</span>`}</div>
      <div class="mid">
        <div class="line">${i.favorit ? html`<span class="star" data-favstar aria-hidden="true">★</span>` : nothing}<span class="name">${i.name}</span>${pill}${badge}</div>
        ${dots}
      </div>
      ${big}
    </div>`;
  }
}
customElements.define("nachschub-tile", NachschubTile);

export const tileStyles = css`
  nachschub-tile {
    position: relative;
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
  /* up to two lines (not in the list rows) – long product names stay readable */
  .tile:not(.v-liste) .name {
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow-wrap: break-word;
    hyphens: auto;
    flex: none;
  }
  .tile[class*="v-"]:not(.v-liste) .name {
    text-align: center;
  }
  .tile.v-vollbild .name {
    text-align: left;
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

  /* ---- shared by the new looks ---- */
  .tile[class*="v-"] {
    position: relative;
    --lvl: var(--n-green);
  }
  .tile.lvl-yellow {
    --lvl: var(--n-yellow);
  }
  .tile.lvl-red {
    --lvl: var(--n-red);
  }
  .tile[class*="v-"] .big {
    font-weight: 800;
    font-size: 20px;
    line-height: 1;
    white-space: nowrap;
  }
  .tile[class*="v-"] .big small {
    font-size: 12px;
    font-weight: 600;
    color: var(--n-muted);
  }
  .tile.lvl-red .big {
    color: var(--n-red-text);
  }
  .tile[class*="v-"] .pic {
    display: block;
    width: clamp(44px, 7cqw, 84px);
    aspect-ratio: 1;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
  }
  .tile[class*="v-"] .tags {
    display: flex;
    gap: 4px;
    flex-wrap: nowrap;
    min-width: 0;
  }
  .tile[class*="v-"] .tags .pill {
    position: static;
  }
  .tile[class*="v-"] .favstar {
    z-index: 2;
  }

  /* ---- B · Füllstand: the tile fills like a glass ---- */
  .tile.v-fuellstand {
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    padding: 12px 10px;
  }
  .tile.v-fuellstand > * {
    position: relative;
    z-index: 1;
  }
  .tile.v-fuellstand > .favstar {
    position: absolute;
  }
  .tile.v-fuellstand > .fill {
    position: absolute;
    z-index: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--lvl) 34%, transparent),
      color-mix(in srgb, var(--lvl) 16%, transparent)
    );
    transition: height 0.4s ease;
  }
  .tile.v-fuellstand.empty {
    border: 2px solid var(--n-red-text);
  }
  .tile.v-fuellstand .big {
    position: absolute;
    top: 9px;
    right: 11px;
  }
  .tile.v-fuellstand .symbol,
  .tile.v-ring .symbol {
    font-size: clamp(30px, 4.6cqw, 58px);
  }
  .tile.v-fuellstand .name,
  .tile.v-ring .name {
    max-width: 100%;
  }
  .tile.v-fuellstand .tags:empty {
    display: none;
  }

  /* ---- C · Vollbild: symbol or photo across the whole tile ---- */
  .tile.v-vollbild {
    padding: 0;
    justify-content: flex-end;
  }
  .tile.v-vollbild .bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 34px;
    background-size: cover;
    background-position: center;
  }
  .tile.v-vollbild .bg.photo {
    padding-bottom: 0;
  }
  .tile.v-vollbild .symbol {
    font-size: clamp(40px, 7cqw, 88px);
  }
  .tile.v-vollbild .tags {
    position: absolute;
    top: 7px;
    right: 7px;
    z-index: 2;
  }
  .tile.v-vollbild .shade {
    position: relative;
    z-index: 1;
    padding: 26px 11px 9px;
    background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.62));
    color: #fff;
  }
  .tile.v-vollbild .sub {
    font-size: 13px;
    font-weight: 600;
    opacity: 0.88;
  }
  .tile.v-vollbild.lvl-yellow .sub {
    color: #ffd76a;
    opacity: 1;
  }
  .tile.v-vollbild.empty {
    border: 2px solid var(--n-red-text);
  }
  .tile.v-vollbild.empty .bg,
  .tile.v-vollbild.gone .bg {
    filter: grayscale(0.7);
    opacity: 0.6;
  }

  /* ---- D · Ring around the symbol ---- */
  .tile.v-ring {
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 3px;
  }
  .tile.v-ring .tags {
    position: absolute;
    top: 7px;
    right: 7px;
  }
  .tile.v-ring .ringwrap {
    position: relative;
    width: clamp(60px, 8cqw, 104px);
    aspect-ratio: 1;
    flex: none;
    display: grid;
    place-items: center;
    margin-bottom: 4px;
  }
  .tile.v-ring .ringsvg {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
  }
  .tile.v-ring .ringsvg circle {
    fill: none;
    stroke-width: 7;
  }
  .tile.v-ring .track {
    stroke: var(--n-border);
  }
  .tile.v-ring .prog {
    stroke: var(--lvl);
    stroke-linecap: round;
    transition: stroke-dasharray 0.4s ease;
  }
  .tile.v-ring.empty .track {
    stroke: var(--n-red);
    stroke-dasharray: 5 6;
  }
  .tile.v-ring .symbol {
    font-size: clamp(28px, 4cqw, 50px);
  }
  .tile.v-ring .vis .pic {
    width: clamp(42px, 6cqw, 76px);
  }
  .tile.v-ring .sub {
    font-size: 14px;
    font-weight: 600;
    color: var(--n-muted);
  }
  .tile.v-ring.empty .sub {
    color: var(--n-red-text);
  }
  .tile.v-ring.empty {
    border-color: var(--n-border);
    background: var(--n-surface);
  }

  /* ---- E · compact list row ---- */
  .tile.v-liste {
    flex-direction: row;
    align-items: center;
    gap: 12px;
    padding: 8px 14px 8px 8px;
    border-radius: 14px;
  }
  .tile.v-liste .thumb {
    flex: none;
    width: 50px;
    height: 50px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    background-size: cover;
    background-position: center;
  }
  .tile.v-liste .thumb .symbol {
    font-size: 30px;
  }
  .tile.v-liste .mid {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 6px;
  }
  .tile.v-liste .line {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .tile.v-liste .line .name {
    min-width: 0;
    flex: 0 1 auto;
  }
  .tile.v-liste .line .pill,
  .tile.v-liste .line .mhd {
    position: static;
    flex: none;
  }
  .tile.v-liste .star {
    color: #f2b400;
  }
  .tile.v-liste .dots {
    display: flex;
    gap: 4px;
    height: 6px;
  }
  .tile.v-liste .dots i {
    flex: 0 1 18px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile.v-liste .dots i.on {
    background: var(--lvl);
  }
  .tile.v-liste .dots.bar {
    max-width: 160px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile.v-liste .dots.bar i {
    flex: none;
  }
  .tile.v-liste.empty .dots i {
    background: color-mix(in srgb, var(--n-red) 45%, transparent);
  }
  .tile.v-liste .big {
    font-size: 22px;
  }
  .tw {
    display: contents;
  }
  /* hold = 1 opened: a ring fills over the tile while the finger stays */
  .holdsvg {
    position: absolute;
    inset: 0;
    margin: auto;
    width: min(72%, 120px);
    height: min(72%, 120px);
    pointer-events: none;
    opacity: 0;
    transform: rotate(-90deg);
    z-index: 3;
  }
  nachschub-tile[holding] .holdsvg {
    opacity: 1;
  }
  .holdsvg circle {
    fill: none;
    stroke-width: 9;
  }
  .holdsvg .trk {
    stroke: rgba(0, 0, 0, 0.28);
  }
  .holdsvg .run {
    stroke: var(--n-green);
    stroke-linecap: round;
    stroke-dasharray: 276.5;
    stroke-dashoffset: 276.5;
  }
  nachschub-tile[holding] .holdsvg .run {
    animation: n-hold 0.6s linear forwards;
  }
  @keyframes n-hold {
    to {
      stroke-dashoffset: 0;
    }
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
