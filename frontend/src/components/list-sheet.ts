import { afterRelease } from "../longpress";
import { css, html, LitElement, nothing } from "lit";
import { restocks, unitSuffix } from "../format";
import { t } from "../i18n";
import { baseStyles } from "../styles";
import { thumb, uiStyles } from "../ui";
import "../ui";
import type { Item, Wish } from "../types";

/** How many to buy of a listed item: the entry amount, else up to the target. */
export function buyAmount(i: Item): number {
  const low = restocks(i) && i.bestand <= i.schwelle ? Math.max(1, i.soll - i.bestand) : 0;
  return Math.max(low, i.vormerkung?.menge ?? 0, 1);
}

/**
 * The shopping list for the kitchen (no keyboard): what is missing, what was put
 * on by hand (for whom), the wishes; add by tapping an item. Emits `pick`
 * ({ id }) for an item to put on the list, `done` ({ text, undo? }) and `close`.
 */
export class NachschubListSheet extends LitElement {
  static properties = {
    items: { attribute: false },
    missing: { attribute: false },
    wishes: { attribute: false },
    api: { attribute: false },
    photos: { attribute: false },
    lang: {},
    _adding: { state: true },
    _shield: { state: true },
  };
  declare items: Item[];
  declare missing: string[];
  declare wishes: Wish[];
  declare api: any;
  declare photos?: (i: Item) => string | undefined;
  declare lang: string;
  declare _adding: boolean;
  declare _shield: boolean;
  private _unshield?: () => void;

  constructor() {
    super();
    this._adding = false;
    this._shield = true;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unshield?.();
  }

