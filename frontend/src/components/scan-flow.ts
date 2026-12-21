import { css, html, LitElement } from "lit";
import { renderSymbol } from "../symbols";
import type { BarcodeLookup } from "../api";
import { isValidEan } from "../format";
import { findByLabel, parseLabel } from "../label";
import { listItems, matchCandidates, type MatchCandidate } from "../match";
import { t } from "../i18n";
import { scanBarcode, type Gs1 } from "../scan";
import { baseStyles } from "../styles";
import type { Item } from "../types";
import "./artikel-form";

type Step = "scanning" | "manual" | "lookup" | "known" | "form" | "assign" | "match";

/** Scan (or type) an EAN, then add the item or point to the existing one. */
export class NachschubScanFlow extends LitElement {
  static properties = {
    api: { attribute: false },
    items: { attribute: false },
    shops: { attribute: false },
    lang: {},
    openable: { type: Boolean },
    mode: {},
    wishName: {},
    _step: { state: true },
    _ean: { state: true },
    _lookup: { state: true },
    _err: { state: true },
    _filter: { state: true },
  };
  declare api: any;
  declare items: Item[];
  declare shops: string[];
  declare lang: string;
  declare openable: boolean;
  /** add: create/show items; buy: into the basket; list: onto the shopping list */
  declare mode: "add" | "buy" | "list";
  /** name of the wish being bought: the form starts with it when no database knows the code */
  declare wishName: string;
  declare _step: Step;
  declare _ean: string;
  private _gs1?: Gs1;
  declare _lookup?: BarcodeLookup;
  declare _err: string;
  declare _filter: string;
  /** where "back" in the assign list leads: the match question or the form */
  private _from: "form" | "match" = "form";

  constructor() {
    super();
    this.items = [];
    this.shops = [];
    this._step = "scanning";
    this._ean = "";
    this._err = "";
    this._filter = "";
    this.openable = false;
    this.mode = "add";
  }

  connectedCallback() {
    super.connectedCallback();
    void this._scan();
  }

  /** Known items go straight back to the card (basket or list), no "known" step. */
  private _direct(): boolean {
    return this.mode === "buy" || this.mode === "list";
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private async _scan() {
    this._step = "scanning";
    const lang = this.lang;
    const res = await scanBarcode(this.api?.hass, {
      title: t("scan_title", lang),
      description: t("scan_desc", lang),
      alternativeLabel: t("manual_ean", lang),
    });
    if (res.status === "cancelled") return this._close();
    if (res.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const labelId = parseLabel(res.raw ?? res.code);
    if (labelId) return this._label(labelId);
    this._ean = res.code;
    this._gs1 = res.gs1;
    await this._doLookup();
  }

  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  private _label(id: string) {
    const item = findByLabel(this.items ?? [], id);
    if (!item) {
      this._err = t("label_unknown", this.lang);
      this._step = "manual";
      return;
    }
    if (this._direct() && item.status === "aktiv") {
      this.dispatchEvent(new CustomEvent("item-scanned", { detail: item.id, bubbles: true, composed: true }));
      this._close();
      return;
    }
    if (this.openable && item.status !== "archiviert") {
      this.dispatchEvent(new CustomEvent("open-item", { detail: item.id, bubbles: true, composed: true }));
      this._close();
      return;
    }
    this._lookup = { known_item_id: item.id, product: null, lookup_failed: false };
    this._step = "known";
  }

  private async _doLookup() {
    if (!isValidEan(this._ean)) {
      this._err = t("invalid_ean", this.lang);
      this._step = "manual";
      return;
    }
    this._step = "lookup";
    this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean);
      const known = this._lookup?.known_item_id;
      if (known && this._direct()) {
        this._announce();
        this.dispatchEvent(new CustomEvent("item-scanned", { detail: known, bubbles: true, composed: true }));
        this._close();
        return;
      }
      // stock card lookup: a known item opens its menu right away (correct stock, MHD, −1 while cooking)
      const hit = known && this.openable ? this.items?.find((i) => i.id === known) : undefined;
      if (hit && hit.status !== "archiviert") {
        this._announce();
        this.dispatchEvent(new CustomEvent("open-item", { detail: hit.id, bubbles: true, composed: true }));
        this._close();
        return;
      }
      this._step = known ? "known" : this._matchStep() ? "match" : "form";
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
      this._step = "manual";
    }
  }

