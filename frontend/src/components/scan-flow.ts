import { css, html, LitElement } from "lit";
import { renderSymbol } from "../symbols";
import type { BarcodeLookup } from "../api";
import { isValidEan } from "../format";
import { findByLabel, parseLabel } from "../label";
import { t } from "../i18n";
import { scanBarcode, type Gs1 } from "../scan";
import { baseStyles } from "../styles";
import type { Item } from "../types";
import "./artikel-form";

type Step = "scanning" | "manual" | "lookup" | "known" | "form" | "assign";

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
      this._step = known ? "known" : "form";
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
      this._step = "manual";
    }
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
      <div class="buttons"><button data-back @click=${() => (this._step = "form")}>${t("cancel", lang)}</button></div>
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
          : this._step === "form"
            ? html`<div class="formwrap"><button class="link" data-assign @click=${() => { this._filter = ""; this._step = "assign"; }}>${t("assign_ean", lang)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${lang}
                .prefill=${{ name: this._name(), ean: this._ean, packung: this._lookup?.product?.menge ?? null, gebinde: this._lookup?.product?.gebinde ?? 1, kategorie: this._lookup?.product?.kategorie ?? null, gruppe: this._lookup?.product?.gruppe ?? null }}
                .shops=${this.shops}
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
