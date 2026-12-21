import { afterRelease } from "../longpress";
import { css, html, LitElement, nothing } from "lit";
import { restocks, unitSuffix } from "../format";
import { t } from "../i18n";
import { baseStyles } from "../styles";
import { thumb, uiStyles } from "../ui";
import "../ui";
import "./press";
import type { Item } from "../types";

/** A household member for "Für wen?" ("" = everybody). */
export interface Person {
  id: string;
  name: string;
  picture?: string;
}

/** Persons from Home Assistant (person.*), sorted by name. */
export function personsOf(states: Record<string, { entity_id: string; attributes: Record<string, any> }> | undefined): Person[] {
  return Object.values(states ?? {})
    .filter((s) => s.entity_id.startsWith("person."))
    .map((s) => ({ id: String(s.attributes.friendly_name ?? s.entity_id.slice(7)), name: String(s.attributes.friendly_name ?? s.entity_id.slice(7)), picture: s.attributes.entity_picture }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const COLORS = ["#3b6fb6", "#b65a8c", "#d08b2c", "#4a9c6d", "#7a5cc4", "#c25b3f"];

type Step = "main" | "many" | "list";

/**
 * Kitchen menu of a tile (tap): open one or more, put on the list for someone,
 * mark as empty. Editing hides behind a held button so children do not land there.
 * Emits `done` ({ text, undo? }), `edit` and `close`.
 */
export class NachschubKitchenMenu extends LitElement {
  static properties = {
    item: { attribute: false },
    api: { attribute: false },
    persons: { attribute: false },
    photo: {},
    lang: {},
    step: {},
    _n: { state: true },
    _who: { state: true },
    _busy: { state: true },
    _shield: { state: true },
  };
  declare item: Item;
  declare api: any;
  declare persons: Person[];
  declare photo?: string;
  declare lang: string;
  /** start directly in a step (e.g. "list" from the shopping list sheet) */
  declare step: Step;
  declare _n: number;
  declare _who: string;
  declare _busy: boolean;
  declare _shield: boolean;
  private _unshield?: () => void;

  constructor() {
    super();
    this.step = "main";
    this._n = 1;
    this._who = "";
    this._busy = false;
    this._shield = true;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unshield?.();
  }

  connectedCallback() {
    super.connectedCallback();
    // the tap that opened the menu must not also press a button in it
    this._shield = true;
    this._unshield = afterRelease(() => (this._shield = false));
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has("step") && this.step === "list") this._startList();
  }

  private _go(step: Step) {
    if (step === "many") this._n = Math.min(2, Math.max(1, this.item.bestand));
    if (step === "list") this._startList();
    this.step = step;
  }

  private _startList() {
    const i = this.item;
    this._n = i.vormerkung?.menge ?? Math.max(1, i.soll - i.bestand);
    this._who = i.vormerkung?.fuer ?? "";
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private async _run(fn: () => Promise<unknown>, done?: { text: string; undo?: () => Promise<unknown> }) {
    if (this._shield || this._busy) return;
    this._busy = true;
    try {
      await fn();
      if (done) this.dispatchEvent(new CustomEvent("done", { detail: done, bubbles: true, composed: true }));
      this._close();
    } catch (e) {
      this.dispatchEvent(new CustomEvent("failed", { detail: e, bubbles: true, composed: true }));
    } finally {
      this._busy = false;
    }
  }

  private _open(n: number) {
    const i = this.item;
    const lang = this.lang;
    return this._run(() => this.api.consume(i.id, n), { text: t("km_opened_n", lang, { name: i.name, n }) });
  }

  private _empty() {
    const i = this.item;
    const before = i.bestand;
    return this._run(() => this.api.setStock(i.id, 0), {
      text: t("km_emptied", this.lang, { name: i.name }),
      undo: () => this.api.setStock(i.id, before),
    });
  }

  private _toList() {
    const i = this.item;
    const prev = i.vormerkung;
    const who = this.persons?.find((p) => p.id === this._who)?.name ?? this._who;
    return this._run(() => this.api.addToList(i.id, this._n, this._who), {
      text: who ? t("km_listed_for", this.lang, { name: i.name, n: this._n, who }) : t("km_listed", this.lang, { name: i.name, n: this._n }),
      undo: () => (prev ? this.api.addToList(i.id, prev.menge, prev.fuer) : this.api.removeFromList(i.id)),
    });
  }

  private _offList() {
    const i = this.item;
    const prev = i.vormerkung;
    return this._run(() => this.api.removeFromList(i.id), {
      text: t("km_unlisted", this.lang, { name: i.name }),
      undo: () => (prev ? this.api.addToList(i.id, prev.menge, prev.fuer) : Promise.resolve()),
    });
  }

  private _edit() {
    if (this._shield) return;
    this.dispatchEvent(new CustomEvent("edit", { bubbles: true, composed: true }));
  }

  render() {
    const i = this.item;
    const lang = this.lang;
    const head = html`<div class="khead">
      ${thumb(i, this.photo, 56)}
      <div class="ktxt"><div class="kname">${i.name}</div>
        <div class="ksub">${restocks(i) ? t("have_target", lang, { b: i.bestand, s: `${i.soll}${unitSuffix(i)}` }) : `${i.bestand}${unitSuffix(i)} · ${t("stock_only", lang)}`}${
          i.vormerkung ? ` · ${t("km_on_list_n", lang, { n: i.vormerkung.menge })}` : ""}</div></div>
      <button class="kx" data-close aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button>
    </div>`;
    if (this.step === "many")
      return html`<nachschub-sheet @close=${() => this._close()}><div class="km">${head}
        <div class="klbl">${t("km_how_many_opened", lang)}</div>
        <div class="kstep"><nachschub-stepper big data-many .value=${this._n} .min=${1} .max=${Math.max(1, i.bestand)}
          @change=${(e: CustomEvent<number>) => (this._n = e.detail)}></nachschub-stepper></div>
        <div class="krow"><button class="kbtn" data-back @click=${() => (this.step = "main")}>${t("back", lang)}</button>
          <button class="kbtn primary" data-many-ok ?disabled=${i.bestand <= 0} @click=${() => this._open(this._n)}>${t("km_open_n", lang, { n: this._n })}</button></div>
      </div></nachschub-sheet>`;
    if (this.step === "list")
      return html`<nachschub-sheet @close=${() => this._close()}><div class="km">${head}
        <div class="klbl">${t("km_how_many", lang)}</div>
        <div class="kstep"><nachschub-stepper big data-list-n .value=${this._n} .min=${1} .max=${999}
          @change=${(e: CustomEvent<number>) => (this._n = e.detail)}></nachschub-stepper></div>
        <div class="klbl">${t("km_for_whom", lang)}</div>
        <div class="who">
          ${[...(this.persons ?? []), { id: "", name: t("km_everybody", lang) } as Person].map(
            (p, k) => html`<button class="p ${this._who === p.id ? "on" : ""}" data-who=${p.id} aria-pressed=${this._who === p.id ? "true" : "false"}
              @click=${() => (this._who = p.id)}>
              <span class="av" style="background:${p.id ? COLORS[k % COLORS.length] : "var(--n-muted)"}">${p.picture
                ? html`<img src=${p.picture} alt="" />`
                : p.id ? [...p.name][0]?.toUpperCase() : "🏠"}</span>
              <span class="pn">${p.name}</span></button>`,
          )}
        </div>
        <div class="krow">
          ${i.vormerkung
            ? html`<button class="kbtn" data-unlist @click=${() => this._offList()}>${t("km_unlist", lang)}</button>`
            : html`<button class="kbtn" data-back @click=${() => this._close()}>${t("cancel", lang)}</button>`}
          <button class="kbtn primary" data-list-ok @click=${() => this._toList()}>🛒 ${t("km_to_list_btn", lang)}</button></div>
      </div></nachschub-sheet>`;
    return html`<nachschub-sheet @close=${() => this._close()}><div class="km">${head}
      <div class="kbtns">
        <button class="big" data-k="one" ?disabled=${i.bestand <= 0} @click=${() => this._open(1)}>
          <span class="ic">➖</span><span><b>${t("km_open_one", lang)}</b><small>${t("km_open_one_sub", lang)}</small></span></button>
        <button class="big" data-k="many" ?disabled=${i.bestand <= 1} @click=${() => !this._shield && this._go("many")}>
          <span class="ic">🔢</span><span><b>${t("km_open_many", lang)}</b><small>${t("km_open_many_sub", lang)}</small></span></button>
        <button class="big primary" data-k="list" @click=${() => !this._shield && this._go("list")}>
          <span class="ic">🛒</span><span><b>${i.vormerkung ? t("km_list_change", lang) : t("km_to_list", lang)}</b><small>${t("km_to_list_sub", lang)}</small></span></button>
        <button class="big" data-k="empty" ?disabled=${i.bestand <= 0} @click=${() => this._empty()}>
          <span class="ic">🫙</span><span><b>${t("km_empty", lang)}</b><small>${restocks(i) ? t("km_empty_sub", lang) : t("km_empty_sub_stock", lang)}</small></span></button>
        <nachschub-press ms="900" @press-long=${() => this._edit()}>
          <button class="big edit" data-k="edit"><span class="ic">✏️</span><span><b>${t("km_edit", lang)}</b><small>${t("km_edit_sub", lang)}</small></span></button>
        </nachschub-press>
      </div>
    </div></nachschub-sheet>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      .km {
        padding: 18px;
        display: grid;
        gap: 12px;
      }
      .khead {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .ktxt {
        flex: 1;
        min-width: 0;
      }
      .kname {
        font-size: 22px;
        font-weight: 800;
        overflow-wrap: anywhere;
      }
      .ksub {
        color: var(--n-muted);
        font-size: 15px;
      }
      .kx {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 18px;
        cursor: pointer;
      }
      .kbtns {
        display: grid;
        gap: 10px;
      }
      .kbtns .big,
      nachschub-press .big {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 14px;
        text-align: left;
        border-radius: 16px;
        padding: 14px 16px;
        min-height: 64px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        cursor: pointer;
      }
      .big b {
        display: block;
        font-size: 18px;
      }
      .big small {
        display: block;
        font-size: 13px;
        color: var(--n-muted);
        margin-top: 2px;
      }
      .big .ic {
        flex: none;
        width: 32px;
        text-align: center;
        font-size: 24px;
      }
      .big.primary {
        background: var(--n-green);
        border-color: var(--n-green);
        color: #fff;
      }
      .big.primary small {
        color: #e3f5ea;
      }
      .big[disabled] {
        opacity: 0.4;
      }
      .big.edit {
        border-style: dashed;
        min-height: 52px;
        padding: 10px 16px;
        background: transparent;
      }
      .big.edit b {
        font-size: 15px;
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .klbl {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin-top: 4px;
      }
      .kstep {
        display: flex;
        justify-content: center;
      }
      .who {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 10px;
      }
      .p {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 12px 6px;
        border-radius: 18px;
        border: 2px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .p.on {
        border-color: var(--n-green);
        background: var(--n-green-bg);
      }
      .av {
        width: 52px;
        height: 52px;
        border-radius: 26px;
        display: grid;
        place-items: center;
        color: #fff;
        font-size: 22px;
        font-weight: 800;
        overflow: hidden;
      }
      .av img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .pn {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .krow {
        display: flex;
        gap: 10px;
        margin-top: 4px;
      }
      .kbtn {
        flex: 1;
        min-height: 52px;
        border-radius: 14px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-weight: 700;
        font-size: 16px;
        cursor: pointer;
      }
      .kbtn.primary {
        flex: 2;
        background: var(--n-green);
        border-color: var(--n-green);
        color: #fff;
      }
      .kbtn[disabled] {
        opacity: 0.4;
      }
    `,
  ];
}
customElements.define("nachschub-kitchen-menu", NachschubKitchenMenu);