  /** Buying or listing an unknown code: first ask whether it is an existing item (other shop, other brand). */
  private _matchStep(): boolean {
    if (!this._direct() || this.wishName) return false;
    if (this._matches().length > 0) return true;
    // a product the database knows but nothing of ours resembles is new (Haribo ≠ Spaghetti);
    // only a code nobody knows (e.g. a counter label) offers the shopping list to pick from
    return this.mode === "buy" && !this._lookup?.product && listItems(this.items).length > 0;
  }

  private _matches(): MatchCandidate[] {
    return matchCandidates(this._lookup?.product, this.items);
  }

  private _match() {
    const lang = this.lang;
    const hits = this._matches();
    const hitIds = new Set(hits.map((h) => h.item.id));
    // nothing fits by name: the shopping list is short, offer it to tap
    const rest = hits.length ? [] : this.mode === "buy" ? listItems(this.items).filter((i) => !hitIds.has(i.id)) : [];
    const p = this._lookup?.product;
    return html`<div class="manual match" data-match>
      <h2>${t("match_title", lang)}</h2>
      <div class="scanned">${p ? this._name() : t("match_unknown_code", lang, { ean: this._ean })}</div>
      ${hits.length
        ? html`<div class="hits">${hits.map(
            (h) => html`<button class="hit ${h.onList ? "on" : ""}" data-match-to=${h.item.id} @click=${() => this._assignTo(h.item.id)}>
              <span class="sym">${renderSymbol(h.item.symbol)}</span>
              <span class="hn">${h.item.name}</span>
              ${h.onList ? html`<span class="tag">${t("match_on_list", lang)}</span>` : ""}</button>`,
          )}</div>`
        : html`<div class="sub">${t("match_list_hint", lang)}</div>
            <div class="cands">${rest.map((i) => html`<button data-match-to=${i.id} @click=${() => this._assignTo(i.id)}>${renderSymbol(i.symbol)} ${i.name}</button>`)}</div>`}
      <div class="sub">${t("match_note", lang)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-match-other @click=${() => { this._filter = ""; this._from = "match"; this._step = "assign"; }}>${t("match_other", lang)}</button>
        <button data-match-new @click=${() => (this._step = "form")}>${t("match_new", lang)}</button>
      </div>
    </div>`;
  }

  private _name(): string {
    const p = this._lookup?.product;
    if (!p) return this.wishName ?? "";
    return p.marke && !p.name.toLowerCase().includes(p.marke.toLowerCase())
      ? `${p.marke} ${p.name}`
      : p.name;
  }

  private _hint(): string {
    const lang = this.lang;
    const l = this._lookup;
    if (l?.variable) return t("hint_variable", lang);
    if (l?.lookup_failed) return t("hint_offline", lang);
    if (!l?.product) return t("hint_not_found", lang);
    const src = l.product.quelle;
    return t(src === "obf" ? "from_obf" : src === "opf" ? "from_opf" : "from_off", lang);
  }

