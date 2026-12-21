import { css, html, LitElement, nothing } from "lit";
import { DEFAULT_SYMBOL, GROUP_SYMBOLS, renderSymbol, symbolForName } from "../symbols";
import { t } from "../i18n";
import { UNITS } from "../format";
import { resizeImage } from "../photos";
import { baseStyles } from "../styles";
import type { Item } from "../types";
import { DEFAULT_SYMBOLS, thumb, uiStyles } from "../ui";
import "../ui";

/** Categories (Open Food Facts) whose items usually carry a short shelf life. */
const FRESH = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i;

/** "Neuer Artikel": name, package chips, target/threshold, shops, group, photo. */
export class NachschubArtikelForm extends LitElement {
  static properties = {
    api: { attribute: false },
    groups: { attribute: false },
    shops: { attribute: false },
    lang: {},
    prefill: { attribute: false },
    hint: {},
    bought: { type: Boolean },
    _name: { state: true },
    _symbol: { state: true },
    _gruppe: { state: true },
    _soll: { state: true },
    _schwelle: { state: true },
    _gebinde: { state: true },
    _perish: { state: true },
    _days: { state: true },
    _sel: { state: true },
    _newShop: { state: true },
    _photo: { state: true },
    _kind: { state: true },
    defaultKind: {},
    quick: { type: Boolean },
    shop: {},
    _full: { state: true },
    _stock: { state: true },
    _mhd: { state: true },
    _unit: { state: true },
    _err: { state: true },
    _busy: { state: true },
  };
  declare api: any;
  declare groups: string[];
  declare shops: string[];
  declare lang: string;
  declare prefill?: { name?: string; ean?: string | null; packung?: string | null; gebinde?: number; kategorie?: string | null; gruppe?: string | null };
  declare hint?: string;
  /** created while shopping: nothing at home yet, so stock starts at 0 */
  declare bought?: boolean;
  declare _name: string;
  declare _symbol: string;
  declare _gruppe: string;
  declare _soll: number;
  declare _schwelle: number;
  declare _gebinde: number;
  declare _perish: boolean;
  declare _days: number;
  declare _sel: string[];
  declare _newShop: string;
  declare _photo?: string;
  /** "restock": regular item; "stock": stock only (never on the shopping list) */
  declare _kind: "restock" | "stock" | "once";
  /** preselected kind, e.g. "once" when scanning onto the list */
  declare defaultKind?: "restock" | "stock" | "once";
  /** in the shop: name, amount, once/regularly – the rest later ("Mehr …" opens everything) */
  declare quick?: boolean;
  /** the shop being shopped in: a new item is bought there */
  declare shop?: string;
  declare _full: boolean;
  declare _stock: number;
  declare _mhd: string;
  declare _unit: string;
  declare _err: string;
  declare _busy: boolean;
  /** the symbol was not picked by hand: it follows the name (brand, product type) and group */
  private _symAuto = true;

