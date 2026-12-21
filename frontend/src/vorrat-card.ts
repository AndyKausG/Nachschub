import { css, html, nothing } from "lit";
import { type CardConfig, NachschubBase } from "./base-card";
import "./components/long-press-menu";
import "./components/kitchen-menu";
import "./components/list-sheet";
import { personsOf } from "./components/kitchen-menu";
import "./components/press";
import "./components/scan-flow";
import "./components/tile";
import { tileStyles, type TileVariant } from "./components/tile";
import { groups, restocks, visible, parseWish } from "./format";
import { t } from "./i18n";
import { Lockout } from "./lockout";
import { daysUntil } from "./mhd";
import { baseStyles } from "./styles";
import type { Item, LogEntry, Snapshot, Status } from "./types";
import { uiStyles } from "./ui";

const MIN_TILE_PX = 132;
/** a small catalog does not get screen-high tiles either */
const MIN_ROWS = 3;

/** Configured columns, capped by the card width so a phone never gets 6 tiny columns. */
export function effectiveCols(configured: number | undefined, width: number): number {
  const cap = width > 0 && width <= 520 ? 3 : width > 0 && width <= 900 ? 4 : Infinity;
  return Math.min(configured || 6, cap);
}

/** locked: look only · capture: tap = -1 · edit: tap opens the menu · free: no lock configured */
interface Filters {
  favs: number;
  groups: string[];
  mhd: boolean;
  expiring: number;
}
const LOGO = html`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const opt = (value: string, label: string) => ({ value, label });
const LABELS: Record<string, [string, string]> = {
  kacheln: ["Kacheln", "Tiles"],
  filter: ["Filter", "Filters"],
  tippen: ["Bedienung", "Touch"],
  gruppiert: ["„Alle“ nach Gruppen gliedern", "Split “All” by group"],
  kacheln_wachsen: ["Kacheln in Filtern größer", "Bigger tiles in filters"],
  favoriten: ["Mit Favoriten starten", "Start with favourites"],
  spalten: ["Spalten", "Columns"],
  geraet: ["Gerätename (Protokoll)", "Device name (log)"],
  person: ["Person (eigener Korb)", "Person (own basket)"],
};
const HELP: Record<string, [string, string]> = {
  kacheln: ["Klassisch, Füllstand (füllt sich wie ein Glas), Vollbild, Ring oder kompakte Liste", "Classic, fill level, full picture, ring or compact list"],
  filter: ["Chip-Zeile, Seitenleiste links (Querformat) oder Umschalter Alle|★|MHD + Gruppe ▾", "Chip row, left sidebar (landscape) or switch All|★|MHD + Group ▾"],
  tippen: ["Halten: Kachel halten = 1 geöffnet, Tippen = Menü (kindersicher, Küchentablet). Direkt: Tippen = 1 geöffnet, Halten = Menü (Handy)", "Hold: hold a tile = opened 1, tap = menu (child-safe kitchen tablet). Direct: tap = opened 1, hold = menu (phone)"],
  favoriten: ["Startet im Filter ★ Favoriten und kehrt nach einer Minute ohne Bedienung dorthin zurück", "Starts in ★ Favourites and returns there after a minute idle"],
  kacheln_wachsen: ["Wenige Artikel im Filter: Kacheln bis 1/3 der Höhe", "Few items in a filter: tiles up to a third of the height"],
};

/** Schema for HA's form editor (labels follow the HA language). */
export function vorratConfigForm() {
  const de = (document.documentElement.lang || navigator.language || "de").toLowerCase().startsWith("de");
  const l = (m: Record<string, [string, string]>, k: string) => (m[k] ? m[k][de ? 0 : 1] : undefined);
  return {
    schema: [
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "kacheln",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  opt("klassisch", de ? "Klassisch" : "Classic"),
                  opt("fuellstand", de ? "Füllstand" : "Fill level"),
                  opt("vollbild", de ? "Vollbild" : "Full picture"),
                  opt("ring", "Ring"),
                  opt("liste", de ? "Kompakte Liste" : "Compact list"),
                ],
              },
            },
          },
          {
            name: "filter",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  opt("chips", de ? "Chip-Zeile" : "Chip row"),
                  opt("seitenleiste", de ? "Seitenleiste" : "Sidebar"),
                  opt("umschalter", de ? "Umschalter" : "Switch"),
                ],
              },
            },
          },
        ],
      },
      {
        name: "tippen",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              opt("halten", de ? "Halten = 1 geöffnet (Küchentablet)" : "Hold = opened 1 (kitchen tablet)"),
              opt("direkt", de ? "Tippen = 1 geöffnet (Handy)" : "Tap = opened 1 (phone)"),
            ],
          },
        },
      },
      { name: "gruppiert", selector: { boolean: {} } },
      { name: "kacheln_wachsen", selector: { boolean: {} } },
      { name: "favoriten", selector: { boolean: {} } },
      { name: "spalten", selector: { number: { min: 2, max: 10, mode: "box" } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "geraet", selector: { text: {} } },
          { name: "person", selector: { text: {} } },
        ],
      },
    ],
    computeLabel: (s: { name: string }) => l(LABELS, s.name),
    computeHelper: (s: { name: string }) => l(HELP, s.name),
  };
}

const SCAN_ICON = html`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`;

export function navigate(path: string) {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

export class NachschubVorratCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _group: { state: true },
    _counted: { state: true },
    _pulse: { state: true },
    _bar: { state: true },
    _menuItem: { state: true },
    _scanning: { state: true },
    _wished: { state: true },
    _hist: { state: true },
    _adding: { state: true },
    _query: { state: true },
    _mhdOnly: { state: true },
    _favOnly: { state: true },
    _groupsCollapsed: { state: true },
    _groupMenu: { state: true },
    _searching: { state: true },
    _kitchen: { state: true },
    _list: { state: true },
    _width: { state: true },
  };

  private _lock = new Lockout(1500);
  declare protected _group: string;
  declare protected _counted: Set<string>;
  declare protected _pulse: Set<string>;
  declare protected _bar?: { text: string; run?: () => Promise<unknown> };
  /** kitchen menu of a tile (tap), optionally opened at the "for whom" step */
  declare protected _kitchen?: { id: string; step: "main" | "list" };
  declare protected _list: boolean;
  declare protected _menuItem?: Item;
  declare protected _scanning: boolean;
  declare protected _wished?: { n: number; w: string };
  declare protected _hist: boolean;
  declare protected _adding: boolean;
  declare protected _query: string;
  declare protected _mhdOnly: boolean;
  declare protected _favOnly: boolean;
  /** the group chips do not fit in the header: one "Gruppe ▾" chip opens them below */
  declare protected _groupsCollapsed: boolean;
  declare protected _groupMenu: boolean;
  /** width the inline group chips needed, to expand them again when there is room */
  private _inlineNeed = 0;
  private _groupsKey = "";
  declare protected _searching: boolean;

  declare protected _width: number;
  private _ro?: ResizeObserver;
  private _pending?: { itemId: string; lastId?: string };
  private _barTimer?: ReturnType<typeof setTimeout>;
  private _rows = 1;

  constructor() {
    super();
    this._group = "";
    this._counted = new Set();
    this._pulse = new Set();
    this._scanning = false;
    this._hist = false;
    this._adding = false;
    this._query = "";
    this._mhdOnly = false;
    this._favOnly = false;
    this._groupsCollapsed = false;
    this._groupMenu = false;
    this._searching = false;
    this._list = false;
    this._width = 0;
  }

  static getStubConfig() {
    return {};
  }

  /** HA's built-in visual editor (dashboard → edit card): dropdowns instead of YAML. */
  static getConfigForm() {
    return vorratConfigForm();
  }

  protected onSnapshot(s: Snapshot) {
    const p = this._pending;
    if (p) {
      const top = s.recent[0];
      if (top && top.item_id === p.itemId && top.id !== p.lastId && top.art === "consume") {
        this._pending = undefined;
        this._showBar(t("km_opened_n", this.lang, { name: top.item_name, n: top.vorher - top.nachher }), () => this.api!.undo(top.id));
      }
    }
  }

  private _showBar(text: string, run?: () => Promise<unknown>) {
    this._bar = { text, run };
    clearTimeout(this._barTimer);
    this._barTimer = setTimeout(() => (this._bar = undefined), 5000);
  }

  private _flag(set: "_counted" | "_pulse", id: string, ms: number) {
    this[set] = new Set(this[set]).add(id);
    setTimeout(() => {
      const next = new Set(this[set]);
      next.delete(id);
      this[set] = next;
    }, ms);
  }

  private _idleTimer?: ReturnType<typeof setTimeout>;

  /** Halten = 1 geöffnet, Tippen = Menü (kitchen tablet); "direkt": the other way round. */
  private _direct(): boolean {
    return this._config.tippen === "direkt" || this._config.sperre === false;
  }

  /** Any touch restarts the idle timer; idle, the card returns to its start view. */
  private _touch() {
    clearTimeout(this._idleTimer);
    if (!this._config.favoriten) return;
    this._idleTimer = setTimeout(() => {
      if (this._menuItem || this._kitchen || this._list || this._scanning || this._adding || this._hist) return this._touch();
      this._query = "";
      this._searching = false;
      this._startFilter();
    }, 60_000);
  }

  setConfig(config: CardConfig) {
    super.setConfig(config);
    if (config?.favoriten) this._startFilter();
    this.requestUpdate(); // the config is no reactive property
  }

  /** Back to the configured start view (favourites) — on load and after a minute idle. */
  private _startFilter() {
    this._favOnly = true;
    this._group = "";
    this._mhdOnly = false;
  }

  connectedCallback() {
    super.connectedCallback();
    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver((entries) => (this._width = Math.round(entries[0].contentRect.width)));
      this._ro.observe(this);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect();
    clearTimeout(this._idleTimer);
  }

  private _tap(item: Item) {
    if (!this._connected) return;
    if (this._direct()) void this._consume(item);
    else this._kitchen = { id: item.id, step: "main" };
  }

  private _long(item: Item) {
    if (!this._connected) return;
    if (this._direct()) this._kitchen = { id: item.id, step: "main" };
    else void this._consume(item);
  }

  /** One opened: guarded against double taps, with an undo bar once it is logged. */
  private async _consume(item: Item) {
    if (!this._lock.tryAcquire(item.id)) return;
    this._flag("_pulse", item.id, 400);
    if (item.bestand <= 0) return; // empty: nothing to take, nothing to undo
    this._flag("_counted", item.id, 1500);
    this._pending = { itemId: item.id, lastId: this._snap?.recent[0]?.id };
    const ok = await this.run(() => this.api!.consume(item.id));
    if (!ok) this._pending = undefined;
  }

  private _undo(logId: string) {
    this._bar = undefined;
    return this.run(() => this.api!.undo(logId));
  }

  private _statusChanged(e: CustomEvent<{ itemId: string; name: string; previous: Status }>) {
    const { itemId, name, previous } = e.detail;
    this._showBar(name, () => this.api!.updateItem(itemId, { status: previous }));
  }

  private _barRun() {
    const bar = this._bar;
    this._bar = undefined;
    if (bar?.run) void this.run(bar.run);
  }

  private _done(e: CustomEvent<{ text: string; undo?: () => Promise<unknown> }>) {
    this._showBar(e.detail.text, e.detail.undo);
  }

  private _time(zeit: string) {
    return new Date(zeit).toLocaleTimeString(this.lang, { hour: "2-digit", minute: "2-digit" });
  }

  private _describe(e: LogEntry): string {
    const lang = this.lang;
    const name = e.item_name;
    switch (e.art) {
      case "consume":
        return t("hist_consume", lang, { name, n: e.vorher - e.nachher });
      case "restock":
        return t("hist_restock", lang, { name });
      case "set_stock":
        return t("hist_set_stock", lang, { name, n: e.nachher });
      case "undo":
        return e.item_id ? t("hist_undo", lang, { name }) : t("hist_undo_finish", lang);
      case "finish":
        return t("hist_finish", lang, { n: e.nachher });
      case "merge":
        return t("hist_merge", lang, { name, n: e.nachher });
      default:
        return t("hist_check", lang, { name });
    }
  }

  protected updated() {
    this._fitChips();
    for (const grid of this.renderRoot.querySelectorAll<HTMLElement>(".grid")) {
      grid.style.setProperty("--rows", String(this._rows));
      grid.style.setProperty("--cols", String(effectiveCols(this._config.spalten, this._width)));
    }
  }

  /** Many or long group names: collapse them into one chip instead of scrolling sideways. */
  private _fitChips() {
    if ((this._config.filter ?? "chips") !== "chips") return;
    const chips = this.renderRoot.querySelector<HTMLElement>(".chips");
    if (!chips || !chips.clientWidth) return;
    if (!this._groupsCollapsed) {
      if (chips.scrollWidth > chips.clientWidth + 2) {
        this._inlineNeed = chips.scrollWidth;
        this._groupsCollapsed = true;
      }
    } else if (this._inlineNeed && chips.clientWidth >= this._inlineNeed + 2) {
      this._groupsCollapsed = false;
      this._groupMenu = false;
    }
  }

  /** Not in stock and no item yet: note it for the shopping list. */
  private async _addWish() {
    const { text, menge } = parseWish(this._query);
    if (!text || !this.api) return;
    if (await this.run(() => this.api!.addWish(text, menge))) {
      this._query = "";
      this._searching = false;
      this._wished = { n: menge, w: text };
      setTimeout(() => (this._wished = undefined), 4000);
    }
  }

  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  /** Group chips and the favourites chip exclude each other ("Alle" clears both). */
  private _pick(g: string) {
    this._group = g;
    this._favOnly = false;
    this._groupMenu = false;
  }

  private _pickFav() {
    this._groupMenu = false;
    this._favOnly = !(this._favOnly && this._snap?.items.some((i) => i.favorit));
    this._group = "";
  }

  private _openSearch() {
    const input = this.renderRoot.querySelector<HTMLInputElement>("[data-search-input]");
    this._searching = true;
    input?.focus();
  }

  /** "Alle", favourites and MHD: the same buttons as chips, segments or sidebar rows. */
  private _baseFilters(f: Filters) {
    const lang = this.lang;
    return html`<div class="fset">${f.groups.length || f.favs
      ? html`<button class="chip ${!this._group && !(this._favOnly && f.favs) ? "active" : ""}" data-group=""
          @click=${() => this._pick("")}>${t("all_groups", lang)}</button>`
      : nothing}${f.favs
      ? html`<button class="chip favchip ${this._favOnly && f.favs ? "active" : ""}" data-fav-filter
          @click=${() => this._pickFav()}>★ ${t("favourites", lang)}</button>`
      : nothing}${f.mhd
      ? html`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${f.expiring ? "warn" : ""}" data-mhd-filter
          @click=${() => (this._mhdOnly = !this._mhdOnly)}>${t("mhd_chip", lang)}${f.expiring ? ` · ${f.expiring}` : ""}</button>`
      : nothing}</div>`;
  }

  private _groupBtns(groups: string[]) {
    return groups.map(
      (g) => html`<button class="chip ${this._group === g ? "active" : ""}" data-group=${g}
        @click=${() => this._pick(g)}>${g}</button>`,
    );
  }

  private _groupMenuChip() {
    return html`<button class="chip groupchip ${this._group ? "active" : ""} ${this._groupMenu ? "open" : ""}" data-group-menu
      aria-expanded=${this._groupMenu ? "true" : "false"}
      @click=${() => (this._groupMenu = !this._groupMenu)}>${this._group || t("group", this.lang)} ▾</button>`;
  }

  /** "Alle" split by group (option gruppiert); items without a group come last. */
  private _sections(items: Item[]): { name: string; items: Item[] }[] {
    const by = new Map<string, Item[]>();
    for (const i of items) {
      const k = i.gruppe || "";
      by.set(k, [...(by.get(k) ?? []), i]);
    }
    return [...by.keys()]
      .sort((a, b) => (!a ? 1 : !b ? -1 : a.localeCompare(b)))
      .map((k) => ({ name: k || t("no_group", this.lang), items: by.get(k)! }));
  }

  render() {
    const lang = this.lang;
    const snap = this._snap;
    const items = snap ? visible(snap.items) : [];
    const q = this._query.trim().toLowerCase();
    // used-up stock-only items (e.g. eaten frozen portions) only show when editing or searching
    const favs = items.filter((i) => i.favorit).length;
    const groupList = groups(items);
    const key = groupList.join("|");
    if (key !== this._groupsKey) {
      // other groups: measure again whether they fit inline
      this._groupsKey = key;
      this._groupsCollapsed = false;
      this._inlineNeed = 0;
    }
    const direct = this._direct();
    const listed = items.filter((i) => restocks(i) || i.bestand > 0 || !!q || direct);
    const shown = listed
      // a search looks through everything: group, favourites and MHD filters pause while typing
      .filter((i) => !!q || !this._group || i.gruppe === this._group)
      // no favourites (yet): the filter would show nothing, so it is ignored
      .filter((i) => !!q || !this._favOnly || !favs || !!i.favorit)
      .filter((i) => !!q || !this._mhdOnly || !!i.mhd)
      .filter((i) => !q || i.name.toLowerCase().includes(q) || (i.gruppe ?? "").toLowerCase().includes(q));
    // ... and then at the end
    shown.sort((a, b) => Number(!restocks(a) && a.bestand <= 0) - Number(!restocks(b) && b.bestand <= 0));
    const cols = effectiveCols(this._config.spalten, this._width);
    if (this._mhdOnly && !q) shown.sort((a, b) => (a.mhd ?? "").localeCompare(b.mhd ?? ""));
    const withMhd = items.filter((i) => i.mhd);
    const warn = snap?.warn_tage ?? 3;
    const expiring = withMhd.filter((i) => daysUntil(i.mhd!) <= warn).length;
    // adding needs a keyboard: only where taps book directly (phone), not on the kitchen tablet
    const plusTile = !!snap && direct;
    // tiles keep the size they have under "Alle": a filter leaves the rest empty
    // instead of stretching two tiles over the whole screen
    const rowsFor = (n: number) => Math.ceil((n + (plusTile ? 1 : 0)) / cols);
    const cfg = this._config;
    // filtered views either keep the "Alle" tile size or (kacheln_wachsen) grow up to a third of the height
    this._rows = cfg.kacheln_wachsen
      ? Math.max(MIN_ROWS, rowsFor(shown.length))
      : Math.max(MIN_ROWS, rowsFor(shown.length), rowsFor(listed.length));
    const onList = (snap ? snap.missing.length : 0) + (snap?.wishes?.length ?? 0);
    const history = (snap?.recent ?? []).slice(0, 5);
    const variant = (cfg.kacheln ?? "klassisch") as TileVariant;
    const list = variant === "liste";
    const mode = cfg.filter ?? "chips";
    // the sidebar needs room: on a phone it falls back to the chip row
    const side = mode === "seitenleiste" && !(this._width > 0 && this._width <= 700);
    const seg = mode === "umschalter" || (mode === "seitenleiste" && !side);
    const f: Filters = { favs, groups: groupList, mhd: withMhd.length > 0, expiring };
    const allView = !q && !this._group && !(this._favOnly && favs) && !this._mhdOnly;
    const sections = cfg.gruppiert && allView && groupList.length ? this._sections(shown) : undefined;
    const paused = q ? "paused" : "";
    const tile = (i: Item) => html`<nachschub-tile data-id=${i.id} .item=${i} .lang=${lang} .variant=${variant}
      .photo=${this.photoOf(i)} .holdRing=${!direct}
      .inBasket=${(snap?.basket ?? []).includes(i.id) || (snap?.basket_andere ?? []).includes(i.id)} .counted=${this._counted.has(i.id)} .pulse=${this._pulse.has(i.id)}
      @tile-tap=${() => this._tap(i)}
      @tile-long=${() => this._long(i)}></nachschub-tile>`;
    const addTile = plusTile
      ? html`<button class="addtile" data-add-tile aria-label=${t("add_item", lang)}
          @click=${() => (this._adding = true)}>+</button>`
      : nothing;
    const kitchen = this._kitchen && snap?.items.find((i) => i.id === this._kitchen!.id);
    return html`<div class="root" @pointerdown=${() => this._touch()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${LOGO}
        <nachschub-press @press-long=${() => (this._scanning = true)}><h1>Vorrat</h1></nachschub-press>
        ${side
          ? html`<div class="chips spacer"></div>`
          : seg
            ? html`<div class="chips seg-row ${paused}" title=${q ? t("search_all_hint", lang) : ""}>
                ${favs || withMhd.length || groupList.length ? html`<div class="seg" data-segment>${this._baseFilters(f)}</div>` : nothing}
                ${groupList.length ? this._groupMenuChip() : nothing}</div>`
            : html`<div class="chips ${paused}" title=${q ? t("search_all_hint", lang) : ""}>
                ${this._baseFilters(f)}
                ${this._groupsCollapsed && groupList.length ? this._groupMenuChip() : this._groupBtns(groupList)}</div>`}
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${t("search", lang)}
            @input=${(e: Event) => (this._query = (e.target as HTMLInputElement).value)} />
          <button data-search-close aria-label=${t("close", lang)}
            @click=${() => { this._query = ""; this._searching = false; }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${t("search", lang)}
          @click=${() => this._openSearch()}>🔍</button>
        <button class="searchbtn scanbtn ${this._searching ? "gone" : ""}" data-scan aria-label=${t("scan_lookup", lang)}
          title=${t("scan_lookup", lang)} @click=${() => (this._scanning = true)}>${SCAN_ICON}</button>
        ${history.length
          ? html`<button class="searchbtn histbtn2 ${this._searching ? "gone" : ""}" data-history aria-label=${t("history", lang)}
              title=${t("history", lang)} @click=${() => (this._hist = true)}>🕘</button>`
          : nothing}
        <button class="listpill" ?data-some=${onList > 0} data-list-open
          aria-label=${onList ? t("list_n", lang, { n: onList }) : t("list_empty_pill", lang)}
          @click=${() => (this._list = true)}>🛒 ${onList
            ? html`<span class="lpn">${onList}</span><span class="lpt"> ${t("list_suffix", lang)}</span>`
            : t("list_empty_pill", lang)}</button>
      </div>
      ${(this._groupsCollapsed || seg) && this._groupMenu && !side
        ? html`<div class="groupmenu" data-group-panel>${this._groupBtns(groupList)}</div>`
        : nothing}
      <div class="notices">
        ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : nothing}
        ${this._error ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>` : nothing}
      </div>
      <div class="body">
        ${side
          ? html`<nav class="side ${paused}" data-sidebar>
              ${this._baseFilters(f)}
              ${groupList.length ? html`<div class="fset"><div class="sidehead">${t("groups_head", lang)}</div>${this._groupBtns(groupList)}</div>` : nothing}
            </nav>`
          : nothing}
        ${sections
          ? html`<div class="sections" data-sections>
              ${sections.map(
                (sec) => html`<section data-section=${sec.name}>
                  <h3 class="sechead">${sec.name} · ${sec.items.length}</h3>
                  <div class="grid sec ${list ? "list" : ""}">${sec.items.map(tile)}</div>
                </section>`,
              )}
              ${plusTile ? html`<div class="grid sec ${list ? "list" : ""}">${addTile}</div>` : nothing}
            </div>`
          : html`<div class="grid ${list ? "list" : ""}">
              ${shown.map(tile)}
              ${snap && q && shown.length === 0
                ? html`<div class="nohits" data-no-hits>${t("no_hits", lang)}
                    <button class="btn wishbtn" data-wish-add @click=${() => this._addWish()}>💭 ${t("wish_add", lang, { q: parseWish(this._query).text })}</button></div>`
                : nothing}
              ${this._wished ? html`<div class="nohits wished" data-wished>${t("wish_added", lang, this._wished)}</div>` : nothing}
              ${addTile}
            </div>`}
      </div>
      ${this._bar
        ? html`<div class="undo-bar" data-undo-bar><span class="txt">${this._bar.text}</span>
            ${this._bar.run ? html`<button @click=${() => this._barRun()}>${t("undo", lang)}</button>
              <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg>` : nothing}</div>`
        : nothing}
      ${this._hist
        ? html`<nachschub-sheet @close=${() => (this._hist = false)}><div class="history">
            <h2>${t("recent", lang)}</h2><ul>
              ${history.map(
                (e) => html`<li><div class="txt"><div class="what">${this._describe(e)}</div>
                    <div class="meta">${this._time(e.zeit)} · ${e.quelle}</div></div>
                  ${e.rueckgaengig || e.art === "undo"
                    ? html`<span class="nobtn"></span>`
                    : html`<button @click=${() => this._undo(e.id)}>${t("undo", lang)}</button>`}</li>`,
              )}</ul></div></nachschub-sheet>`
        : nothing}
      ${this._adding
        ? html`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${lang}
            .groups=${groups(items)} .shops=${snap?.shops ?? []}
            @close=${() => (this._adding = false)}></nachschub-artikel-form></div></div>`
        : nothing}
      ${this._scanning
        ? html`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${lang}
            .items=${snap?.items ?? []} .shops=${snap?.shops ?? []} .openable=${true}
            @open-item=${(e: CustomEvent<string>) => (this._kitchen = { id: e.detail, step: "main" })}
            @close=${() => (this._scanning = false)}></nachschub-scan-flow></div>`
        : nothing}
      ${this._list
        ? html`<nachschub-list-sheet .items=${snap?.items ?? []} .missing=${snap?.missing ?? []} .wishes=${snap?.wishes ?? []}
            .api=${this.api} .lang=${lang} .photos=${(i: Item) => this.photoOf(i)}
            @pick=${(e: CustomEvent<{ id: string }>) => (this._kitchen = { id: e.detail.id, step: "list" })}
            @done=${(e: CustomEvent) => this._done(e)} @failed=${(e: CustomEvent) => this.showError(e.detail)}
            @close=${() => (this._list = false)}></nachschub-list-sheet>`
        : nothing}
      ${kitchen
        ? html`<nachschub-kitchen-menu .item=${kitchen} .api=${this.api} .lang=${lang} .step=${this._kitchen!.step}
            .persons=${personsOf(this.api?.hass.states)} .photo=${this.photoOf(kitchen)}
            @done=${(e: CustomEvent) => this._done(e)} @failed=${(e: CustomEvent) => this.showError(e.detail)}
            @edit=${() => { this._menuItem = kitchen; this._kitchen = undefined; }}
            @close=${() => (this._kitchen = undefined)}></nachschub-kitchen-menu>`
        : nothing}
      ${this._menuItem
        ? html`<nachschub-item-menu .item=${snap?.items.find((i) => i.id === this._menuItem!.id) ?? this._menuItem}
            .api=${this.api} .groups=${groups(items)} .shops=${snap?.shops ?? []} .items=${snap?.items ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${lang}
            @status-changed=${(e: CustomEvent) => this._statusChanged(e)}
            @close=${() => (this._menuItem = undefined)}></nachschub-item-menu>`
        : nothing}
    </div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    tileStyles,
    css`
      :host {
        container-type: inline-size;
        height: 100%;
        min-height: 360px;
      }
      .root {
        height: 100%;
        min-height: 360px;
        display: flex;
        flex-direction: column;
        background: var(--n-bg);
        padding: 12px 16px;
        box-sizing: border-box;
      }
      .head {
        position: relative;
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      .logo {
        flex: none;
        border-radius: 10px;
      }
      h1 {
        margin: 0;
        font-size: 32px;
      }
      h2 {
        font-size: 12px;
        margin: 0 0 4px;
        color: var(--n-muted);
      }
      /* one row on every width: many groups scroll sideways instead of pushing
         search, status and lock into extra rows (wall tablets) */
      .chips {
        display: flex;
        gap: 8px;
        flex: 1 1 0;
        min-width: 0;
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 0;
        -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent);
        mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent);
      }
      .groupmenu {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 12px;
        margin: 2px 0 10px;
        border: 1px solid var(--n-line);
        border-radius: 16px;
        background: var(--n-surface);
      }
      .chip.groupchip.open {
        border-color: var(--n-text);
      }
      /* while searching the filters do not apply: shown faded */
      .chips.paused {
        opacity: 0.45;
      }
      .chips::-webkit-scrollbar {
        display: none;
      }
      .chips .chip {
        flex: none;
        white-space: nowrap;
      }
      .head {
        flex-wrap: nowrap;
      }
      .chip.mhdchip.warn:not(.active) {
        color: var(--n-red-text);
        border-color: var(--n-red-text);
      }
      .searchbtn {
        margin-left: auto;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        font-size: 18px;
        cursor: pointer;
      }
      .search {
        margin-left: auto;
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .search:not(.open) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        margin: 0;
      }
      .scanbtn {
        margin-left: 0;
        color: var(--n-text);
        display: grid;
        place-items: center;
        padding: 0;
      }
      .searchbtn.gone {
        display: none;
      }
      .search input {
        font-size: 18px;
        padding: 8px 12px;
        border: 1.5px solid var(--n-line);
        border-radius: 20px;
        background: var(--n-surface);
        color: var(--n-text);
        width: 220px;
        max-width: 40vw;
      }
      .search button {
        border: 0;
        background: none;
        font-size: 18px;
        cursor: pointer;
      }
      .nohits .wishbtn {
        display: block;
        margin-top: 12px;
      }
      .nohits.wished {
        color: var(--n-accent-text);
      }
      .nohits {
        grid-column: 1 / -1;
        padding: 24px;
        color: var(--n-muted);
        font-weight: 600;
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .grid {
        --cols: 6;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 14px;
        margin-top: 10px;
        grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
        grid-template-rows: repeat(var(--rows), minmax(${css`${MIN_TILE_PX}px`}, 1fr));
        overflow: auto;
      }
      .body {
        flex: 1;
        min-height: 0;
        display: flex;
        gap: 16px;
      }
      .body > .grid,
      .body > .sections {
        flex: 1;
        min-width: 0;
      }
      .fset {
        display: contents;
      }
      .chips.spacer {
        visibility: hidden;
      }
      /* option filter: seitenleiste */
      .side {
        flex: none;
        width: 200px;
        margin-top: 10px;
        padding-right: 14px;
        border-right: 1px solid var(--n-line);
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: auto;
        scrollbar-width: thin;
      }
      .side .chip {
        flex: none;
        text-align: left;
        border-radius: 12px;
        height: 40px;
        padding: 0 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .side .chip[data-group]:not([data-group=""]):not(.active) {
        border-color: transparent;
        background: transparent;
      }
      .side .sidehead {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 10px 4px 2px;
      }
      .side.paused {
        opacity: 0.45;
      }
      /* option filter: umschalter */
      .chips.seg-row {
        -webkit-mask-image: none;
        mask-image: none;
        align-items: center;
      }
      .seg {
        flex: none;
        display: flex;
        gap: 2px;
        padding: 3px;
        border: 1px solid var(--n-line);
        border-radius: 25px;
        background: var(--n-surface);
      }
      .seg .chip {
        height: 38px;
        border-radius: 19px;
      }
      .seg .chip:not(.active) {
        border-color: transparent;
        background: transparent;
      }
      /* option gruppiert */
      .sections {
        min-height: 0;
        overflow: auto;
        margin-top: 4px;
      }
      .sechead {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 12px 2px 8px;
      }
      .grid.sec {
        flex: none;
        margin-top: 0;
        overflow: visible;
        grid-template-rows: none;
        grid-auto-rows: clamp(150px, 15.5cqw, 196px);
      }
      .sections > .grid.sec:last-child:not(:first-child) {
        margin-top: 14px;
      }
      .grid.sec.list {
        grid-auto-rows: 66px;
      }
      /* option kacheln: liste */
      .grid.list {
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
        grid-template-rows: none;
        grid-auto-rows: 66px;
        align-content: start;
        gap: 10px;
      }
      .grid.list nachschub-tile,
      .grid.list .addtile {
        min-height: 0;
      }
      .grid.list .addtile {
        font-size: 30px;
      }
      }
      .addtile {
        min-height: ${css`${MIN_TILE_PX}px`};
        border: 2px dashed var(--n-line);
        border-radius: 16px;
        background: transparent;
        color: var(--n-muted);
        font-size: 44px;
        font-weight: 300;
        cursor: pointer;
      }
      .add-wrap {
        width: min(92vw, 460px);
        max-height: 92vh;
        overflow: auto;
        background: var(--n-bg);
        border-radius: 16px;
        padding: 12px;
        box-sizing: border-box;
      }
      .grid nachschub-tile {
        min-height: ${css`${MIN_TILE_PX}px`};
      }
      @container (max-width: 900px) {
        .grid {
          --cols: 4;
        }
      }
      /* phone: title, search, status and lock in one row; the group chips
         below in a single row to swipe instead of four wrapped rows */
      @container (max-width: 700px) {
        .head {
          gap: 10px;
          flex-wrap: wrap;
        }
        .chips {
          order: 10;
          flex: 1 1 100%;
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          margin: 0 -16px;
          padding: 2px 16px;
          scroll-padding: 0 16px;
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 16px, #000 calc(100% - 24px), transparent);
          mask-image: linear-gradient(90deg, transparent 0, #000 16px, #000 calc(100% - 24px), transparent);
        }
        .chips::-webkit-scrollbar {
          display: none;
        }
        .chips .chip {
          flex: none;
          white-space: nowrap;
        }
        .search.open {
          flex: 1 1 0;
          min-width: 0;
        }
        .search input {
          width: auto;
          flex: 1 1 0;
          min-width: 0;
          max-width: none;
        }
        .head.searching h1 {
          display: none;
        }

      }
      @container (max-width: 520px) {
        .grid {
          --cols: 3;
        }
        h1 {
          font-size: 28px;
        }
        .tile:not(.v-liste) .name {
          font-size: 15px;
        }
        /* phone: the list button shrinks to "🛒 14" and stays in the title row */
        .listpill .lpt {
          display: none;
        }
        .listpill {
          padding: 0 14px;
        }
        /* phone: the logo makes room for search, scan, status and lock */
        .head > .logo {
          display: none;
        }
        .tile .count {
          font-size: 14px;
        }
        .tile .meta {
          gap: 4px;
        }
        .tile .mhd {
          font-size: 11px;
          padding: 1px 6px;
        }
        .addtile {
          min-height: 120px;
        }
      }
      .listpill {
        flex: none;
        height: 44px;
        border-radius: 22px;
        border: 0;
        padding: 0 16px;
        font: inherit;
        font-weight: 800;
        font-size: 15px;
        white-space: nowrap;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
        cursor: pointer;
      }
      .listpill[data-some] {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .histbtn2 {
        margin-left: 0;
      }
      /* floats over the grid for a few seconds; the tiles keep the full height */
      .undo-bar {
        position: fixed;
        left: 50%;
        bottom: 20px;
        transform: translateX(-50%);
        z-index: 80;
        max-width: min(92vw, 640px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        display: flex;
        align-items: center;
        gap: 14px;
        background: var(--n-inverse);
        color: var(--n-on-inverse);
        border-radius: 16px;
        padding: 12px 16px;
        font-size: 20px;
        font-weight: 700;
      }
      .undo-bar .txt {
        flex: 1;
      }
      .undo-bar button {
        background: #f2c12e;
        color: var(--n-text);
        border: 0;
        border-radius: 12px;
        padding: 14px 24px;
        font-weight: 700;
        font-size: 18px;
        cursor: pointer;
      }
      .ring {
        width: 28px;
        height: 28px;
        transform: rotate(-90deg);
      }
      .ring circle {
        fill: none;
        stroke: #f2c12e;
        stroke-width: 4;
        stroke-dasharray: 94.25;
        stroke-dashoffset: 0;
        animation: n-ring 5s linear forwards;
      }
      @keyframes n-ring {
        to {
          stroke-dashoffset: 94.25;
        }
      }
      .history {
        min-width: 0;
        padding: 4px 16px 16px;
      }
      .history h2 {
        margin: 0 0 8px;
        font-size: 18px;
      }
      .history ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
        padding: 10px 0;
        border-top: 1px solid var(--n-border);
      }
      .history .what {
        font-size: 16px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .history .meta {
        font-size: 13px;
        color: var(--n-muted);
        margin-top: 2px;
      }
      .history button {
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 15px;
        border-radius: 10px;
        padding: 8px 10px;
        font-weight: 700;
        cursor: pointer;
      }
      .scan-overlay {
        position: fixed;
        inset: 0;
        background: #1a1f1c99;
        z-index: 90;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scan-overlay nachschub-scan-flow {
        width: min(92vw, 460px);
        max-height: 92vh;
        overflow: auto;
      }
    `,
  ];
}
customElements.define("nachschub-vorrat-card", NachschubVorratCard);
