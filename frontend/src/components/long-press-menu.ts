import { afterRelease } from "../longpress";
import { css, html, LitElement, nothing } from "lit";
import { renderSymbol } from "../symbols";
import { t } from "../i18n";
import { addDays, isoDate, mhdBadge, parseIso, shortDate } from "../mhd";
import { restocks, unitSuffix, UNITS } from "../format";
import { LABEL_CSS, labelDocument, labelHtml, printDocument, SHEET_SIZE, type LabelFormat } from "../label";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { resizeImage } from "../photos";
import { baseStyles } from "../styles";
import { DEFAULT_SYMBOLS, thumb, uiStyles } from "../ui";
import "../ui";
import type { Item, Status } from "../types";

type Editor = "target" | "threshold" | "pack" | "group" | "name_symbol" | "stores" | "shelf_life" | "merge" | "add_stock" | "unit" | "label";

/** Long-press menu of an item (sheet): quick steppers, sub-editors, pause, archive. */
export class NachschubItemMenu extends LitElement {
  static properties = {
    item: { attribute: false },
    api: { attribute: false },
    groups: { attribute: false },
    shops: { attribute: false },
    items: { attribute: false },
    _mergeTo: { state: true },
    _shield: { state: true },
    _sure: { state: true },
    _more: { state: true },
    photo: {},
    lang: {},
    _mode: { state: true },
    _n: { state: true },
    _stock: { state: true },
    _text: { state: true },
    _sym: { state: true },
    _sel: { state: true },
    _perish: { state: true },
    _newShop: { state: true },
    _busy: { state: true },
    _err: { state: true },
    _date: { state: true },
    _fmt: { state: true },
    _withDate: { state: true },
  };
  declare item: Item;
  declare api: any;
  declare groups: string[];
  declare shops: string[];
  declare items: Item[];
  declare _mergeTo: string;
  declare _shield: boolean;
  /** "Archivieren" was tapped once: the second tap archives */
  declare _sure: boolean;
  private _unshield?: () => void;
  declare _more: boolean;
  private _flushTimer?: ReturnType<typeof setTimeout>;
  declare photo?: string;
  declare lang: string;
  declare _mode: Editor | "";
  declare _n: number;
  declare _stock: number;
  declare _text: string;
  declare _sym: string;
  declare _sel: string[];
  declare _perish: boolean;
  declare _newShop: string;
  declare _busy: boolean;
  declare _err: string;
  declare _date: string;
  declare _fmt: LabelFormat;
  declare _withDate: boolean;
  private _init = false;

  constructor() {
    super();
    this._mode = "";
    this._n = 0;
    this._stock = 0;
    this._text = "";
    this._sym = "";
    this._sel = [];
    this._perish = false;
    this._newShop = "";
    this._busy = false;
    this._err = "";
    this._date = "";
    this.groups = [];
    this.shops = [];
    this.items = [];
    this._mergeTo = "";
    this._more = false;
    this._shield = true;
    this._sure = false;
  }

  connectedCallback() {
    super.connectedCallback();
    // the finger that opened the menu may still land on it: swallow touches briefly
    this._shield = true;
    this._unshield = afterRelease(() => (this._shield = false));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unshield?.();
    this._flushStock();
  }

  /** "Bestand setzen" applies itself shortly after the last tap. */
  private _setStockSoon(n: number) {
    this._stock = n;
    clearTimeout(this._flushTimer);
    this._flushTimer = setTimeout(() => this._flushStock(), 700);
  }

  private _flushStock() {
    if (this._flushTimer === undefined) return;
    clearTimeout(this._flushTimer);
    this._flushTimer = undefined;
    if (this._stock !== this.item.bestand) void this._guard(() => this.api.setStock(this.item.id, this._stock));
  }

  willUpdate() {
    if (!this._init && this.item) {
      this._init = true;
      this._stock = this.item.bestand;
    }
  }

  private _close() {
    this._flushStock();
    this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
  }

  private _open(m: Editor) {
    const i = this.item;
    this._mode = m;
    this._err = "";
    this._n =
      m === "target" ? i.soll : m === "threshold" ? i.schwelle : m === "pack" ? i.gebinde
        : m === "add_stock" || m === "label" ? 1 : i.haltbarkeit_tage ?? 7;
    // added pieces: dated by the usual shelf life, editable
    this._date = m === "add_stock" && i.haltbarkeit_tage ? isoDate(addDays(new Date(), i.haltbarkeit_tage)) : "";
    this._text = m === "group" ? i.gruppe ?? "" : m === "merge" ? "" : m === "unit" ? i.einheit ?? "" : i.name;
    if (m === "label") {
      this._fmt = "small";
      // freezer bags and home-made portions carry the date they were filled
      this._withDate = !restocks(i) || i.gruppe === "Tiefkühl";
      this._date = isoDate(new Date());
    }
    this._mergeTo = "";
    this._sym = i.symbol;
    this._sel = [...i.laeden];
    this._perish = i.verderblich;
    this._newShop = "";
  }

