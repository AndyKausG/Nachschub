import { css, html } from "lit";
import { NachschubBase } from "./base-card";
import "./components/artikel-form";
import "./components/press";
import "./components/scan-flow";
import { groups } from "./format";
import { t } from "./i18n";
import { baseStyles } from "./styles";
import type { Item } from "./types";

type View = "list" | "all" | "add" | "scan";

export class NachschubEinkaufenCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _view: { state: true },
    _menu: { state: true },
    _amount: { state: true },
  };
  declare protected _view: View;
  declare protected _menu: boolean;
  declare protected _amount?: { item: Item; value: string };

  constructor() {
    super();
    this._view = "list";
    this._menu = false;
  }

  static getStubConfig() {
    return {};
  }

  private _byId(id: string): Item | undefined {
    return this._snap?.items.find((i) => i.id === id);
  }

  private async _check(item: Item) {
    if (!this._connected) return;
    await this.run(() => this.api!.restock(item.id));
  }

  private async _uncheck(item: Item) {
    if (!this._connected) return;
    const logId = this._snap?.basket_log[item.id];
    if (logId) await this.run(() => this.api!.undo(logId));
  }

  private _amountValid() {
    const v = this._amount?.value.trim() ?? "";
    return /^\d+$/.test(v) && Number(v) >= 1;
  }

  private async _saveAmount() {
    const a = this._amount;
    if (!a || !this._amountValid() || !this._connected) return;
    this._amount = undefined;
    await this.run(() => this.api!.restock(a.item.id, Number(a.value)));
  }

  private _row(item: Item, kind: "missing" | "basket") {
    const lang = this.lang;
    return html`<div class="row ${kind}" data-row=${item.id}>
      <div class="sym">${item.symbol}</div>
      <div class="txt">
        <div class="nm">${item.name}</div>
        <div class="sub">${t("have_target", lang, { b: item.bestand, s: item.soll })}</div>
      </div>
      ${kind === "missing"
        ? html`<div class="qty">${Math.max(1, item.soll - item.bestand)}</div>`
        : ""}
      <nachschub-press
        @press-tap=${() => (kind === "missing" ? this._check(item) : this._uncheck(item))}
        @press-long=${() => kind === "missing" && (this._amount = { item, value: String(item.soll) })}>
        <button class="check ${kind === "basket" ? "done" : ""}" aria-label=${item.name}>
          ${kind === "basket" ? "✓" : ""}
        </button>
      </nachschub-press>
    </div>`;
  }

  private _allItems() {
    const lang = this.lang;
    const items = this._snap?.items ?? [];
    return html`<div class="all-items">
      <button data-back @click=${() => (this._view = "list")}>←</button>
      ${items.map(
        (i) => html`<div class="row" data-row=${i.id}>
          <div class="sym">${i.symbol}</div>
          <div class="txt"><div class="nm">${i.name}</div>
            <div class="sub">${i.status === "aktiv" ? "" : t(i.status === "pausiert" ? "paused" : "archived", lang)}</div></div>
          ${i.status === "aktiv"
            ? html`<button data-pause @click=${() => this.run(() => this.api!.updateItem(i.id, { status: "pausiert" }))}>${t("pause", lang)}</button>`
            : html`<button data-reactivate @click=${() => this.run(() => this.api!.updateItem(i.id, { status: "aktiv" }))}>${t("reactivate", lang)}</button>`}
        </div>`,
      )}
    </div>`;
  }

  render() {
    const lang = this.lang;
    const snap = this._snap;
    const missing = snap ? snap.missing.map((id) => this._byId(id)).filter((i): i is Item => !!i) : [];
    const basket = snap ? snap.basket.map((id) => this._byId(id)).filter((i): i is Item => !!i) : [];
    return html`<div class="root">
      <div class="head">
        <h1>${t("shopping", lang)}</h1>
        <button class="menu-btn" data-menu @click=${() => (this._menu = !this._menu)}>⋮</button>
      </div>
      <div class="menu-slot">
        ${this._menu
          ? html`<div class="menu">
              <button data-menu-action="add_item" @click=${() => { this._menu = false; this._view = "add"; }}>${t("add_item", lang)}</button>
              <button data-menu-action="scan_item" @click=${() => { this._menu = false; this._view = "scan"; }}>${t("scan_item", lang)}</button>
              <button data-menu-action="all_items" @click=${() => { this._menu = false; this._view = "all"; }}>${t("all_items", lang)}</button>
            </div>`
          : ""}
      </div>
      <div class="notices">
        ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : ""}
        ${this._error ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>` : ""}
      </div>
      <div class="body">
        ${this._view === "add"
          ? html`<nachschub-artikel-form .api=${this.api} .lang=${lang}
              .groups=${groups(snap?.items ?? [])}
              @close=${() => (this._view = "list")}></nachschub-artikel-form>`
          : this._view === "scan"
            ? html`<nachschub-scan-flow .api=${this.api} .lang=${lang}
                .items=${snap?.items ?? []}
                @close=${() => (this._view = "list")}></nachschub-scan-flow>`
          : this._view === "all"
            ? this._allItems()
            : html`<div class="lists">
                <div class="section">${t("to_buy", lang)} (${missing.length})</div>
                <div class="missing-list">${missing.map((i) => this._row(i, "missing"))}</div>
                <div class="section">${t("in_basket", lang)} (${basket.length})</div>
                <div class="basket-list">${basket.map((i) => this._row(i, "basket"))}</div>
                <div class="finish-slot">
                  ${basket.length
                    ? html`<button data-finish class="finish" ?disabled=${!this._connected}
                        @click=${() => this.run(() => this.api!.finishShopping())}>${t("finish_shopping", lang)}</button>`
                    : ""}
                </div>
              </div>`}
      </div>
      <div class="amount-slot">
        ${this._amount
          ? html`<div class="amount">
              <div class="nm">${this._amount.item.symbol} ${this._amount.item.name}</div>
              <input inputmode="numeric" .value=${this._amount.value}
                @input=${(e: Event) => (this._amount = { ...this._amount!, value: (e.target as HTMLInputElement).value })} />
              <div class="buttons">
                <button data-cancel @click=${() => (this._amount = undefined)}>${t("cancel", lang)}</button>
                <button data-save class="primary" ?disabled=${!this._amountValid()} @click=${() => this._saveAmount()}>${t("save", lang)}</button>
              </div>
            </div>`
          : ""}
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    css`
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
      }
      h1 {
        margin: 0;
        font-size: 28px;
      }
      .menu-btn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1px solid #c9d1cc;
        background: #fff;
        font-size: 22px;
      }
      .menu {
        display: grid;
        gap: 6px;
        background: #fff;
        border: 1px solid var(--n-border);
        border-radius: 12px;
        padding: 8px;
        margin: 6px 0;
      }
      .menu button,
      .all-items button,
      .amount button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 15px;
      }
      .section {
        font-size: 13px;
        font-weight: 700;
        color: #3f4a45;
        margin: 12px 0 6px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        background: #fff;
        border: 1.5px solid var(--n-border);
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }
      .row.basket {
        opacity: 0.75;
      }
      .sym {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        background: #e8f3ec;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
      }
      .txt {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 15px;
        font-weight: 600;
      }
      .sub {
        font-size: 12px;
        color: #3f4a45;
      }
      .qty {
        font-size: 15px;
        font-weight: 700;
        width: 28px;
        text-align: center;
      }
      .check {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 2px solid var(--n-green);
        background: #fff;
        font-size: 22px;
        color: #fff;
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
      .finish {
        width: 100%;
        background: var(--n-dark);
        color: #fff;
        border: 0;
        border-radius: 14px;
        padding: 14px;
        font-size: 16px;
        font-weight: 700;
        margin-top: 8px;
      }
      .amount {
        position: sticky;
        bottom: 8px;
        background: #fff;
        border: 1px solid #c9d1cc;
        border-radius: 14px;
        padding: 12px;
        display: grid;
        gap: 8px;
      }
      .amount input {
        font-size: 20px;
        padding: 10px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
      }
      .amount .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .amount .primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
      }
      .amount [disabled] {
        opacity: 0.4;
      }
    `,
  ];
}
customElements.define("nachschub-einkaufen-card", NachschubEinkaufenCard);
