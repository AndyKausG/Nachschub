import { bestandConfigForm } from "./config-forms";
import { css, html, nothing } from "lit";
import { NachschubBase } from "./base-card";
import { t } from "./i18n";
import { daysUntil } from "./mhd";
import { baseStyles } from "./styles";
import type { Item } from "./types";
import { thumb, uiStyles } from "./ui";
import { LOGO, logoStyles } from "./logo";
import "./ui";

/** Read-only "what do we have" list for cooking: grouped, searchable, nothing can be changed. */
export class NachschubBestandCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _query: { state: true },
    _group: { state: true },
    _withEmpty: { state: true },
    _mhdFirst: { state: true },
  };
  declare protected _query: string;
  declare protected _group: string;
  declare protected _withEmpty?: boolean;
  declare protected _mhdFirst: boolean;

  static getStubConfig() {
    return {};
  }

  static getConfigForm() {
    return bestandConfigForm();
  }

  constructor() {
    super();
    this._query = "";
    this._group = "";
    this._mhdFirst = false;
  }

  private _items(): Item[] {
    const withEmpty = this._withEmpty ?? this._config.auch_leere ?? false;
    const q = this._query.trim().toLowerCase();
    return (this._snap?.items ?? [])
      .filter((i) => i.status === "aktiv")
      .filter((i) => withEmpty || i.bestand > 0)
      .filter((i) => !!q || !this._group || (i.gruppe ?? "") === this._group) // search: all groups
      .filter((i) => !q || i.name.toLowerCase().includes(q));
  }

  private _mhdText(i: Item): string {
    if (!i.mhd) return "";
    const lang = this.lang;
    const d = daysUntil(i.mhd);
    if (d < 0) return t("expired", lang);
    if (d === 0) return t("today", lang);
    if (d === 1) return t("tomorrow", lang);
    return t("mhd_in_days", lang, { n: d });
  }

  private _row(i: Item) {
    const d = i.mhd ? daysUntil(i.mhd) : null;
    const level = d === null ? "" : d <= 0 ? "red" : d <= (this._snap?.warn_tage ?? 3) ? "yellow" : "";
    return html`<div class="row" data-row=${i.id}>
      ${thumb(i, this.photoOf(i), 36)}
      <span class="nm">${i.name}</span>
      <span class="mhd ${level}">${this._mhdText(i)}</span>
      <span class="cnt">${i.bestand}</span></div>`;
  }

  render() {
    const lang = this.lang;
    const all = this._snap?.items.filter((i) => i.status === "aktiv") ?? [];
    const groupNames = [...new Set(all.map((i) => i.gruppe).filter((g): g is string => !!g))].sort((a, b) => a.localeCompare(b));
    const shown = this._items();
    const byGroup = new Map<string, Item[]>();
    for (const i of shown) {
      const g = i.gruppe ?? "";
      byGroup.set(g, [...(byGroup.get(g) ?? []), i]);
    }
    const sortFn = this._mhdFirst
      ? (a: Item, b: Item) => (a.mhd ?? "9999").localeCompare(b.mhd ?? "9999") || a.name.localeCompare(b.name)
      : (a: Item, b: Item) => a.name.localeCompare(b.name);
    const order = [...byGroup.keys()].sort((a, b) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)));
    const withEmpty = this._withEmpty ?? this._config.auch_leere ?? false;
    return html`<div class="root">
      <div class="head">${LOGO}<h1>${this._config.titel || t("stock_title", lang)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${t("search_items", lang)}
          @input=${(e: Event) => (this._query = (e.target as HTMLInputElement).value)} /></div>
      <div class="chips">
        ${["", ...groupNames].map((g) => html`<button class="chipx ${this._group === g ? "on" : ""}" data-group=${g}
          @click=${() => (this._group = g)}>${g === "" ? t("all_groups", lang) : g}</button>`)}
        <button class="chipx ${withEmpty ? "on" : ""}" data-with-empty
          @click=${() => (this._withEmpty = !withEmpty)}>${t("with_empty", lang)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => (this._mhdFirst = !this._mhdFirst)}>${t("mhd_first", lang)}</button>
      </div>
      ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : nothing}
      <div class="list">
        ${this._snap && shown.length === 0 ? html`<div class="empty" data-empty>${t("stock_empty", lang)}</div>` : nothing}
        ${order.map((g) => html`<div class="grp" data-grp=${g}>
          <div class="gh">${g === "" ? t("no_group", lang) : g}</div>
          ${(byGroup.get(g) ?? []).sort(sortFn).map((i) => this._row(i))}</div>`)}
      </div>
    </div>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    logoStyles,
    css`
      :host {
        container-type: inline-size;
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, var(--n-bg)));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, var(--n-border)));
        border-radius: var(--ha-card-border-radius, 12px);
        padding: 12px 16px;
        box-sizing: border-box;
      }
      .head {
        --logo: 34px;
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      h1 {
        margin: 0;
        font-size: 26px;
        flex: 1;
        white-space: nowrap;
      }
      @container (max-width: 520px) {
        .head {
          --logo: 30px;
          gap: 10px;
        }
        h1 {
          font-size: 22px;
        }
        input.field {
          width: auto;
          flex: 0 1 140px;
          min-width: 0;
        }
      }
      input.field {
        width: 200px;
        max-width: 45%;
        font-size: 16px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 10px 0;
      }
      .chipx {
        height: 44px;
        font-size: 14px;
      }
      .gh {
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--secondary-text-color, #3f4a45);
        padding: 10px 0 4px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        border-top: 1px solid var(--divider-color, var(--n-border));
      }
      .nm {
        flex: 1;
        min-width: 0;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .mhd {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
      }
      .mhd.yellow {
        color: var(--warning-color, var(--n-yellow));
        font-weight: 700;
      }
      .mhd.red {
        color: var(--n-red-text);
        font-weight: 700;
      }
      .cnt {
        min-width: 28px;
        text-align: right;
        font-size: 18px;
        font-weight: 800;
      }
      .empty {
        padding: 16px;
        color: var(--secondary-text-color, #3f4a45);
        font-weight: 600;
      }
    `,
  ];
}
customElements.define("nachschub-bestand-card", NachschubBestandCard);