  private async _guard(fn: () => Promise<unknown>): Promise<boolean> {
    this._busy = true;
    try {
      await fn();
      return true;
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
      return false;
    } finally {
      this._busy = false;
    }
  }

  private async _doClose(fn: () => Promise<unknown>) {
    if (this._busy) return;
    if (await this._guard(fn)) this._close();
  }

  private _valid(): boolean {
    if (this._mode === "target" || this._mode === "pack" || this._mode === "add_stock" || this._mode === "label") return this._n >= 1;
    if (this._mode === "name_symbol") return this._text.trim() !== "";
    if (this._mode === "merge") return this._mergeTo !== "";
    return true;
  }

  private _save() {
    if (!this._valid()) return;
    const id = this.item.id;
    const calls: Record<Editor, () => Promise<unknown>> = {
      target: () => this.api.updateItem(id, { soll: this._n }),
      threshold: () => this.api.updateItem(id, { schwelle: this._n }),
      pack: () => this.api.updateItem(id, { gebinde: this._n }),
      merge: () => this.api.mergeItem(id, this._mergeTo),
      group: () => this.api.updateItem(id, { gruppe: this._text.trim() }),
      name_symbol: () =>
        this.api.updateItem(id, { name: this._text.trim(), symbol: this._sym.trim() || this.item.symbol }),
      stores: () => this.api.updateItem(id, { laeden: this._sel }),
      add_stock: () => this.api.restock(id, this.item.bestand + this._n, this._date || undefined),
      unit: () => this.api.updateItem(id, { einheit: this._text.trim() || null }),
      label: async () => printDocument(labelDocument(this.item, this._labelOpts())),
      shelf_life: () =>
        this.api.updateItem(id, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null }),
    };
    return this._doClose(calls[this._mode as Editor]);
  }

  private _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : undefined, lang: this.lang };
  }

  private _labelBody() {
    const lang = this.lang;
    const max = this._fmt === "a4" ? SHEET_SIZE : 50;
    return html`<div class="labelbody">
      <div class="chips-wrap">
        ${(["small", "a4"] as LabelFormat[]).map((f) => html`<button class="chipx ${this._fmt === f ? "on" : ""}" data-label-fmt=${f}
          @click=${() => { this._fmt = f; this._n = Math.min(this._n, f === "a4" ? SHEET_SIZE : 50); }}>${t(f === "a4" ? "label_a4" : "label_small", lang)}</button>`)}
      </div>
      <div class="mrow"><span>${t("label_count", lang)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${max}
          @change=${(e: CustomEvent<number>) => (this._n = Math.min(max, e.detail))}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(e: Event) => (this._withDate = (e.target as HTMLInputElement).checked)} /> ${t("label_with_date", lang)}</label>
        ${this._withDate
          ? html`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(e: Event) => (this._date = (e.target as HTMLInputElement).value)} />`
          : nothing}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${unsafeHTML(`<style>${LABEL_CSS}</style>` + labelHtml(this.item, this._labelOpts()))}</div>
      <div class="sub">${t("label_sub", lang)}</div>
    </div>`;
  }

  private async _setStatus(status: Status) {
    const previous = this.item.status;
    const ok = await this._guard(() => this.api.updateItem(this.item.id, { status }));
    if (!ok) return;
    this.dispatchEvent(
      new CustomEvent("status-changed", {
        bubbles: true,
        composed: true,
        detail: { itemId: this.item.id, name: this.item.name, previous },
      }),
    );
    this._close();
  }

  private async _pickPhoto(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    await this._guard(async () => this.api.setPhoto(this.item.id, await resizeImage(file)));
  }

  private _toggleShop(s: string) {
    this._sel = this._sel.includes(s) ? this._sel.filter((x) => x !== s) : [...this._sel, s];
  }

  private _addShop() {
    const s = this._newShop.trim();
    if (!s) return;
    if (!this._sel.includes(s)) this._sel = [...this._sel, s];
    this._newShop = "";
  }

  private _sub(): string {
    const i = this.item;
    const lang = this.lang;
    const parts = [
      restocks(i)
        ? t("stock_of", lang, { a: i.bestand, b: `${i.soll}${unitSuffix(i)}` })
        : `${t("stock_now", lang)} ${i.bestand}${unitSuffix(i)} · ${t("stock_only", lang)}`,
    ];
    const b = mhdBadge(i.mhd, lang);
    if (i.mhd) parts.push(t("mhd_short", lang, { x: b ? b.text : i.mhd }));
    if (i.laeden.length) parts.push(i.laeden.join(", "));
    return parts.join(" · ");
  }

  private _editor() {
    const lang = this.lang;
    const m = this._mode as Editor;
    const body =
      m === "target" || m === "threshold" || m === "pack"
        ? html`<nachschub-stepper big .value=${this._n} .min=${m === "threshold" ? 0 : 1}
            @change=${(e: CustomEvent<number>) => (this._n = e.detail)}></nachschub-stepper>
            ${m === "pack" ? html`<div class="sub">${t("pack_hint", lang)}</div>` : nothing}`
        : m === "group"
          ? html`<nachschub-picker data-group .allowNone=${true} .options=${this.groups} .value=${this._text}
                .placeholder=${t("new_group", lang)} .addLabel=${t("add", lang)}
                @change=${(e: CustomEvent<string>) => (this._text = e.detail)}></nachschub-picker>`
          : m === "name_symbol"
            ? html`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${t("name", lang)}
                  @input=${(e: Event) => (this._text = (e.target as HTMLInputElement).value)} />
                <nachschub-picker data-symbol .symbols=${true} .options=${DEFAULT_SYMBOLS} .value=${this._sym}
                  .placeholder=${t("new_symbol", lang)} .addLabel=${t("add", lang)}
                  @change=${(e: CustomEvent<string>) => (this._sym = e.detail || this.item.symbol)}></nachschub-picker>
                <label class="btn photo-btn">${t("photo", lang)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(e: Event) => this._pickPhoto(e)} /></label>
                ${this.photo
                  ? html`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${t("remove_photo", lang)}</button>`
                  : nothing}</div>`
            : m === "merge"
              ? this._mergeBody()
            : m === "label"
              ? this._labelBody()
            : m === "unit"
              ? html`<nachschub-picker data-unit .allowNone=${true} .options=${[...new Set([...UNITS, ...(this.item.einheit ? [this.item.einheit] : [])])]}
                    .value=${this._text} .placeholder=${t("unit", lang)} .addLabel=${t("add", lang)}
                    @change=${(e: CustomEvent<string>) => (this._text = e.detail)}></nachschub-picker>
                  <div class="sub">${t("unit_hint", lang)}</div>`
            : m === "add_stock"
              ? html`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
                    @change=${(e: CustomEvent<number>) => (this._n = e.detail)}></nachschub-stepper>
                  <label class="dl">${t("mhd_optional", lang)}
                    <input class="field" type="date" data-add-mhd .value=${this._date}
                      @input=${(e: Event) => (this._date = (e.target as HTMLInputElement).value)} /></label>
                  <div class="sub">${t("add_stock_sub", lang)}</div></div>`
            : m === "stores"
              ? html`<div class="chips-wrap">
                    ${[...new Set([...this.shops, ...this._sel])].map(
                      (s) => html`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
                        @click=${() => this._toggleShop(s)}>${s}</button>`,
                    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${t("new_shop", lang)}
                      @input=${(e: Event) => (this._newShop = (e.target as HTMLInputElement).value)} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${t("add", lang)}</button>
                  </div>
                  <div class="sub">${t("stores_hint", lang)}</div>`
              : html`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => (this._perish = !this._perish)}>${t("perishable", lang)}</button>
                  ${this._perish
                    ? html`<div class="mrow"><span>${t("days_n", lang, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(e: CustomEvent<number>) => (this._n = e.detail)}></nachschub-stepper></div>`
                    : nothing}</div>`;
    return html`<div class="editor">
      <div class="etitle">${t(m, lang)}</div>
      ${body}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => (this._mode = "")}>${t("cancel", lang)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${m === "add_stock" ? t("add_stock_btn", lang, { n: this._n }) : m === "label" ? t("label_print", lang) : t("save", lang)}</button>
      </div>
    </div>`;
  }

  private _mergeBody() {
    const lang = this.lang;
    const f = this._text.trim().toLowerCase();
    const cands = (this.items ?? []).filter(
      (x) => x.id !== this.item.id && x.status !== "archiviert" && x.name.toLowerCase().includes(f),
    );
    const target = (this.items ?? []).find((x) => x.id === this._mergeTo);
    return html`<div class="mergebody"><div class="sub">${t("merge_title", lang)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${t("merge_filter", lang)}
        @input=${(e: Event) => (this._text = (e.target as HTMLInputElement).value)} />
      <div class="cands">
        ${cands.map((x) => html`<button class="chipx ${x.id === this._mergeTo ? "on" : ""}" data-merge-target=${x.id}
          @click=${() => (this._mergeTo = x.id)}>${renderSymbol(x.symbol)} ${x.name}</button>`)}
      </div>
      ${target
        ? html`<div class="sub" data-merge-summary>${t("merge_sum", lang, {
            a: this.item.name, b: target.name, s: this.item.bestand + target.bestand,
          })}</div>`
        : nothing}</div>`;
  }

  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  private _batches(i: Item) {
    const dated = (i.chargen ?? []).filter((b) => b.mhd);
    if (dated.length === 0) return nothing;
    const lang = this.lang;
    const text = (i.chargen ?? [])
      .map((b) => `${b.menge} × ${b.mhd ? shortDate(parseIso(b.mhd), lang) : t("no_date", lang)}`)
      .join(" · ");
    return html`<div class="mrow" data-batches><span class="ttl">${t("batches", lang)}</span><span class="val">${text}</span></div>`;
  }

  private _row(action: Editor, label: string, value: string) {
    return html`<button class="mrow link" data-action=${action} @click=${() => this._open(action)}>
      <span class="ttl">${label}</span><span class="val">${value} ›</span></button>`;
  }

  render() {
    const lang = this.lang;
    const i = this.item;
    return html`<div class="shieldwrap">${this._shield ? html`<div class="guard" data-guard></div>` : nothing}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${thumb(i, this.photo, 60)}
          <div class="mtitle"><div class="nm">${i.name}</div><div class="sub">${this._sub()}</div></div>
          <button class="fav ${i.favorit ? "on" : ""}" data-fav aria-pressed=${i.favorit ? "true" : "false"}
            aria-label=${t(i.favorit ? "fav_remove" : "fav_add", lang)} title=${t(i.favorit ? "fav_remove" : "fav_add", lang)}
            @click=${() => this._guard(() => this.api.updateItem(i.id, { favorit: !i.favorit }))}>${i.favorit ? "★" : "☆"}</button>
          <button class="x" data-cancel aria-label=${t("close", lang)} @click=${() => this._close()}>✕</button>
        </div>
        ${this._mode
          ? this._editor()
          : html`<div class="rows">
              <div class="mrow hl">
                <div><div class="ttl">${t("set_stock", lang)}</div><div class="sub">${t("set_stock_sub", lang)}</div></div>
                <div class="ctl">
                  <nachschub-stepper .value=${this._stock} .min=${0}
                    @change=${(e: CustomEvent<number>) => this._setStockSoon(e.detail)}></nachschub-stepper>
                </div>
              </div>
              ${this._batches(i)}
              <button class="mrow link" data-action="add_stock" @click=${() => this._open("add_stock")}>
                <span><span class="ttl">${t("add_stock", lang)}</span><span class="sub block">${t("add_stock_sub", lang)}</span></span>
                <span class="val">+ ›</span></button>
              ${restocks(i) ? this._row("target", t("target", lang), String(i.soll)) : nothing}
              ${restocks(i) ? this._row("stores", t("stores", lang), i.laeden.join(", ") || t("stores_hint", lang)) : nothing}
              ${this._row("shelf_life", t("shelf_life", lang), i.verderblich ? t("days_n", lang, { n: i.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${t("label", lang)}</span><span class="sub block">${t("label_sub", lang)}</span></span>
                <span class="val">›</span></button>
              <button class="mrow link" data-action="more" @click=${() => (this._more = !this._more)}>
                <span class="ttl">${t("more_settings", lang)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more
                ? html`<div class="more">
                    ${restocks(i) ? this._row("threshold", t("threshold", lang), String(i.schwelle)) : nothing}
                    ${restocks(i) ? this._row("pack", t("pack_size", lang), String(i.gebinde)) : nothing}
                    ${this._row("group", t("group", lang), i.gruppe ?? "–")}
                    ${this._row("unit", t("unit", lang), i.einheit ?? t("pieces", lang))}
                    ${this._row("name_symbol", t("name_symbol", lang), i.name)}
                    ${i.einmal
                      ? html`<button class="mrow link" data-action="permanent"
                          @click=${() => this._doClose(() => this.api.updateItem(i.id, { einmal: false }))}>
                          <span><span class="ttl">${t("kind_toggle_permanent", lang)}</span>
                            <span class="sub block">${t("kind_restock_sub", lang)}</span></span>
                          <span class="val">›</span></button>`
                      : nothing}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(i.id, { nachkauf: !restocks(i) }))}>
                      <span><span class="ttl">${t(restocks(i) ? "kind_toggle_stock" : "kind_toggle_restock", lang)}</span>
                        <span class="sub block">${t(restocks(i) ? "kind_stock_sub" : "kind_restock_sub", lang)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", t("merge", lang), "")}
                  </div>`
                : nothing}
              <button class="mrow link" data-action="pause" @click=${() => this._setStatus("pausiert")}>
                <span><span class="ttl">${t("pause_title", lang)}</span><span class="sub block">${t("pause_sub", lang)}</span></span>
                <span class="val">${t("pause", lang)} ›</span></button>
              <button class="mrow link danger ${this._sure ? "sure" : ""}" data-action="archive"
                @click=${() => (this._sure ? this._setStatus("archiviert") : (this._sure = true))}>
                <span><span class="ttl">${this._sure ? t("archive_sure", lang) : t("archive", lang)}</span><span class="sub block">${t("archive_sub", lang)}</span></span>
                <span class="val">${this._sure ? t("archive_yes", lang) : "›"}</span></button>
              <div class="err">${this._err}</div>
            </div>`}
      </div>
    </nachschub-sheet></div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    css`
      .labelbody {
        display: grid;
        gap: 10px;
      }
      .dl.inline {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
      }
      .preview {
        justify-self: center;
        background: #fff;
        border-radius: 8px;
        padding: 6px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        zoom: 1.6;
      }
      .preview.a4 {
        zoom: 0.9;
        width: 92mm;
      }
      .mhead {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px;
      }
      .mtitle {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 22px;
        font-weight: 700;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
      }
      .sub.block {
        display: block;
      }
      .fav {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 0;
        background: var(--n-bg);
        color: var(--n-muted);
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
        flex: none;
      }
      .fav.on {
        background: var(--n-yellow-bg);
        color: #e0a100;
      }
      .x {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 0;
        background: var(--n-bg);
        font-size: 16px;
        cursor: pointer;
      }
      .rows,
      .shieldwrap {
        display: contents;
      }
      .guard {
        position: fixed;
        inset: 0;
        z-index: 1000;
      }
      .more {
        background: color-mix(in srgb, var(--n-bg) 50%, var(--n-surface));
      }
      .addstock {
        display: grid;
        gap: 12px;
        justify-items: start;
      }
      .dl {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: var(--n-muted);
        width: 100%;
      }
      .mergebody {
        display: grid;
        gap: 10px;
      }
      .cands {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        max-height: 220px;
        overflow: auto;
      }
      .editor {
        border-top: 1px solid var(--n-border);
      }
      .editor {
        padding: 18px;
        display: grid;
        gap: 12px;
      }
      .etitle {
        font-weight: 700;
        font-size: 18px;
      }
      .mrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 18px;
        border: 0;
        border-bottom: 1px solid var(--n-border);
        background: var(--n-surface);
        width: 100%;
        box-sizing: border-box;
        font-family: inherit;
        font-size: 16px;
        text-align: left;
        color: var(--n-text);
      }
      .mrow.hl {
        background: var(--n-bg);
      }
      .mrow.link {
        cursor: pointer;
      }
      .mrow.danger.sure {
        background: var(--n-red-bg);
      }
      .mrow.danger.sure .val {
        color: var(--n-red-text);
        font-weight: 800;
      }
      .mrow.danger .ttl {
        color: var(--n-red-text);
      }
      .ttl {
        font-weight: 700;
      }
      .val {
        flex: none;
        white-space: nowrap;
        color: var(--n-muted);
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .btn.small {
        padding: 10px 14px;
        font-size: 14px;
        border-radius: 12px;
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .photo-btn {
        text-align: center;
      }
      .err {
        color: var(--n-red-text);
        min-height: 1em;
        padding: 0 18px;
      }
      .editor .err {
        padding: 0;
      }
    `,
  ];
}
customElements.define("nachschub-item-menu", NachschubItemMenu);