  constructor() {
    super();
    this.groups = [];
    this.shops = [];
    this._name = "";
    this._symbol = "📦";
    this._gruppe = "";
    this._soll = 1;
    this._schwelle = 0;
    this._gebinde = 1;
    this._perish = false;
    this._days = 3;
    this._sel = [];
    this._newShop = "";
    this._err = "";
    this._busy = false;
    this._kind = "restock";
    this._stock = 1;
    this._mhd = "";
    this._unit = "";
    this._full = false;
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has("prefill") && this.prefill?.name && !this._name) this._name = this.prefill.name;
    if (changed.has("prefill") && this.prefill?.gebinde && this.prefill.gebinde > 1) this._gebinde = this.prefill.gebinde;
    if (changed.has("prefill") && this.prefill?.gruppe && !this._gruppe) {
      const sug = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((g) => g.toLowerCase() === sug) ?? this.prefill.gruppe;
    }
    if (changed.has("prefill")) this._autoSymbol();
    if (changed.has("defaultKind") && this.defaultKind) this._kind = this.defaultKind;
    if (changed.has("shop") && this.shop && !this._sel.includes(this.shop)) this._sel = [...this._sel, this.shop];
    if (changed.has("prefill") && FRESH.test(this.prefill?.kategorie ?? "")) this._perish = true;
  }

  /** Pictogram from name/category ("Nutella" -> nut-nougat jar), else the group's, else the default. */
  private _autoSymbol() {
    if (!this._symAuto) return;
    const gs = this.prefill?.gruppe ? GROUP_SYMBOLS[this.prefill.gruppe] : undefined;
    this._symbol = symbolForName(this._name, this.prefill?.kategorie) ?? gs ?? DEFAULT_SYMBOL;
  }

  private _valid() {
    return this._name.trim() !== "" && this._soll >= 1;
  }

  private _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private async _pick(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      this._photo = await resizeImage(file);
    } catch (err) {
      this._err = err instanceof Error ? err.message : String(err);
    }
  }

  private _toggle(s: string) {
    this._sel = this._sel.includes(s) ? this._sel.filter((x) => x !== s) : [...this._sel, s];
  }

  private _addShop() {
    const s = this._newShop.trim();
    if (s && !this._sel.includes(s)) this._sel = [...this._sel, s];
    this._newShop = "";
  }

  private async _save() {
    if (!this._valid() || this._busy) return;
    this._busy = true;
    try {
      const p = this.prefill;
      const stockOnly = this._kind === "stock";
      const item: Item = await this.api.addItem(stockOnly ? {
        name: this._name.trim(),
        symbol: this._symbol.trim() || "📦",
        ...(this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {}),
        nachkauf: false,
        ...(this._unit.trim() ? { einheit: this._unit.trim() } : {}),
        soll: 1,
        bestand: this._stock,
        ...(this._mhd ? { mhd: this._mhd } : {}),
        ...(this._perish ? { verderblich: true, haltbarkeit_tage: this._days } : {}),
        ...(p?.ean ? { ean: p.ean } : {}),
        ...(p?.packung ? { packung: p.packung } : {}),
        ...(p?.kategorie ? { kategorie: p.kategorie } : {}),
      } : {
        name: this._name.trim(),
        symbol: this._symbol.trim() || "📦",
        ...(this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {}),
        soll: this._soll,
        ...(this._unit.trim() ? { einheit: this._unit.trim() } : {}),
        // a one-off is bought now: it starts empty so it is on the list
        ...(this.bought || this._kind === "once" ? { bestand: 0 } : {}),
        schwelle: this._kind === "once" ? 0 : this._schwelle,
        ...(this._kind === "once" ? { einmal: true } : {}),
        ...(this._gebinde > 1 ? { gebinde: this._gebinde } : {}),
        ...(this._perish ? { verderblich: true, haltbarkeit_tage: this._days } : {}),
        ...(this._sel.length ? { laeden: this._sel } : {}),
        ...(p?.ean ? { ean: p.ean } : {}),
        ...(p?.packung ? { packung: p.packung } : {}),
        ...(p?.kategorie ? { kategorie: p.kategorie } : {}),
      });
      if (this._photo) await this.api.setPhoto(item.id, this._photo);
      this.dispatchEvent(new CustomEvent("saved", { bubbles: true, composed: true, detail: item }));
      this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    } finally {
      this._busy = false;
    }
  }

  private _restockFields() {
    const lang = this.lang;
    const allShops = [...new Set([...(this.shops ?? []), ...this._sel])];
    return html`<div class="fields"><div class="two">
        <div class="card"><div class="lbl">${t(this._kind === "once" ? "once_amount" : "target", lang)}</div>
          <nachschub-stepper compact data-soll .value=${this._soll} .min=${1}
            @change=${(e: CustomEvent<number>) => (this._soll = e.detail)}></nachschub-stepper></div>
        ${this._kind === "once"
          ? html`<div class="card"><div class="hint">${t("once_hint", lang)}</div></div>`
          : html`<div class="card"><div class="lbl">${t("threshold_long", lang)}</div>
              <nachschub-stepper compact data-schwelle .value=${this._schwelle} .min=${0}
                @change=${(e: CustomEvent<number>) => (this._schwelle = e.detail)}></nachschub-stepper></div>`}
      </div>
      <div class="card">
        <div class="lbl">${t("stores", lang)} (${t("stores_hint", lang)})</div>
        <div class="chips-wrap">
          ${allShops.map((s) => html`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
            @click=${() => this._toggle(s)}>${s}</button>`)}
        </div>
        <div class="row-actions">
          <input class="field" data-new-shop .value=${this._newShop} placeholder=${t("new_shop", lang)}
            @input=${(e: Event) => (this._newShop = (e.target as HTMLInputElement).value)} />
          <button class="btn" data-add-shop @click=${() => this._addShop()}>${t("add", lang)}</button>
        </div>
      </div>
      <div class="card">
        <div class="lbl">${t("pack_size", lang)}</div>
        <nachschub-stepper compact data-gebinde .value=${this._gebinde} .min=${1}
          @change=${(e: CustomEvent<number>) => (this._gebinde = e.detail)}></nachschub-stepper>
        <div class="hint">${t("pack_hint", lang)}</div>
      </div>
      ${this._perishCard()}</div>`;
  }

  private _perishCard() {
    const lang = this.lang;
    return html`<div class="card">
        <button class="chipx ${this._perish ? "on" : ""}" data-perish
          @click=${() => (this._perish = !this._perish)}>${t(this._kind === "stock" ? "perishable_stock" : "perishable", lang)}</button>
        <div class="mrow2" ?hidden=${!this._perish}><span>${t("shelf_default", lang)}</span>
          <nachschub-stepper compact data-days .value=${this._days} .min=${1}
            @change=${(e: CustomEvent<number>) => (this._days = e.detail)}></nachschub-stepper></div>
      </div>`;
  }

  /** Stock only: how many are there now, and until when are they good. */
  private _stockFields() {
    const lang = this.lang;
    return html`<div class="fields"><div class="two">
        <div class="card"><div class="lbl">${t("stock_now", lang)}</div>
          <nachschub-stepper compact data-stock .value=${this._stock} .min=${0}
            @change=${(e: CustomEvent<number>) => (this._stock = e.detail)}></nachschub-stepper></div>
        <div class="card"><label class="lbl">${t("mhd_optional", lang)}
          <input class="field" type="date" data-mhd .value=${this._mhd}
            @input=${(e: Event) => (this._mhd = (e.target as HTMLInputElement).value)} /></label></div>
      </div>
      ${this._perishCard()}</div>`;
  }

  /** Shop variant: what you need standing at the shelf, nothing more. */
  private _quickForm() {
    const lang = this.lang;
    const p = this.prefill;
    const fake = { name: this._name || "?", symbol: this._symbol } as Item;
    const once = this._kind !== "restock";
    return html`<div class="form quick" data-quick-form>
      <div class="fhead"><h2>${t("new_item", lang)}</h2>
        <button class="fx" data-close aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button></div>
      <div class="card">
        <div class="namerow">
          ${thumb(fake, this._photo, 56)}
          <label class="grow">${t("name", lang)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(e: Event) => { this._name = (e.target as HTMLInputElement).value; this._autoSymbol(); }} /></label>
        </div>
        ${p?.packung || this.hint ? html`<div class="tags">
          ${p?.packung ? html`<span class="tag">${p.packung}</span>` : nothing}
          ${this.hint ? html`<span class="hint">${this.hint}</span>` : nothing}</div>` : nothing}
      </div>
      <div class="card qrow">
        <div class="lbl">${t("qf_amount", lang)}</div>
        <nachschub-stepper data-soll .value=${this._soll} .min=${1}
          @change=${(e: CustomEvent<number>) => (this._soll = e.detail)}></nachschub-stepper>
      </div>
      <div class="kinds two" role="radiogroup" aria-label=${t("kind", lang)}>
        ${(["once", "restock"] as const).map((k) => html`<button class="kindbtn ${(k === "once") === once ? "on" : ""}"
          role="radio" aria-checked=${(k === "once") === once ? "true" : "false"} data-kind=${k}
          @click=${() => (this._kind = k)}>
          <span class="kt">${t(k === "once" ? "kind_once" : "qf_restock", lang)}</span>
          <span class="ks">${t(k === "once" ? "qf_once_sub" : "qf_restock_sub", lang, { shop: this.shop ?? "" })}</span></button>`)}
      </div>
      <div class="err">${this._err}</div>
      <div class="row-actions three">
        <button class="btn" data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
        <button class="btn" data-more @click=${() => (this._full = true)}>${t("qf_more", lang)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${t("save", lang)}</button>
      </div>
    </div>`;
  }

  render() {
    if (this.quick && !this._full) return this._quickForm();
    const lang = this.lang;
    const p = this.prefill;
    const fake = { name: this._name || "?", symbol: this._symbol } as Item;
    return html`<div class="form">
      <div class="fhead"><h2>${t("new_item", lang)}</h2>
        <button class="fx" data-close aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button></div>
      <div class="card">
        <div class="namerow">
          ${thumb(fake, this._photo, 56)}
          <label class="grow">${t("name", lang)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(e: Event) => { this._name = (e.target as HTMLInputElement).value; this._autoSymbol(); }} /></label>
        </div>
        <div class="tags">
          ${p?.packung ? html`<span class="tag">${p.packung}</span>` : nothing}
          ${p?.kategorie ? html`<span class="tag">${p.kategorie}</span>` : nothing}
          ${this.hint ? html`<span class="hint">${this.hint}</span>` : nothing}
        </div>
      </div>
      <div class="kinds" role="radiogroup" aria-label=${t("kind", lang)}>
        ${(["once", "restock", "stock"] as const).map((k) => html`<button class="kindbtn ${this._kind === k ? "on" : ""}"
          role="radio" aria-checked=${this._kind === k ? "true" : "false"} data-kind=${k}
          @click=${() => (this._kind = k)}>
          <span class="kt">${t(`kind_${k === "restock" ? "restock" : k === "stock" ? "stock" : "once"}`, lang)}</span>
          <span class="ks">${t(`kind_${k === "restock" ? "restock" : k === "stock" ? "stock" : "once"}_sub`, lang)}</span></button>`)}
      </div>
      ${this._kind === "stock" ? this._stockFields() : this._restockFields()}
      <div class="card">
        <div class="lbl">${t("group", lang)}</div>
        <nachschub-picker data-group .allowNone=${true} .options=${this.groups ?? []} .value=${this._gruppe}
          .placeholder=${t("new_group", lang)} .addLabel=${t("add", lang)}
          @change=${(e: CustomEvent<string>) => (this._gruppe = e.detail)}></nachschub-picker>
      </div>
      ${p?.ean
        ? nothing
        : html`<div class="card">
            <div class="lbl">${t("unit", lang)}</div>
            <nachschub-picker data-unit .allowNone=${true} .options=${UNITS} .value=${this._unit}
              .placeholder=${t("unit", lang)} .addLabel=${t("add", lang)}
              @change=${(e: CustomEvent<string>) => (this._unit = e.detail)}></nachschub-picker>
            <div class="hint">${t("unit_hint", lang)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${t("symbol", lang)}</div>
        <nachschub-picker data-symbol .symbols=${true} .options=${DEFAULT_SYMBOLS} .value=${this._symbol}
          .placeholder=${t("new_symbol", lang)} .addLabel=${t("add", lang)}
          @change=${(e: CustomEvent<string>) => { this._symbol = e.detail || "📦"; this._symAuto = false; }}></nachschub-picker>
      </div>
      <div class="err">${this._err}</div>
      <label class="btn photo">${p?.ean ? t("photo", lang) : t("photo_no_barcode", lang)}
        <input type="file" accept="image/*" capture="environment" hidden data-photo @change=${(e: Event) => this._pick(e)} /></label>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._close()}>${t("cancel", lang)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${t("save", lang)}</button>
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .form {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 12px;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 28px;
      }
      .card {
        background: var(--n-surface);
        border: 1px solid var(--n-border);
        border-radius: 16px;
        padding: 14px;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        min-width: 0;
      }
      .two {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px;
      }
      .namerow {
        display: flex;
        gap: 12px;
        align-items: flex-end;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: var(--n-muted);
      }
      .lbl {
        font-size: 13px;
        font-weight: 700;
      }
      .two .lbl {
        min-height: 2.4em;
      }
      .fields {
        display: contents;
      }
      .fhead {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .fhead h2 {
        flex: 1;
        min-width: 0;
      }
      .fx {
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
      .kinds {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      .row-actions.three .btn {
        padding-left: 8px;
        padding-right: 8px;
      }
      .row-actions.three .btn.primary {
        flex: 1.4;
      }
      .kinds.two {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .qrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .kindbtn {
        display: grid;
        align-content: start;
        gap: 4px;
        text-align: left;
        padding: 10px 11px;
        min-height: 44px;
        border-radius: 16px;
        border: 2px solid var(--n-border);
        background: var(--n-surface);
        font-family: inherit;
      }
      .kindbtn.on {
        border-color: var(--n-green);
        background: var(--n-green-bg);
      }
      .kt {
        font-weight: 700;
        font-size: 15px;
      }
      .ks {
        font-size: 12.5px;
        color: var(--n-muted);
      }
      .mrow2[hidden] {
        display: none;
      }
      .mrow2 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 14px;
      }
      .tags {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .tag {
        background: var(--n-bg);
        border-radius: 10px;
        padding: 4px 10px;
        font-size: 13px;
        font-weight: 600;
      }
      .hint {
        font-size: 13px;
        color: var(--n-muted);
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .photo {
        text-align: center;
      }
      .err {
        color: var(--n-red-text);
      }
    `,
  ];
}
customElements.define("nachschub-artikel-form", NachschubArtikelForm);
