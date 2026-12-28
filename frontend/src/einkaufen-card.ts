import { einkaufenConfigForm } from "./config-forms";
import { buyAmount } from "./components/list-sheet";
import { currentZone, myPerson, shopForZone } from "./zones";
import { css, html, nothing } from "lit";
import { NachschubBase } from "./base-card";
import "./components/artikel-form";
import "./components/long-press-menu";
import "./components/group-sort";
import "./components/press";
import "./components/scan-diag";
import "./components/scan-flow";
import type { Gs1 } from "./scan";
import { groups, parseWish, unitSuffix } from "./format";
import { t } from "./i18n";
import { addDays, daysUntil, isoDate, mhdBadge, shortDate } from "./mhd";
import { renderSymbol } from "./symbols";
import { styleMap } from "lit/directives/style-map.js";
import { tint } from "./colors";
import { baseStyles } from "./styles";
import type { Hass, Snapshot, Wish } from "./types";
import type { Item } from "./types";
import { thumb, uiStyles } from "./ui";
import { LOGO, logoStyles } from "./logo";
import "./ui";

type View = "list" | "all" | "add" | "scan" | "scanbuy" | "scanlist" | "count" | "diag" | "groups";

const STORE_KEY = "nachschub-store";
const loadStore = (): string => {
  try {
    return localStorage.getItem(STORE_KEY) ?? "";
  } catch {
    return "";
  }
};

/** the zone only switches the shop after this long without touching the list */
const ZONE_IDLE_MS = 20_000;

const BARCODE = html`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`;