  connectedCallback() {
    super.connectedCallback();
    this._shield = true;
    this._unshield = afterRelease(() => (this._shield = false));
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private _pick(i: Item) {
    if (this._shield) return;
    this.dispatchEvent(new CustomEvent("pick", { detail: { id: i.id }, bubbles: true, composed: true }));
  }

  private async _act(fn: () => Promise<unknown>, done: { text: string; undo?: () => Promise<unknown> }) {
    if (this._shield) return;
    try {
      await fn();
      this.dispatchEvent(new CustomEvent("done", { detail: done, bubbles: true, composed: true }));
    } catch (e) {
      this.dispatchEvent(new CustomEvent("failed", { detail: e, bubbles: true, composed: true }));
    }
  }

  private _skip(i: Item) {
    return this._act(() => this.api.removeFromList(i.id), {
      text: t("sl_skipped", this.lang, { name: i.name }),
      undo: () => this.api.addToList(i.id, buyAmount(i), ""),
    });
  }

  private _unlist(i: Item) {
    const prev = i.vormerkung!;
    return this._act(() => this.api.removeFromList(i.id), {
      text: t("km_unlisted", this.lang, { name: i.name }),
      undo: () => this.api.addToList(i.id, prev.menge, prev.fuer),
    });
  }

  private _dropWish(w: Wish) {
    return this._act(() => this.api.removeWish(w.id), {
      text: t("km_unlisted", this.lang, { name: w.text }),
      undo: () => this.api.addWish(w.text, w.menge),
    });
  }

  private _row(i: Item, sub: string, end: unknown) {
    return html`<div class="row" data-row=${i.id}>
      <button class="rmain" @click=${() => this._pick(i)}>${thumb(i, this.photos?.(i), 46)}
        <span class="rt"><span class="nm">${i.name}</span><span class="sub">${sub}</span></span></button>
      ${end}</div>`;
  }

  render() {
    const lang = this.lang;
    const active = (this.items ?? []).filter((i) => i.status === "aktiv");
    const on = new Set(this.missing ?? []);
    const listed = active.filter((i) => on.has(i.id));
    const marked = listed.filter((i) => i.vormerkung);
    const low = listed.filter((i) => !i.vormerkung);
    const skipped = active.filter((i) => i.ausgesetzt && !on.has(i.id));
    const wishes = this.wishes ?? [];
    const pickable = active
      .filter((i) => !on.has(i.id))
      .sort((a, b) => Number(!!b.favorit) - Number(!!a.favorit) || a.name.localeCompare(b.name));
    const favs = pickable.filter((i) => i.favorit).slice(0, 8);
    const count = listed.length + wishes.length;
    if (this._adding)
      return html`<nachschub-sheet class="wide" @close=${() => this._close()}><div class="ls">
        <div class="lhead"><button class="lx" data-add-back aria-label=${t("back", lang)} @click=${() => (this._adding = false)}>‹</button>
          <h2>${t("sl_pick", lang)}</h2>
          <button class="lx" aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button></div>
        <div class="tiles" data-pick-grid>${pickable.map(
          (i) => html`<button class="pt" data-pick=${i.id} @click=${() => this._pick(i)}>
            ${thumb(i, this.photos?.(i), 56)}<span class="ptn">${i.favorit ? "★ " : ""}${i.name}</span></button>`,
        )}</div>
      </div></nachschub-sheet>`;
    return html`<nachschub-sheet class="wide" @close=${() => this._close()}><div class="ls">
      <div class="lhead"><span class="cart">🛒</span><h2>${t("sl_title", lang)}${count ? ` · ${count}` : ""}</h2>
        <button class="addbtn" data-add @click=${() => !this._shield && (this._adding = true)}>+ ${t("sl_add", lang)}</button>
        <button class="lx" data-close aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button></div>
      <div class="cols">
        <div class="col">
          ${!count ? html`<div class="empty" data-list-empty>${t("sl_empty", lang)}</div>` : nothing}
          ${low.length
            ? html`<div class="fset"><div class="lbl">${t("sl_low", lang)} · ${low.length}</div>${low.map((i) =>
                this._row(i, t("sl_have_buy", lang, { b: `${i.bestand}${unitSuffix(i)}`, n: buyAmount(i) }),
                  html`<button class="skip" data-skip=${i.id} @click=${() => this._skip(i)}>${t("sl_skip", lang)}</button>`))}</div>`
            : nothing}
          ${marked.length
            ? html`<div class="fset"><div class="lbl">${t("sl_marked", lang)} · ${marked.length}</div>${marked.map((i) =>
                this._row(i, t("sl_buy_n", lang, { n: `${i.vormerkung!.menge}${unitSuffix(i)}` }),
                  html`<span class="fset">${i.vormerkung!.von ? html`<span class="who" data-who-pill>${i.vormerkung!.von}</span>` : nothing}
                    <button class="x" data-unlist=${i.id} aria-label=${t("km_unlist", lang)} @click=${() => this._unlist(i)}>✕</button></span>`))}</div>`
            : nothing}
          ${skipped.length
            ? html`<div class="fset"><div class="lbl">${t("sl_skipped_head", lang)} · ${skipped.length}</div>${skipped.map((i) =>
                this._row(i, t("sl_have_buy", lang, { b: `${i.bestand}${unitSuffix(i)}`, n: buyAmount(i) }),
                  html`<button class="skip" data-unskip=${i.id} @click=${() => this._pick(i)}>${t("sl_unskip", lang)}</button>`))}</div>`
            : nothing}
        </div>
        <div class="col">
          ${wishes.length
            ? html`<div class="fset"><div class="lbl">${t("sl_wishes", lang)} · ${wishes.length}</div>${wishes.map(
                (w) => html`<div class="row" data-wish=${w.id}><span class="rmain static"><span class="wic">💭</span>
                    <span class="rt"><span class="nm">${w.text}</span><span class="sub">${t("sl_buy_n", lang, { n: w.menge })}</span></span></span>
                    ${w.von ? html`<span class="who">${w.von}</span>` : nothing}
                    <button class="x" data-drop-wish=${w.id} aria-label=${t("km_unlist", lang)} @click=${() => this._dropWish(w)}>✕</button></div>`,
              )}</div>`
            : nothing}
          ${favs.length
            ? html`<div class="fset"><div class="lbl">${t("sl_quick", lang)} · ★ ${t("favourites", lang)}</div>
              <div class="tiles small">${favs.map(
                (i) => html`<button class="pt" data-quick=${i.id} @click=${() => this._pick(i)}>
                  ${thumb(i, this.photos?.(i), 48)}<span class="ptn">${i.name}</span></button>`,
              )}</div></div>`
            : nothing}
        </div>
      </div>
    </div></nachschub-sheet>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      .fset {
        display: contents;
      }
      .ls {
        padding: 18px;
        display: grid;
        gap: 10px;
      }
      .lhead {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .lhead h2 {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cart {
        font-size: 26px;
      }
      .lx {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 20px;
        cursor: pointer;
      }
      .addbtn {
        flex: none;
        white-space: nowrap;
        border: 0;
        border-radius: 22px;
        height: 44px;
        padding: 0 18px;
        background: var(--n-green);
        color: #fff;
        font: inherit;
        font-weight: 700;
        font-size: 16px;
        cursor: pointer;
      }
      .cols {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 20px;
        align-items: start;
      }
      @media (max-width: 760px) {
        .cols {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      /* phone: compact header and buttons so nothing runs off the edge */
      @media (max-width: 600px) {
        .ls {
          padding: 16px 14px;
        }
        .lhead {
          gap: 8px;
        }
        .lhead h2 {
          font-size: 20px;
        }
        .cart {
          display: none;
        }
        .addbtn {
          padding: 0 14px;
          font-size: 15px;
        }
        .skip {
          padding: 0 10px;
          font-size: 12px;
        }
        .row {
          gap: 8px;
        }
      }
      .col {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
        min-width: 0;
      }
      .lbl {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 8px 2px 0;
      }
      .empty {
        color: var(--n-muted);
        padding: 12px 2px;
        font-weight: 600;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        border: 1px solid var(--n-border);
        border-radius: 14px;
        padding: 6px 10px 6px 6px;
        background: var(--n-bg);
      }
      .rmain {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        border: 0;
        background: none;
        color: var(--n-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
        padding: 0;
      }
      .rmain.static {
        cursor: default;
      }
      .wic {
        width: 46px;
        height: 46px;
        display: grid;
        place-items: center;
        font-size: 26px;
      }
      .rt {
        display: grid;
        min-width: 0;
      }
      .nm {
        font-weight: 700;
        font-size: 16px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
      }
      .who {
        flex: none;
        font-size: 12px;
        font-weight: 800;
        border-radius: 999px;
        padding: 4px 10px;
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      .x {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 20px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 16px;
        cursor: pointer;
      }
      .skip {
        flex: none;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        border-radius: 12px;
        min-height: 40px;
        padding: 0 12px;
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 10px;
        max-height: 70vh;
        overflow: auto;
      }
      .tiles.small {
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
      }
      .pt {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 12px 8px;
        border-radius: 16px;
        border: 1.5px solid var(--n-line);
        background: var(--n-bg);
        color: var(--n-text);
        font: inherit;
        cursor: pointer;
        min-height: 110px;
      }
      .ptn {
        font-weight: 700;
        font-size: 14px;
        text-align: center;
        overflow-wrap: anywhere;
      }
    `,
  ];
}
customElements.define("nachschub-list-sheet", NachschubListSheet);