  private async _reactivate(id: string) {
    try {
      await this.api.updateItem(id, { status: "aktiv" });
      this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }

  /** Extra data from a GS1 label (best-before date, weight, price) for the receiver. */
  private _announce() {
    if (this._gs1) this.dispatchEvent(new CustomEvent("scan-info", { detail: this._gs1, bubbles: true, composed: true }));
  }

  private async _assignTo(id: string) {
    try {
      await this.api.addEan(id, this._ean);
      if (this._direct()) {
        this._announce();
        this.dispatchEvent(new CustomEvent("item-scanned", { detail: id, bubbles: true, composed: true }));
      }
      this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }

  private _assign() {
    const lang = this.lang;
    const f = this._filter.trim().toLowerCase();
    const cands = this.items.filter((i) => i.status !== "archiviert" && i.name.toLowerCase().includes(f));
    return html`<div class="manual"><div>${t("assign_title", lang, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${t("merge_filter", lang)}
        @input=${(e: Event) => (this._filter = (e.target as HTMLInputElement).value)} />
      <div class="cands">${cands.map((i) => html`<button data-assign-to=${i.id} @click=${() => this._assignTo(i.id)}>${renderSymbol(i.symbol)} ${i.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => (this._step = this._from)}>${t("cancel", lang)}</button></div>
    </div>`;
  }

  private _known() {
    const lang = this.lang;
    const id = this._lookup!.known_item_id!;
    const item = this.items.find((i) => i.id === id);
    return html`<div class="known">
      <div>${t("known_item", lang, { name: item?.name ?? id })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${item && item.status !== "aktiv"
          ? html`<button data-reactivate class="primary" @click=${() => this._reactivate(id)}>${t("reactivate", lang)}</button>`
          : ""}
        ${this.openable
          ? html`<button data-open @click=${() => { this.dispatchEvent(new CustomEvent("open-item", { detail: id, bubbles: true, composed: true })); this._close(); }}>${t("open", lang)}</button>`
          : ""}
        <button data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
      </div>
    </div>`;
  }

  private _manual() {
    const lang = this.lang;
    return html`<div class="manual">
      <h2>${t("manual_ean", lang)}</h2>
      <input inputmode="numeric" placeholder=${t("ean", lang)} .value=${this._ean}
        @input=${(e: Event) => (this._ean = (e.target as HTMLInputElement).value.trim())} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
        <button data-ok class="primary" ?disabled=${!isValidEan(this._ean)}
          @click=${() => this._doLookup()}>${t("ok", lang)}</button>
      </div>
    </div>`;
  }

  render() {
    const lang = this.lang;
    return html`<div class="flow">
      ${this._step === "manual"
        ? this._manual()
        : this._step === "known"
          ? this._known()
          : this._step === "assign"
            ? this._assign()
          : this._step === "match"
            ? this._match()
          : this._step === "form"
            ? html`<div class="formwrap"><button class="link" data-assign @click=${() => { this._filter = ""; this._from = "form"; this._step = "assign"; }}>${t("assign_ean", lang)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${lang}
                .prefill=${{ name: this._name(), ean: this._ean, packung: this._lookup?.product?.menge ?? null, gebinde: this._lookup?.product?.gebinde ?? 1, kategorie: this._lookup?.product?.kategorie ?? null, gruppe: this._lookup?.product?.gruppe ?? null }}
                .shops=${this.shops}
                .defaultKind=${this.mode === "list" ? "once" : undefined}
                .hint=${this._hint()}
                ?bought=${this._direct()}
                @saved=${(e: CustomEvent<Item>) => {
                  if (!this._direct()) return;
                  this._announce();
                  this.dispatchEvent(new CustomEvent("item-created", { detail: e.detail, bubbles: true, composed: true }));
                }}
                .groups=${[...new Set(this.items.map((i) => i.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>`
            : html`<div class="wait">${t("looking_up", lang)}</div>`}
    </div>`;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .flow,
      .known,
      .manual {
        background: var(--n-surface);
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 10px;
      }
      .formwrap {
        display: grid;
        gap: 10px;
      }
      .link {
        border: 0;
        background: none;
        color: var(--n-accent-text);
        font-weight: 700;
        text-align: left;
        padding: 4px 0;
        cursor: pointer;
      }
      .cands {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        max-height: 240px;
        overflow: auto;
      }
      .wait {
        padding: 16px;
      }
      .match h2 {
        margin: 0;
        font-size: 20px;
      }
      .scanned {
        font-weight: 600;
        color: var(--n-muted);
      }
      .hits {
        display: grid;
        gap: 8px;
      }
      .hit {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 56px;
        padding: 8px 14px;
        border: 1.5px solid var(--n-line);
        border-radius: 14px;
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-size: 18px;
        font-weight: 700;
        text-align: left;
        cursor: pointer;
      }
      .hit.on {
        border-color: color-mix(in srgb, var(--n-green) 45%, var(--n-surface));
        background: var(--n-green-bg);
      }
      .hit .sym {
        font-size: 28px;
        line-height: 1;
        flex: none;
      }
      .hit .hn {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hit .tag {
        flex: none;
        font-size: 12px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--n-green);
        color: #fff;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
      }
      input {
        font-size: 20px;
        padding: 10px;
        border: 1px solid var(--n-line);
        border-radius: 10px;
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      button {
        border: 1px solid var(--n-line);
        background: var(--n-surface);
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
      .err {
        color: var(--n-red-text);
      }
    `,
  ];
}
customElements.define("nachschub-scan-flow", NachschubScanFlow);
