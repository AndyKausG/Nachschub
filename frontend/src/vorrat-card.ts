import { css, html } from "lit";
import { NachschubBase } from "./base-card";
import "./components/long-press-menu";
import "./components/press";
import "./components/scan-flow";
import "./components/tile";
import { tileStyles } from "./components/tile";
import { groups, visible } from "./format";
import { t } from "./i18n";
import { Lockout } from "./lockout";
import { baseStyles } from "./styles";
import type { Item, Snapshot, Status } from "./types";

const MIN_TILE_PX = 104;

export class NachschubVorratCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _group: { state: true },
    _counted: { state: true },
    _pulse: { state: true },
    _bar: { state: true },
    _menuItem: { state: true },
    _scanning: { state: true },
  };

  private _lock = new Lockout(1500);
  declare protected _group: string;
  declare protected _counted: Set<string>;
  declare protected _pulse: Set<string>;
  declare protected _bar?: { text: string; run: () => Promise<unknown> };
  declare protected _menuItem?: Item;
  declare protected _scanning: boolean;
  private _pending?: { itemId: string; lastId?: string };
  private _barTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._group = "";
    this._counted = new Set();
    this._pulse = new Set();
    this._scanning = false;
  }

  static getStubConfig() {
    return {};
  }

  protected onSnapshot(s: Snapshot) {
    const p = this._pending;
    if (p) {
      const top = s.recent[0];
      if (top && top.item_id === p.itemId && top.id !== p.lastId && top.art === "consume") {
        this._pending = undefined;
        this._showBar(`${top.item_name} −${top.vorher - top.nachher}`, () => this.api!.undo(top.id));
      }
    }
  }

  private _showBar(text: string, run: () => Promise<unknown>) {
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

  private async _tap(item: Item) {
    if (!this._connected) return;
    if (!this._lock.tryAcquire(item.id)) return;
    this._flag("_counted", item.id, 1500);
    this._flag("_pulse", item.id, 400);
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
    this._showBar(`${name}`, () => this.api!.updateItem(itemId, { status: previous }));
  }

  private _barRun() {
    const bar = this._bar;
    this._bar = undefined;
    if (bar) void this.run(bar.run);
  }

  private _time(zeit: string) {
    return new Date(zeit).toLocaleTimeString(this.lang, {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  private _rows = 1;

  protected updated() {
    const grid = this.renderRoot.querySelector<HTMLElement>(".grid");
    if (!grid) return;
    grid.style.setProperty("--rows", String(this._rows));
    if (this._config.spalten) grid.style.setProperty("--cols", String(this._config.spalten));
  }

  render() {
    const lang = this.lang;
    const snap = this._snap;
    const items = snap ? visible(snap.items) : [];
    const shown = this._group ? items.filter((i) => i.gruppe === this._group) : items;
    const cols = this._config.spalten;
    this._rows = Math.max(1, Math.ceil(shown.length / (cols ?? 6)));
    const missing = snap ? snap.missing.length : 0;
    return html`<div class="root">
      <div class="head">
        <nachschub-press @press-long=${() => (this._scanning = true)}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${groups(items).length
            ? ["", ...groups(items)].map(
                (g) => html`<button class="chip ${this._group === g ? "active" : ""}"
                  @click=${() => (this._group = g)}>${g === "" ? t("all_groups", lang) : g}</button>`,
              )
            : ""}
        </div>
        <div class="missing" ?data-some=${missing > 0}>
          ${missing ? t("missing_n", lang, { n: missing }) : t("nothing_missing", lang)}
        </div>
      </div>
      ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : ""}
      ${this._error
        ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>`
        : ""}
      <div class="grid">
        ${shown.map(
          (i) => html`<nachschub-tile data-id=${i.id} .item=${i} .lang=${lang}
            .counted=${this._counted.has(i.id)} .pulse=${this._pulse.has(i.id)}
            @tile-tap=${() => this._tap(i)}
            @tile-long=${() => (this._menuItem = i)}></nachschub-tile>`,
        )}
      </div>
      ${this._bar
        ? html`<div class="undo-bar"><span>${this._bar.text}</span>
            <button @click=${() => this._barRun()}>${t("undo", lang)}</button></div>`
        : ""}
      ${snap && snap.recent.length
        ? html`<div class="history"><h2>${t("recent", lang)}</h2><ul>
            ${snap.recent.slice(0, 5).map(
              (e) => html`<li><span>${this._time(e.zeit)} · ${e.item_name} ·
                ${e.vorher}→${e.nachher} · ${e.quelle}</span>
                ${e.rueckgaengig || e.art === "undo"
                  ? ""
                  : html`<button @click=${() => this._undo(e.id)}>${t("undo", lang)}</button>`}</li>`,
            )}</ul></div>`
        : ""}
      ${this._scanning
        ? html`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${lang}
            .items=${snap?.items ?? []} .openable=${true}
            @open-item=${(e: CustomEvent<string>) => (this._menuItem = snap?.items.find((i) => i.id === e.detail))}
            @close=${() => (this._scanning = false)}></nachschub-scan-flow></div>`
        : ""}
      ${this._menuItem
        ? html`<nachschub-item-menu .item=${this._menuItem} .api=${this.api}
            .groups=${groups(items)} .lang=${lang}
            @status-changed=${(e: CustomEvent) => this._statusChanged(e)}
            @close=${() => (this._menuItem = undefined)}></nachschub-item-menu>`
        : ""}
    </div>`;
  }

  static styles = [
    baseStyles,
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
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      h1 {
        margin: 0;
        font-size: 28px;
      }
      h2 {
        font-size: 16px;
        margin: 12px 0 4px;
      }
      .chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .missing {
        margin-left: auto;
        border-radius: 20px;
        height: 40px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-weight: 700;
        background: #e8f3ec;
        color: var(--n-dark);
      }
      .missing[data-some] {
        background: var(--n-red-bg);
        color: var(--n-red);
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
      @container (max-width: 900px) {
        .grid {
          --cols: 4;
        }
      }
      @container (max-width: 520px) {
        .grid {
          --cols: 2;
        }
      }
      .scan-overlay {
        position: fixed;
        inset: 0;
        background: #0008;
        z-index: 90;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scan-overlay nachschub-scan-flow {
        width: min(92vw, 420px);
      }
      .history ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 4px 0;
        font-size: 14px;
      }
      .history button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 8px;
        padding: 6px 12px;
      }
    `,
  ];
}
customElements.define("nachschub-vorrat-card", NachschubVorratCard);