export class NachschubEinkaufenCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _view: { state: true },
    _menu: { state: true },
    _toast: { state: true },
    _store: { state: true },
    _amount: { state: true },
    _mhd: { state: true },
    _checked: { state: true },
    _q: { state: true },
    _allQ: { state: true },
    _fromSearch: { state: true },
    _prefill: { state: true },
    _wish: { state: true },
    _wishQ: { state: true },
    _zoom: { state: true },
    _edit: { state: true },
    _here: { state: true },
  };
  declare protected _view: View;
  declare protected _menu: boolean;
  declare protected _toast?: { text: string; itemId?: string; undo?: () => Promise<unknown> };
  private _toastTimer?: ReturnType<typeof setTimeout>;
  declare protected _store: string;
  declare protected _amount?: { item: Item; n: number };
  declare protected _mhd?: { item: Item; days: number | "date"; date: string };
  declare protected _checked: Set<string>;
  declare protected _q: string;
  declare protected _allQ: string;
  declare protected _fromSearch: boolean;
  declare protected _prefill?: { name: string };
  /** the wish being ticked off (sheet open, or scanning for it) */
  declare protected _wish?: Wish;
  declare protected _wishQ: string;
  /** item shown big (picture and full name) after tapping its picture */
  declare protected _zoom?: Item;
  /** item whose full menu is open (from "Alle Artikel verwalten") */
  declare protected _edit?: Item;
  /** shop of the zone the person is in (📍 on its chip) */
  declare protected _here?: string;
  /** the shop filter was set by the zone, not by hand */
  private _autoStore = false;
  /** last zone shop acted on ("" = in no shop) */
  private _zoneShop?: string;
  private _lastTouch = 0;
  private _zoneTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._view = "list";
    this._menu = false;
    this._store = loadStore();
    this._checked = new Set();
    this._q = "";
    this._allQ = "";
    this._fromSearch = false;
    this._wishQ = "";
  }

  static getStubConfig() {
    return {};
  }

  static getConfigForm() {
    return einkaufenConfigForm();
  }

  private _byId(id: string): Item | undefined {
    return this._snap?.items.find((i) => i.id === id);
  }

  /** Choosing a shop by hand wins over the zone until the zone changes. */
  private _pickStore(s: string) {
    this._autoStore = false;
    this._setStore(s);
  }

  protected onHass(h: Hass) {
    this._checkZone(h);
  }

  /** In a shop's zone: preselect that shop; leaving it: back to "Alle" (if set by the zone). */
  private _checkZone(h: Hass | undefined = this.api?.hass) {
    if (!h || this._config.zonen === false || !this._snap) return; // shops come with the snapshot
    const zone = currentZone(h.states, myPerson(h.states, h.user?.id, this._config.person));
    const shop = shopForZone(zone, this._snap?.shops ?? [], this._config.laden_zonen) ?? "";
    if (shop === this._zoneShop) return;
    // never switch under a finger: wait until the list has been left alone a while
    const idle = Date.now() - this._lastTouch;
    if (this._zoneShop !== undefined && idle < ZONE_IDLE_MS) {
      clearTimeout(this._zoneTimer);
      this._zoneTimer = setTimeout(() => this._checkZone(), ZONE_IDLE_MS - idle + 50);
      return;
    }
    this._zoneShop = shop;
    this._here = shop || undefined;
    if (shop) {
      if (this._store !== shop) {
        this._setStore(shop);
        this._autoStore = true;
      }
    } else if (this._autoStore) {
      this._setStore("");
      this._autoStore = false;
    }
  }

  protected onSnapshot(s: Snapshot) {
    super.onSnapshot(s);
    // the shops arrive with the snapshot (a new shop may match the zone)
    this._checkZone();
    this._noteOthers(s);
  }

  /** who has what in their basket, as last seen: "itemId\u0000name" */
  private _othersSeen?: Set<string>;

  /** Someone else just put something into their basket: say so briefly (not on the first load). */
  private _noteOthers(s: Snapshot) {
    const now = new Set<string>();
    const fresh = new Map<string, string[]>();
    for (const i of s.items) {
      if (i.status !== "aktiv") continue;
      for (const b of i.korb_andere ?? []) {
        const key = `${i.id}\u0000${b.name}`;
        now.add(key);
        if (this._othersSeen && !this._othersSeen.has(key)) fresh.set(b.name, [...(fresh.get(b.name) ?? []), i.name]);
      }
    }
    this._othersSeen = now;
    if (!fresh.size || this._config.andere_melden === false) return;
    // a question or an undo of your own wins over the news
    if (this._toast?.itemId || this._toast?.undo) return;
    const lang = this.lang;
    const parts = [...fresh].map(([who, names]) =>
      names.length === 1 ? t("live_other_one", lang, { who, name: names[0] }) : t("live_other_many", lang, { who, n: names.length }),
    );
    this._say(`👀 ${parts.join(" · ")}`, undefined, undefined, 3500);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._zoneTimer);
  }

  private _setStore(s: string) {
    this._store = s;
    try {
      localStorage.setItem(STORE_KEY, s);
    } catch {
      /* storage may be unavailable */
    }
  }

  /** " · 3" when items are missing for this shop ("" = all), else "". */
  private _countLabel(shop: string): string {
    const snap = this._snap;
    if (!snap) return "";
    const n = snap.missing
      .filter((id) => !this._taken(id))
      .map((id) => this._byId(id))
      .filter((i): i is Item => !!i && (shop === "" || i.laeden.length === 0 || i.laeden.includes(shop))).length;
    return n > 0 ? ` · ${n}` : "";
  }

  /** In a basket already: the own one or someone else's (not bought twice). */
  private _taken(id: string): boolean {
    const snap = this._snap;
    return !!snap && (snap.basket.includes(id) || (snap.basket_andere ?? []).includes(id));
  }

  /** "Angelika: 2, Andy: 1" */
  private _othersLabel(item: Item): string {
    return (item.korb_andere ?? []).map((b) => `${b.name}: ${b.menge}`).join(", ");
  }

  private _visibleHere(i: Item): boolean {
    return !this._store || i.laeden.length === 0 || i.laeden.includes(this._store);
  }

  /** Best-before date read from a GS1 label; used instead of asking. */
  private _scanInfo?: Gs1;

  private async _bought(item: Item, menge?: number, mhd?: string) {
    if (!this._connected) return;
    // a date from the label travels with the basket pieces and becomes a batch at "finish"
    const ok = await this.run(() => this.api!.putInBasket(item.id, menge, mhd));
    if (ok && mhd) {
      /* date known from the label: nothing to ask */
    } else if (ok && (item.verderblich || item.haltbarkeit_tage !== null)) {
      const days = item.haltbarkeit_tage ?? 5;
      this._mhd = { item, days, date: isoDate(addDays(new Date(), days)) };
    }
  }

  /** Pieces/packs to buy by default: one pack for multi-packs, else up to the target. */
  private _packs(item: Item): number {
    return item.gebinde > 1 ? 1 : buyAmount(item);
  }

  private _say(text: string, itemId?: string, undo?: () => Promise<unknown>, ms = 4000) {
    this._toast = { text, itemId, undo };
    clearTimeout(this._toastTimer);
    if (!itemId) this._toastTimer = setTimeout(() => (this._toast = undefined), ms);
  }

  /** Undo for "into the basket": take it out again. */
  private _undoBuy(id: string) {
    return () => this.run(() => this.api!.takeFromBasket(id));
  }

  /** A barcode scanned while shopping: tick the item off. */
  private async _scanned(id: string) {
    const item = this._byId(id);
    if (!item) return;
    if (this._wish) return this._fulfil(item);
    const lang = this.lang;
    const name = item.name;
    if (item.status !== "aktiv") return this._say(t("toast_inactive", lang, { name }));
    const home = t("toast_home", lang, { a: item.bestand, b: item.soll });
    if (this._snap?.basket.includes(id)) return this._say(`${t("toast_in_basket", lang, { name })} · ${home}`);
    // someone else has it in their basket already: ask instead of buying it twice
    if (this._othersLabel(item)) return this._say(t("toast_in_other_basket", lang, { name, who: this._othersLabel(item) }), id);
    if (!this._snap?.missing.includes(id)) return this._say(`${t("toast_not_missing", lang, { name })} · ${home}`, id);
    const info = this._scanInfo;
    this._scanInfo = undefined;
    await this._bought(item, undefined, info?.mhd);
    const mhdNote = info?.mhd ? ` · MHD ${shortDate(new Date(info.mhd + "T00:00"), lang)}` : "";
    this._say(`${t("toast_bought", lang, { name })} · ${home}${mhdNote}`);
  }

  /** A new item created while shopping: straight into the basket. */
  private async _created(item: Item) {
    if (this._wish) return this._fulfil(item);
    const info = this._scanInfo;
    this._scanInfo = undefined;
    await this._bought(item, undefined, info?.mhd);
    this._say(t("toast_bought", this.lang, { name: item.name }), undefined, this._undoBuy(item.id));
  }

  /** Scanned at home because it ran out: stock down to the threshold, so it is missing. */
  private async _toList(id: string) {
    const item = this._byId(id);
    if (!item) return;
    const lang = this.lang;
    const name = item.name;
    if (item.status !== "aktiv") return this._say(t("toast_inactive", lang, { name }));
    if (item.nachkauf === false) return this._say(t("toast_stock_only", lang, { name }));
    if (this._snap?.missing.includes(id)) return this._say(t("toast_already_on_list", lang, { name }));
    const before = item.bestand;
    const target = Math.min(before, item.schwelle);
    if (await this.run(() => this.api!.setStock(id, target))) {
      this._say(t("toast_on_list", lang, { name }), undefined, () => this.run(() => this.api!.setStock(id, before)));
    }
  }

  /** A wish is bought as this item: into the basket with the wished amount. */
  private async _fulfil(item: Item) {
    const w = this._wish!;
    this._wish = undefined;
    const info = this._scanInfo;
    this._scanInfo = undefined;
    if (item.status !== "aktiv") return this._say(t("toast_inactive", this.lang, { name: item.name }));
    await this._bought(item, w.menge, info?.mhd);
    if (await this.run(() => this.api!.removeWish(w.id))) {
      this._say(t("wish_bought", this.lang, { w: w.text, name: item.name }), undefined, async () => {
        await this.run(() => this.api!.takeFromBasket(item.id));
        await this.run(() => this.api!.addWish(w.text, w.menge));
      });
    }
  }

  /** A wish noted from the search field; "3x Schokolade" gives the amount. */
  private async _addWish(input: string) {
    const { text, menge } = parseWish(input);
    if (!text || !this._connected) return;
    let id = "";
    if (await this.run(async () => (id = await this.api!.addWish(text, menge)))) {
      this._q = "";
      this._say(t("wish_added", this.lang, { n: menge, w: text }), undefined, () => this.run(() => this.api!.removeWish(id)));
    }
  }

  /** Ticked off without an item (bought something unrelated, or not wanted any more). */
  private async _wishDone(w: Wish) {
    this._wish = undefined;
    if (await this.run(() => this.api!.removeWish(w.id))) {
      this._say(t("wish_done", this.lang, { w: w.text }), undefined, () => this.run(() => this.api!.addWish(w.text, w.menge)));
    }
  }

  private _openWish(w: Wish) {
    this._wish = w;
    this._wishQ = w.text;
  }

  private _wishRow(w: Wish) {
    const lang = this.lang;
    return html`<div class="row wish" data-wish=${w.id}>
      <div class="wsym" aria-hidden="true">💭</div>
      <div class="txt"><div class="nm">${w.text}</div>
        <div class="sub">${w.von ? t("wish_by", lang, { who: w.von }) : t("wish", lang)}</div></div>
      <div class="qty">${w.menge}</div>
      <button class="check" data-wish-open aria-label=${w.text} @click=${() => this._openWish(w)}></button>
    </div>`;
  }

  private _wishSheet() {
    const lang = this.lang;
    const w = this._wish!;
    const q = this._wishQ.trim().toLowerCase();
    const hits = q
      ? (this._snap?.items ?? []).filter((i) => i.status === "aktiv" && i.name.toLowerCase().includes(q)).slice(0, 8)
      : [];
    return html`<nachschub-sheet @close=${() => (this._wish = undefined)}>
      <div class="amount wishsheet">
        <div class="sheet-head"><div class="wsym big" aria-hidden="true">💭</div>
          <div><div class="nm big">${w.menge} × ${w.text}</div><div class="sub">${t("wish_how", lang)}</div></div></div>
        <button class="btn primary" data-wish-scan @click=${() => { this._view = "scanbuy"; }}>${BARCODE} ${t("wish_scan", lang)}</button>
        <input class="field" data-wish-q .value=${this._wishQ} placeholder=${t("search_items", lang)}
          @input=${(e: Event) => (this._wishQ = (e.target as HTMLInputElement).value)} />
        <div class="hits">${hits.map((i) => html`<button class="row hit" data-wish-pick=${i.id} @click=${() => this._fulfil(i)}>
            ${thumb(i, this.photoOf(i), 40)}<div class="txt"><div class="nm" lang=${lang}>${i.name}</div>
            <div class="sub">${t("have_target", lang, { b: i.bestand, s: `${i.soll}${unitSuffix(i)}` })}</div></div><span class="addbtn">+</span></button>`)}</div>
        <button class="btn create" data-wish-new @click=${() => { this._view = "add"; this._prefill = { name: w.text }; this._fromSearch = true; }}>
          ${t("create_named", lang, { q: w.text })}</button>
        <div class="row-actions">
          <button class="btn" data-wish-done @click=${() => this._wishDone(w)}>${t("wish_done_btn", lang)}</button>
          <button class="btn" data-wish-cancel @click=${() => (this._wish = undefined)}>${t("cancel", lang)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }

  /** Search hit or quick pick: into the basket, with undo. */
  private async _quickBuy(item: Item, anyway = false) {
    if (!this._connected) return;
    const lang = this.lang;
    if (!anyway && this._othersLabel(item) && !this._snap?.basket.includes(item.id)) {
      this._q = "";
      return this._say(t("toast_in_other_basket", lang, { name: item.name, who: this._othersLabel(item) }), item.id);
    }
    await this._bought(item);
    this._say(t("added_to_basket", lang, { name: item.name, a: item.bestand, b: item.soll }), undefined, this._undoBuy(item.id));
    this._q = "";
  }

  private _searchPanel() {
    const lang = this.lang;
    const snap = this._snap;
    const inBasket = new Set(snap?.basket ?? []);
    const active = (snap?.items ?? []).filter((i) => i.status === "aktiv");
    const q = this._q.trim().toLowerCase();
    let body;
    if (q) {
      const hits = active
        .filter((i) => i.name.toLowerCase().includes(q) || (i.gruppe ?? "").toLowerCase().includes(q))
        .slice(0, 20);
      body = html`<div class="hits">
        ${hits.map((i) => html`<div class="row hit" data-hit=${i.id}>
          ${thumb(i, this.photoOf(i), 44)}
          <div class="txt"><div class="nm" lang=${lang}>${i.name}</div>
            <div class="sub">${t("have_target", lang, { b: i.bestand, s: i.soll })}</div></div>
          ${inBasket.has(i.id)
            ? html`<span class="pill">${t("in_basket_pill", lang)}</span>`
            : i.korb_andere?.length
            ? html`<span class="pill who">${this._othersLabel(i)}</span>
                <button class="check addbtn" data-hit-add aria-label=${i.name} @click=${() => this._quickBuy(i)}>+</button>`
            : html`<button class="check addbtn" data-hit-add aria-label=${i.name} @click=${() => this._quickBuy(i)}>+</button>`}
        </div>`)}
        <button class="btn create" data-create @click=${() => { this._prefill = { name: this._q.trim() }; this._fromSearch = true; this._view = "add"; }}>
          ${t("create_named", lang, { q: this._q.trim() })}</button>
        <button class="btn create wishbtn" data-wish-add @click=${() => this._addWish(this._q)}>
          💭 ${t("wish_add", lang, { q: parseWish(this._q).text })}</button>
      </div>`;
    } else {
      const recent = active
        .filter((i) => i.gekauft && !i.ean && !inBasket.has(i.id))
        .sort((a, b) => (b.gekauft ?? "").localeCompare(a.gekauft ?? ""))
        .slice(0, 10);
      body = recent.length
        ? html`<div class="recent"><div class="section">${t("recent_bought", lang)}</div>
            <div class="chips-wrap">${recent.map((i) => html`<button class="chipx qb" data-recent=${i.id}
              @click=${() => this._quickBuy(i)}><span class="qs">${renderSymbol(i.symbol)}</span> ${i.name}</button>`)}</div></div>`
        : nothing;
    }
    return html`<div class="searchpanel">
      <input class="field" data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._q} placeholder=${t("search_items", lang)}
        @input=${(e: Event) => (this._q = (e.target as HTMLInputElement).value)} />
      ${body}
    </div>`;
  }

  /** Out of the basket again; the toast can put it back with amount and date. */
  private async _uncheck(item: Item) {
    if (!this._connected) return;
    const menge = item.korb ?? undefined;
    const mhd = item.korb_mhd ?? undefined;
    if (await this.run(() => this.api!.takeFromBasket(item.id))) {
      this._say(t("toast_out_of_basket", this.lang, { name: item.name }), undefined,
        () => this.run(() => this.api!.putInBasket(item.id, menge, mhd)));
    }
  }

  /** Book the basket; one undo takes the whole purchase back. */
  private async _finish() {
    if (!this._connected) return;
    let logId: string | null = null;
    const ok = await this.run(async () => (logId = await this.api!.finishShopping()));
    if (ok && logId) {
      const id = logId;
      this._say(t("toast_finished", this.lang), undefined, () => this.run(() => this.api!.undo(id)), 10000);
    }
  }

  private async _saveAmount() {
    const a = this._amount;
    if (!a || a.n < 1) return;
    this._amount = undefined;
    const g = a.item.gebinde;
    await this._bought(a.item, g > 1 ? a.n * g : a.n);
  }

  private _mhdIso(): string {
    const m = this._mhd!;
    return m.days === "date" ? m.date : isoDate(addDays(new Date(), m.days));
  }

  private async _saveMhd() {
    const m = this._mhd;
    if (!m) return;
    const iso = this._mhdIso();
    this._mhd = undefined;
    const menge = this._byId(m.item.id)?.korb ?? undefined;
    await this.run(() => this.api!.putInBasket(m.item.id, menge, iso));
  }

  /** Instant amount change in the basket (packs for multi-packs). */
  private _setBasket(item: Item, n: number) {
    if (!this._connected || n < 0) return;
    if (n === 0) {
      void this._uncheck(item); // minus at 1 takes it out of the basket again
      return;
    }
    const g = Math.max(1, item.gebinde);
    void this.run(() => this.api!.putInBasket(item.id, n * g));
  }

  /** Picture big, full name and what helps finding it on the shelf; a tap anywhere closes. */
  private _zoomView(i: Item) {
    const photo = this.photoOf(i);
    const sub = [i.packung, i.gruppe, i.laeden.length ? i.laeden.join(", ") : ""].filter(Boolean).join(" · ");
    return html`<div class="zoom" data-zoom-view role="dialog" aria-label=${i.name} @click=${() => (this._zoom = undefined)}>
      <div class="zimg ${photo ? "photo" : ""}" style=${styleMap(photo ? { backgroundImage: `url(${photo})` } : { background: tint(i.name) })}>
        ${photo ? nothing : renderSymbol(i.symbol)}</div>
      <div class="zname">${i.name}</div>
      ${sub ? html`<div class="zsub">${sub}</div>` : nothing}
    </div>`;
  }

  private _row(item: Item, kind: "missing" | "basket") {
    const lang = this.lang;
    return html`<div class="row ${kind}" data-row=${item.id}>
      <button class="zoombtn" data-zoom aria-label=${item.name} @click=${() => (this._zoom = item)}>${thumb(item, this.photoOf(item), 52)}</button>
      <div class="txt">
        <div class="nm" lang=${lang}>${item.name}${item.vormerkung?.von && kind === "missing"
          ? html` <span class="forpill" data-for>${item.vormerkung.von}</span>` : nothing}</div>
        <div class="sub">${kind === "basket"
          ? t("basket_now", lang, { a: item.bestand, b: `${item.soll}${unitSuffix(item)}`, k: item.korb ?? 0 })
          : item.vormerkung
            ? t("marked_row", lang, { n: `${item.vormerkung.menge}${unitSuffix(item)}` })
          : item.einmal
            ? t("once_row", lang, { s: `${item.soll}${unitSuffix(item)}` })
            : t("have_target", lang, { b: item.bestand, s: `${item.soll}${unitSuffix(item)}` })}${item.gebinde > 1
          ? " · " + t("pack_of", lang, { n: this._packs(item), g: item.gebinde }) : ""}</div>
        ${kind === "basket"
          ? html`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((item.korb ?? 1) / Math.max(1, item.gebinde)))}
              @change=${(e: CustomEvent<number>) => this._setBasket(item, e.detail)}></nachschub-stepper>`
          : nothing}
      </div>
      ${kind === "missing"
        ? html`<div class="qty" data-qty @click=${() => (this._amount = { item, n: this._packs(item) })}>${this._packs(item)}</div>`
        : nothing}
      <nachschub-press
        @press-tap=${() => (kind === "missing" ? this._bought(item) : this._uncheck(item))}
        @press-long=${() => kind === "missing" && (this._amount = { item, n: this._packs(item) })}>
        <button class="check ${kind === "basket" ? "done" : ""}" aria-label=${item.name}>${kind === "basket" ? "✓" : ""}</button>
      </nachschub-press>
    </div>`;
  }

  private _allItems() {
    const lang = this.lang;
    const q = this._allQ.trim().toLowerCase();
    const items = (this._snap?.items ?? []).filter(
      (i) => !q || i.name.toLowerCase().includes(q) || (i.gruppe ?? "").toLowerCase().includes(q),
    );
    return html`<div class="all-items">
      <button class="btn" data-back @click=${() => { this._view = "list"; this._allQ = ""; }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${t("search_items", lang)}
        @input=${(e: Event) => (this._allQ = (e.target as HTMLInputElement).value)} />
      ${items.map(
        (i) => html`<div class="row" data-row=${i.id}>
          <button class="editrow" data-edit=${i.id} aria-label=${t("edit_item", lang, { name: i.name })} @click=${() => (this._edit = i)}>
            ${thumb(i, this.photoOf(i), 44)}
            <span class="txt"><span class="nm" lang=${lang}>${i.name}</span>
              <span class="sub">${[
                i.status === "aktiv" ? "" : t(i.status === "pausiert" ? "paused" : "archived", lang),
                i.nachkauf === false ? t("stock_only", lang) : "",
                i.gruppe ?? "",
              ].filter(Boolean).join(" · ")}</span></span>
            <span class="chev" aria-hidden="true">›</span></button>
          ${i.status === "aktiv"
            ? html`<button class="btn small" data-pause @click=${() => this.run(() => this.api!.updateItem(i.id, { status: "pausiert" }))}>${t("pause", lang)}</button>`
            : html`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api!.updateItem(i.id, { status: "aktiv" }))}>${t("reactivate", lang)}</button>`}
        </div>`,
      )}
    </div>`;
  }

  private async _checkAll() {
    const items = (this._snap?.items ?? []).filter((i) => i.status === "aktiv" && !this._checked.has(i.id));
    for (const i of items) {
      if (!(await this.run(() => this.api!.checkStock(i.id)))) return;
      this._checked = new Set(this._checked).add(i.id);
    }
  }

  private _countView() {
    const lang = this.lang;
    const items = (this._snap?.items ?? []).filter((i) => i.status === "aktiv");
    const done = items.filter((i) => this._checked.has(i.id)).length;
    const mark = (id: string) => (this._checked = new Set(this._checked).add(id));
    return html`<div class="count">
      <div class="count-banner"><span>${t("count_title", lang)}</span>
        <span data-progress>${t("checked_n", lang, { a: done, b: items.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${items.length ? Math.round((done / items.length) * 100) : 0}></div></div>
      <div class="hint">${t("count_hint", lang)}</div>
      <div class="count-list">
        ${items.map(
          (i) => html`<div class="row ${this._checked.has(i.id) ? "ok" : ""}" data-row=${i.id}>
            ${thumb(i, this.photoOf(i), 44)}
            <div class="txt"><div class="nm" lang=${lang}>${i.name}</div><div class="sub">${t("count_target", lang, { n: `${i.soll}${unitSuffix(i)}` })}</div></div>
            <nachschub-stepper compact .value=${i.bestand} .min=${0}
              @change=${async (e: CustomEvent<number>) => {
                if (await this.run(() => this.api!.setStock(i.id, e.detail))) mark(i.id);
              }}></nachschub-stepper>
            <button class="check ${this._checked.has(i.id) ? "done" : ""}" data-ok aria-label="stimmt"
              @click=${async () => {
                if (await this.run(() => this.api!.checkStock(i.id))) mark(i.id);
              }}>${this._checked.has(i.id) ? "✓" : ""}</button>
          </div>`,
        )}
      </div>
      <div class="count-foot row-actions">
        <button class="btn" data-finish-count @click=${() => { this._view = "list"; }}>${t("finish", lang)}</button>
        <button class="btn primary" data-all-ok @click=${() => this._checkAll()}>${t("all_ok", lang)}</button>
      </div>
    </div>`;
  }

  /** Nothing to buy: friendly hint plus expiry and last-shopping info. */
  private _empty() {
    const lang = this.lang;
    const snap = this._snap;
    const warn = snap?.warn_tage ?? 3;
    const soon = (snap?.items ?? [])
      .filter((i) => i.status === "aktiv" && i.mhd && daysUntil(i.mhd) <= warn && i.bestand > 0)
      .sort((a, b) => (a.mhd ?? "").localeCompare(b.mhd ?? ""))[0];
    const last = snap?.shopping_finished_at ? new Date(snap.shopping_finished_at) : null;
    const lastOk = last && !Number.isNaN(last.getTime());
    return html`<div class="lists empty" data-empty>
      <div class="big">${renderSymbol("nachschub:tuete")}</div>
      <h2>${t("all_there", lang)}</h2>
      <p>${t("all_there_hint", lang)}</p>
      ${soon
        ? html`<div class="info warn" data-soon>${thumb(soon, this.photoOf(soon), 44)}
            <div><b>${t("expiry_soon", lang, { name: soon.name })}</b>
              <small>${mhdBadge(soon.mhd, lang)?.text ?? shortDate(new Date(soon.mhd + "T00:00"), lang)}</small></div></div>`
        : nothing}
      ${lastOk
        ? html`<div class="info" data-last><div><b>${t("last_shopping", lang, { d: shortDate(last, lang) })}</b></div></div>`
        : nothing}
    </div>`;
  }

  private _list() {
    const lang = this.lang;
    const snap = this._snap;
    const missingAll = snap ? snap.missing.filter((id) => !this._taken(id)).map((id) => this._byId(id)).filter((i): i is Item => !!i) : [];
    const missing = missingAll.filter((i) => this._visibleHere(i));
    const hidden = missingAll.filter((i) => !this._visibleHere(i));
    const basket = snap ? snap.basket.map((id) => this._byId(id)).filter((i): i is Item => !!i) : [];
    const others = snap ? (snap.basket_andere ?? []).map((id) => this._byId(id)).filter((i): i is Item => !!i) : [];
    const wishes = snap?.wishes ?? [];
    const total = missing.length + basket.length + wishes.length;
    // One template for every case: the search field must stay the same element,
    // re-creating it drops the focus and iOS closes the keyboard after one letter.
    const searching = this._q.trim() !== "";
    const empty = total === 0 && hidden.length === 0 && others.length === 0 && wishes.length === 0;
    return html`<div class="lists">${this._searchPanel()}${searching ? nothing : empty ? this._empty() : this._content(missing, hidden, basket, others, wishes, total)}</div>`;
  }

  private _content(missing: Item[], hidden: Item[], basket: Item[], others: Item[], wishes: Wish[], total: number) {
    const lang = this.lang;
    const hiddenShops = [...new Set(hidden.flatMap((i) => i.laeden))];
    const buckets = new Map<string, Item[]>();
    for (const i of missing) buckets.set(i.gruppe ?? "", [...(buckets.get(i.gruppe ?? "") ?? []), i]);
    const names = [...buckets.keys()].sort((a, b) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)));
    const headed = names.some((n) => n !== "");
    return html`<div class="content">
      ${total > 0
        ? html`<div class="prog" data-progress-card><b>${t("progress_n", lang, { a: basket.length, b: total })}</b>
            <div class="ibar"><i data-w=${Math.round((basket.length / total) * 100)}></i></div></div>`
        : nothing}
      ${wishes.length
        ? html`<div class="grp wishes-head"><span>${t("wishes", lang)}</span><span>${wishes.length}</span></div>
            <div class="wish-list">${wishes.map((w) => this._wishRow(w))}</div>`
        : nothing}
      <div class="missing-list">${names.map((n) => html`<div class="grpblock">
        ${headed ? html`<div class="grp"><span>${n || t("no_group", lang)}</span><span>${buckets.get(n)!.length}</span></div>` : nothing}
        ${buckets.get(n)!.map((i) => this._row(i, "missing"))}</div>`)}</div>
      ${basket.length || !others.length
        ? html`<div class="section">${t(others.length ? "in_basket_mine" : "in_basket", lang)} (${basket.length})</div>`
        : nothing}
      <div class="basket-list">${basket.map((i) => this._row(i, "basket"))}</div>
      ${others.length
        ? html`<div class="section">${t("in_basket_others", lang)} (${others.length})</div>
            <div class="others-list">${others.map((i) => html`<div class="row other" data-other=${i.id}>
              ${thumb(i, this.photoOf(i), 44)}
              <div class="txt"><div class="nm" lang=${lang}>${i.name}</div>
                <div class="sub">${t("have_target", lang, { b: i.bestand, s: i.soll })}</div></div>
              <span class="pill who">${this._othersLabel(i)}</span>
            </div>`)}</div>`
        : nothing}
      <div class="hidden-slot">
        ${hidden.length
          ? html`<div class="hidden-note"><span>${t("only_at", lang, { n: hidden.length, shops: hiddenShops.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${t("show_all", lang)}</button></div>`
          : nothing}
      </div></div>`;
  }

  render() {
    const lang = this.lang;
    const snap = this._snap;
    const shops = snap?.shops ?? [];
    const basketCount = snap?.basket.length ?? 0;
    // menu entries say what they are for, with one line of explanation
    const entry = (key: string, icon: string, go: () => void, cls = "") =>
      html`<button class="mentry ${cls}" data-menu-action=${key} @click=${() => { this._menu = false; go(); }}>
        <span class="mic" aria-hidden="true">${icon}</span>
        <span class="mtxt"><span class="mt">${t(`menu_${key}`, lang)}</span><span class="ms">${t(`menu_${key}_sub`, lang)}</span></span>
      </button>`;
    return html`<div class="root" @pointerdown=${() => (this._lastTouch = Date.now())}>
      <div class="head">
        <div class="brand">${LOGO}<h1>${t("shopping", lang)}</h1></div>
        <div class="hbtns">
          <button class="menu-btn scanbuy" data-scan-buy aria-label=${t("scan_buy", lang)} title=${t("scan_buy", lang)}
            @click=${() => { this._menu = false; this._view = "scanbuy"; }}>${BARCODE}<span>${t("scan_buy_short", lang)}</span></button>
          <button class="menu-btn" data-menu aria-label="Menü" @click=${() => (this._menu = !this._menu)}>⋯</button>
        </div>
      </div>
      <div class="menu-slot">
        ${this._menu
          ? html`<div class="menu">
              <div class="msec">${t("menu_sec_list", lang)}</div>
              ${entry("scan_list", "📷", () => (this._view = "scanlist"))}
              <div class="msec">${t("menu_sec_items", lang)}</div>
              ${entry("scan_item", "🏷️", () => (this._view = "scan"))}
              ${entry("add_item", "✍️", () => (this._view = "add"))}
              ${entry("all_items", "📋", () => (this._view = "all"))}
              <div class="msec">${t("menu_sec_care", lang)}</div>
              ${entry("count_mode", "🔢", () => { this._checked = new Set(); this._view = "count"; })}
              ${entry("group_sort", "🗂️", () => (this._view = "groups"))}
              ${entry("diag", "🩺", () => (this._view = "diag"), "muted")}
            </div>`
          : nothing}
      </div>
      <div class="stores">
        ${shops.length && this._view === "list"
          ? ["", ...shops].map((s) => html`<button class="chipx ${this._store === s ? "on" : ""}" data-store=${s}
              @click=${() => this._pickStore(s)}>${this._here === s && s ? "📍 " : ""}${(s === "" ? t("all", lang) : s) + this._countLabel(s)}</button>`)
          : nothing}
      </div>
      <div class="notices">
        ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : nothing}
        ${this._error ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>` : nothing}
        ${this._toast
          ? html`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId
                ? html`<button data-toast-buy @click=${() => { const id = this._toast!.itemId!; this._toast = undefined; const it = this._byId(id); if (it) void this._bought(it); }}>${t("buy_anyway", lang)}</button>`
                : nothing}
              ${this._toast.undo
                ? html`<button data-toast-undo @click=${() => { const u = this._toast!.undo!; this._toast = undefined; void u(); }}>${t("undo", lang)}</button>`
                : nothing}
              <button data-toast-close aria-label=${t("close", lang)} @click=${() => (this._toast = undefined)}>✕</button></div>`
          : nothing}
      </div>
      <div class="body">
        ${this._view === "add"
          ? html`<nachschub-artikel-form .api=${this.api} .lang=${lang} .groups=${groups(snap?.items ?? [])}
              .shops=${shops} .prefill=${this._prefill} ?bought=${!!this._wish}
              @saved=${(e: CustomEvent<Item>) => { if (this._wish) void this._fulfil(e.detail); else if (this._fromSearch) void this._quickBuy(e.detail); }}
              @close=${() => { this._view = "list"; this._fromSearch = false; this._prefill = undefined; this._wish = undefined; }}></nachschub-artikel-form>`
          : this._view === "scanbuy"
            ? html`<nachschub-scan-flow .api=${this.api} .lang=${lang} .items=${snap?.items ?? []} .shops=${shops} mode="buy" .shop=${this._store || undefined}
                @scan-info=${(e: CustomEvent<Gs1>) => (this._scanInfo = e.detail)}
                @item-created=${(e: CustomEvent<Item>) => void this._created(e.detail)}
                @item-scanned=${(e: CustomEvent<string>) => void this._scanned(e.detail)}
                .wishName=${this._wish?.text ?? ""}
                @close=${() => { this._view = "list"; this._wish = undefined; }}></nachschub-scan-flow>`
          : this._view === "scanlist"
            ? html`<nachschub-scan-flow .api=${this.api} .lang=${lang} .items=${snap?.items ?? []} .shops=${shops} mode="list"
                @item-scanned=${(e: CustomEvent<string>) => void this._toList(e.detail)}
                @item-created=${(e: CustomEvent<Item>) => this._say(t("toast_on_list", lang, { name: e.detail.name }))}
                @close=${() => (this._view = "list")}></nachschub-scan-flow>`
          : this._view === "scan"
            ? html`<nachschub-scan-flow .api=${this.api} .lang=${lang} .items=${snap?.items ?? []} .shops=${shops}
                @close=${() => (this._view = "list")}></nachschub-scan-flow>`
            : this._view === "groups"
              ? html`<nachschub-group-sort .api=${this.api} .lang=${lang}
                  @close=${(e: CustomEvent<{ n: number }>) => { this._view = "list"; if (e.detail?.n) this._say(t("group_done", lang, { n: e.detail.n })); }}></nachschub-group-sort>`
            : this._view === "diag"
              ? html`<nachschub-scan-diag .api=${this.api} .lang=${lang} @close=${() => (this._view = "list")}></nachschub-scan-diag>`
            : this._view === "all"
              ? this._allItems()
              : this._view === "count"
                ? this._countView()
                : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list"
          ? html`<div class="foot"><div class="hint">${t("shopping_hint", lang)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || basketCount === 0}
                @click=${() => this._finish()}>${t("finish_shopping", lang)}</button></div>`
          : nothing}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : nothing}
        ${this._mhd ? this._mhdSheet() : nothing}
        ${this._wish && this._view === "list" ? this._wishSheet() : nothing}
        ${this._zoom ? this._zoomView(this._zoom) : nothing}
        ${this._edit
          ? html`<nachschub-item-menu .item=${this._snap?.items.find((i) => i.id === this._edit!.id) ?? this._edit}
              .api=${this.api} .groups=${groups(this._snap?.items ?? [])} .shops=${this._snap?.shops ?? []}
              .items=${this._snap?.items ?? []} .photo=${this.photoOf(this._edit)} .lang=${this.lang}
              @close=${() => (this._edit = undefined)}></nachschub-item-menu>`
          : nothing}
      </div>
    </div>`;
  }

  private _amountSheet() {
    const lang = this.lang;
    const a = this._amount!;
    return html`<nachschub-sheet @close=${() => (this._amount = undefined)}>
      <div class="amount">
        <div class="sheet-head">${thumb(a.item, this.photoOf(a.item), 52)}
          <div><div class="nm big">${a.item.name}</div><div class="sub">${t("buy_amount_title", lang)}</div></div></div>
        <div class="buyrow"><span class="lbl">${t("buy", lang)}</span>
          <nachschub-stepper big .value=${a.n} .min=${1}
            @change=${(e: CustomEvent<number>) => (this._amount = { ...a, n: e.detail })}></nachschub-stepper></div>
        <div class="sub">${a.item.gebinde > 1
          ? t("pack_of", lang, { n: a.n, g: a.item.gebinde })
          : t("buy_note", lang, { n: a.n })}</div>
        <div class="row-actions">
          <button class="btn" data-cancel @click=${() => (this._amount = undefined)}>${t("cancel", lang)}</button>
          <button class="btn primary" data-save ?disabled=${a.n < 1} @click=${() => this._saveAmount()}>${t("apply", lang)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }

  private _mhdSheet() {
    const lang = this.lang;
    const m = this._mhd!;
    const options = [...new Set([3, 5, 7, ...(typeof m.days === "number" ? [m.days] : [])])].sort((a, b) => a - b);
    const iso = this._mhdIso();
    const [y, mo, d] = iso.split("-").map(Number);
    return html`<nachschub-sheet @close=${() => (this._mhd = undefined)}>
      <div class="amount">
        <div class="sheet-head">${thumb(m.item, this.photoOf(m.item), 52)}
          <div><div class="nm big">${m.item.name}</div><div class="sub">${t("expiry_q", lang)}</div></div></div>
        <div class="chips-wrap">
          ${options.map((n) => html`<button class="chipx ${m.days === n ? "on" : ""}" data-days=${n}
            @click=${() => (this._mhd = { ...m, days: n })}>${t("days_n", lang, { n })}</button>`)}
          <button class="chipx ${m.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => (this._mhd = { ...m, days: "date" })}>${t("date", lang)}</button>
        </div>
        ${m.days === "date"
          ? html`<input class="field" type="date" data-date .value=${m.date}
              @input=${(e: Event) => (this._mhd = { ...m, date: (e.target as HTMLInputElement).value })} />`
          : nothing}
        <div class="sub">${t("expiry_hint", lang)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => (this._mhd = undefined)}>${t("skip", lang)}</button>
          <button class="btn primary" data-save ?disabled=${!iso} @click=${() => this._saveMhd()}>${t("accept_date", lang, { d: shortDate(new Date(y, mo - 1, d), lang) })}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    logoStyles,
    css`
      :host {
        display: block;
        container-type: inline-size;
      }
      .root {
        background: var(--n-bg);
        padding: 12px 16px;
        box-sizing: border-box;
        min-height: 300px;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
      }
      .head h1 {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hbtns {
        flex: none;
      }
      /* phone: the scan button shows only its icon (the title keeps its room) */
      @container (max-width: 520px) {
        .menu-btn.scanbuy span {
          display: none;
        }
        .menu-btn.scanbuy {
          padding: 0;
          width: 48px;
          justify-content: center;
        }
      }
      @container (max-width: 520px) {
        .head {
          --logo: 32px;
        }
        .brand {
          gap: 8px;
        }
        .head h1 {
          font-size: 24px;
        }
      }
      h1 {
        margin: 0;
        font-size: 28px;
      }
      .hbtns {
        display: flex;
        gap: 10px;
      }
      .toast {
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--n-inverse);
        color: var(--n-on-inverse);
        border-radius: 12px;
        padding: 10px 14px;
        margin: 6px 0;
        font-weight: 600;
      }
      .toast span {
        flex: 1;
      }
      .toast button {
        border: 0;
        border-radius: 8px;
        padding: 8px 12px;
        font-weight: 700;
        cursor: pointer;
        background: var(--n-surface);
        color: var(--n-text);
      }
      .toast button[data-toast-close] {
        background: transparent;
        color: #fff;
      }
      .menu-btn {
        width: 48px;
        height: 48px;
        border-radius: 24px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        font-size: 22px;
        font-weight: 700;
      }
      .menu {
        display: grid;
        gap: 6px;
        background: var(--n-surface);
        border: 1px solid var(--n-border);
        border-radius: 12px;
        padding: 8px;
        margin: 6px 0;
      }
      .menu button {
        border: 1px solid var(--n-line);
        background: var(--n-surface);
        border-radius: 10px;
        padding: 12px 14px;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .menu .mentry {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
      }
      .menu .mic {
        flex: none;
        width: 28px;
        text-align: center;
        font-size: 20px;
      }
      .menu .mtxt {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .menu .mt {
        font-weight: 700;
        font-size: 16px;
        color: var(--n-text);
      }
      .menu .ms {
        font-size: 13px;
        color: var(--n-muted);
        line-height: 1.3;
      }
      .menu .mentry.muted .mt {
        font-weight: 600;
        font-size: 14px;
      }
      .menu .msec {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 8px 4px 0;
      }
      .menu .msec:first-child {
        margin-top: 2px;
      }
      .menu-btn.scanbuy {
        width: auto;
        padding: 0 16px 0 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 15px;
        color: var(--n-text);
      }
      .stores {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin: 8px 0;
      }
      .chips-wrap {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .section {
        font-size: 13px;
        font-weight: 700;
        color: var(--n-muted);
        margin: 12px 0 6px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        background: var(--n-surface);
        border: 1.5px solid var(--n-border);
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }
      .row.basket,
      .row.ok {
        background: var(--n-green-bg);
        border-color: color-mix(in srgb, var(--n-green) 35%, var(--n-surface));
      }
      .row.basket .nm {
        text-decoration: line-through;
      }
      .content {
        display: contents;
      }
      .row.wish {
        border-style: dashed;
        border-color: color-mix(in srgb, var(--n-yellow) 55%, var(--n-surface));
      }
      .wsym {
        width: 52px;
        height: 52px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        border-radius: 12px;
        background: var(--n-yellow-bg);
      }
      .wishsheet .hits {
        display: grid;
        gap: 6px;
      }
      .wishsheet .row.hit {
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        cursor: pointer;
      }
      .row.other {
        background: var(--n-bg);
        border-style: dashed;
      }
      .row.other .nm {
        color: var(--n-muted);
      }
      .txt {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 16px;
        font-weight: 700;
      }
      .nm.big {
        font-size: 20px;
      }
      .sub {
        font-size: 12px;
        color: var(--n-muted);
      }
      .qty {
        font-size: 14px;
        font-weight: 700;
        min-width: 28px;
        text-align: center;
        background: var(--n-lime-bg);
        border-radius: 12px;
        padding: 4px 10px;
      }
      .qty::before {
        content: "+";
      }
      .searchpanel .field {
        width: 100%;
        box-sizing: border-box;
        margin: 8px 0;
        border-radius: 14px;
      }
      .qb {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
      }
      .qs {
        font-size: 20px;
        line-height: 1;
        display: inline-flex;
      }
      .pill {
        background: var(--n-lime-bg);
        border-radius: 12px;
        padding: 4px 10px;
        font-weight: 700;
        font-size: 13px;
      }
      .pill.who {
        background: var(--n-yellow-bg);
        color: var(--n-text);
        border: 1px solid color-mix(in srgb, var(--n-yellow) 55%, transparent);
        max-width: 45%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .forpill {
        font-size: 12px;
        font-weight: 800;
        border-radius: 999px;
        padding: 2px 9px;
        margin-left: 4px;
        vertical-align: 2px;
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      .check.addbtn {
        color: var(--n-green);
        font-size: 30px;
        line-height: 1;
        flex: none;
      }
      .btn.create {
        width: 100%;
        margin-top: 4px;
      }
      .prog {
        background: var(--n-surface);
        border: 1.5px solid var(--n-border);
        border-radius: 14px;
        padding: 12px 14px;
        margin: 8px 0 4px;
      }
      .ibar {
        height: 10px;
        border-radius: 5px;
        background: var(--n-border);
        margin-top: 8px;
        overflow: hidden;
      }
      .ibar i {
        display: block;
        height: 100%;
        width: 0;
        background: var(--n-green);
        border-radius: 5px;
        transition: width 0.3s;
      }
      .grp {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 700;
        color: var(--n-muted);
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin: 16px 0 6px;
      }

      .empty {
        text-align: center;
        padding-top: 24px;
      }
      .empty .big {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        background: var(--n-lime-bg);
        margin: 0 auto 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 92px;
      }
      .empty h2 {
        margin: 0 0 6px;
        font-size: 24px;
      }
      .empty p {
        color: var(--n-muted);
        margin: 0 16px 22px;
      }
      .info {
        display: flex;
        gap: 12px;
        align-items: center;
        text-align: left;
        background: var(--n-lime-bg);
        border-radius: 14px;
        padding: 12px 14px;
        margin-bottom: 10px;
      }
      .info.warn {
        background: var(--n-yellow-bg);
      }
      .info b,
      .info small {
        display: block;
      }
      .info small {
        color: var(--n-muted);
      }
      .check {
        width: 56px;
        height: 56px;
        border-radius: 28px;
        border: 2px solid var(--n-green);
        background: var(--n-surface);
        font-size: 26px;
        color: #fff;
        cursor: pointer;
        padding: 0;
      }
      .check.done {
        background: var(--n-green);
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .hidden-note {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        align-items: center;
        border: 1.5px dashed var(--n-line);
        border-radius: 14px;
        padding: 12px 14px;
        font-size: 14px;
        margin-top: 8px;
        color: var(--n-muted);
      }
      .hidden-note button {
        border: 0;
        background: none;
        color: var(--n-accent-text);
        font-weight: 700;
        text-decoration: underline;
        font-size: 14px;
        cursor: pointer;
      }
      .foot {
        position: sticky;
        bottom: 0;
        background: var(--n-bg);
        padding: 12px 0 4px;
        display: grid;
        gap: 8px;
      }
      .hint {
        font-size: 12px;
        color: var(--n-muted);
      }
      .finish {
        width: 100%;
        padding: 18px;
        font-size: 17px;
        border-radius: 16px;
      }
      .btn.small {
        padding: 10px 14px;
        font-size: 14px;
      }
      .amount {
        padding: 20px;
        display: grid;
        gap: 14px;
      }
      .sheet-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .buyrow {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--n-bg);
        border-radius: 14px;
        padding: 10px 14px;
      }
      .lbl {
        font-weight: 700;
      }
      .count-banner {
        display: flex;
        justify-content: space-between;
        background: var(--n-dark);
        color: #fff;
        border-radius: 14px;
        padding: 14px 16px;
        font-weight: 700;
      }
      .progress {
        height: 6px;
        background: var(--n-border);
        border-radius: 3px;
        margin: 8px 0;
      }
      .pbar {
        height: 100%;
        border-radius: 3px;
        background: var(--n-green);
        width: 0;
      }
      .count-list {
        margin-top: 8px;
      }
      .count-list .row {
        gap: 8px;
      }
      .count-list .check {
        width: 46px;
        height: 46px;
        border-radius: 23px;
        flex: none;
      }
      .count-list .nm {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow-wrap: break-word;
        hyphens: auto;
        line-height: 1.2;
      }
      /* shopping rows: up to two lines, the full name is one tap on the picture away */
      .row .nm {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow-wrap: break-word;
        hyphens: auto;
        line-height: 1.2;
      }
      .editrow {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        border: 0;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .editrow .txt {
        display: grid;
      }
      .editrow .chev {
        flex: none;
        font-size: 22px;
        color: var(--n-muted);
        padding: 0 4px;
      }
      [data-wish-scan] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .zoombtn {
        flex: none;
        border: 0;
        padding: 0;
        background: none;
        cursor: zoom-in;
        border-radius: 10px;
      }
      .zoom {
        position: fixed;
        inset: 0;
        z-index: 120;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 24px;
        box-sizing: border-box;
        color: #fff;
        text-align: center;
        cursor: zoom-out;
      }
      .zoom .zimg {
        width: min(82vw, 440px);
        aspect-ratio: 1;
        border-radius: 22px;
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        display: grid;
        place-items: center;
        font-size: min(40vw, 200px);
      }
      .zoom .zimg.photo {
        background-color: #000;
      }
      .zoom .zname {
        font-size: 22px;
        font-weight: 800;
        max-width: 520px;
        overflow-wrap: anywhere;
      }
      .zoom .zsub {
        font-size: 15px;
        opacity: 0.8;
        max-width: 520px;
      }
      .count-foot {
        position: sticky;
        bottom: 0;
        background: var(--n-bg);
        padding: 12px 0 4px;
      }
      .all-items .row {
        margin-top: 8px;
      }
      .all-items .field {
        width: 100%;
        box-sizing: border-box;
        margin: 10px 0 2px;
        border-radius: 14px;
      }
    `,
  ];

  protected updated() {
    const bar = this.renderRoot.querySelector<HTMLElement>(".pbar");
    if (bar) bar.style.width = `${bar.getAttribute("data-pbar") ?? 0}%`;
    const fill = this.renderRoot.querySelector<HTMLElement>(".ibar i");
    if (fill) fill.style.width = `${fill.getAttribute("data-w") ?? 0}%`;
  }
}
customElements.define("nachschub-einkaufen-card", NachschubEinkaufenCard);
