import { mhdConfigForm } from "./config-forms";
import { css, html, nothing } from "lit";
import { NachschubBase } from "./base-card";
import { t } from "./i18n";
import { addDays, daysUntil, isoDate, parseIso, shortDate } from "./mhd";
import { baseStyles } from "./styles";
import type { Item } from "./types";
import { thumb, uiStyles } from "./ui";
import { LOGO, logoStyles } from "./logo";
import "./ui";

/** All items with a best-before date, soonest first. Tap a row to change or remove the date. */
export class NachschubMhdCard extends NachschubBase {
  static properties = {
    ...NachschubBase.properties,
    _edit: { state: true },
    _date: { state: true },
  };
  declare protected _edit?: { item: Item; mhd: string };
  declare protected _date: string;

  constructor() {
    super();
    this._date = "";
  }

  static getStubConfig() {
    return { tage: 7 };
  }

  static getConfigForm() {
    return mhdConfigForm();
  }

  private _open(item: Item, mhd: string) {
    this._edit = { item, mhd };
    this._date = mhd;
  }

  /** Change or clear the date of one batch (old data without batches: the item's date). */
  private async _save(mhd: string | null) {
    const e = this._edit;
    if (!e) return;
    this._edit = undefined;
    const { item } = e;
    if (item.chargen?.length) {
      const chargen = item.chargen.map((b) => (b.mhd === e.mhd ? { ...b, mhd } : b));
      await this.run(() => this.api!.updateItem(item.id, { chargen }));
    } else {
      await this.run(() => this.api!.updateItem(item.id, { mhd }));
    }
  }

  updated() {
    const hide = !!this._snap && this._rows().length === 0 && !this._config.leer_anzeigen;
    this.toggleAttribute("hidden", hide);
  }

  getCardSize() {
    return this.hasAttribute("hidden") ? 0 : 3;
  }

  /** One row per dated batch (items without batches: one row for their date). */
  private _rows(): Array<{ item: Item; mhd: string; menge: number }> {
    const limit = this._config.tage ?? 7;
    const groups = (this._config.gruppen ?? []).map((g) => g.toLocaleLowerCase());
    return (this._snap?.items ?? [])
      .filter((i) => i.status === "aktiv")
      .flatMap((i) =>
        i.chargen?.length
          ? i.chargen.filter((b) => b.mhd).map((b) => ({ item: i, mhd: b.mhd!, menge: b.menge }))
          : i.mhd
            ? [{ item: i, mhd: i.mhd, menge: i.bestand }]
            : [],
      )
      .filter((r) => limit === undefined || daysUntil(r.mhd) <= limit)
      .filter((r) => !groups.length || groups.includes((r.item.gruppe ?? "").toLocaleLowerCase()))
      .sort((a, b) => a.mhd.localeCompare(b.mhd));
  }

  private _level(days: number): "red" | "yellow" | "ok" {
    const warn = this._snap?.warn_tage ?? 3;
    return days <= 0 ? "red" : days <= warn ? "yellow" : "ok";
  }

  private _when(days: number): string {
    const lang = this.lang;
    if (days < 0) return t("mhd_expired", lang);
    if (days === 0) return t("today", lang);
    if (days === 1) return t("tomorrow", lang);
    return t("mhd_in_days", lang, { n: days });
  }

  /** Expired rows: how long ago, next to the date (the pill only says "expired"). */
  private _ago(days: number): string {
    if (days >= 0) return "";
    const lang = this.lang;
    return ` · ${days === -1 ? t("yesterday", lang) : t("mhd_days_ago", lang, { n: -days })}`;
  }

  render() {
    const lang = this.lang;
    const rows = this._rows();
    const levels = rows.map((r) => this._level(daysUntil(r.mhd)));
    const due = levels.filter((l) => l === "red").length;
    const soon = levels.filter((l) => l === "yellow").length;
    return html`<div class="root">
      <div class="head">
        ${LOGO}<h1>${this._config.titel || t("mhd_title", lang)}</h1>
        <span class="counts">
          ${due ? html`<span class="pill red" data-count-due>${t("mhd_count_due", lang, { n: due })}</span>` : nothing}
          ${soon ? html`<span class="pill yellow" data-count-soon>${t("mhd_count_soon", lang, { n: soon })}</span>` : nothing}
        </span>
      </div>
      ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : nothing}
      ${this._error ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>` : nothing}
      <div class="list">
        ${rows.length === 0 && this._snap ? html`<div class="empty" data-empty>${t("mhd_empty", lang)}</div>` : nothing}
        ${rows.map((r, n) => {
          const i = r.item;
          const d = daysUntil(r.mhd);
          const unit = i.einheit || t("pieces_short", lang);
          return html`<button class="row ${levels[n]}" data-row=${i.id} data-batch=${r.mhd} @click=${() => this._open(i, r.mhd)}>
            ${thumb(i, this.photoOf(i), 40)}
            <span class="txt"><span class="nm">${i.name}</span>
              <span class="sub">${shortDate(parseIso(r.mhd), lang)}${this._ago(d)} · ${r.menge} ${unit}</span></span>
            <span class="pill when ${levels[n]}">${this._when(d)}</span></button>`;
        })}
      </div>
      ${this._edit ? this._sheet() : nothing}
    </div>`;
  }

  private _sheet() {
    const lang = this.lang;
    const it = this._edit!.item;
    return html`<nachschub-sheet @close=${() => (this._edit = undefined)}>
      <div class="edit">
        <div class="sheet-head">${thumb(it, this.photoOf(it), 52)}<div class="nm big">${it.name}</div></div>
        <label>${t("mhd_new_date", lang)}
          <input class="field" type="date" data-date .value=${this._date}
            @input=${(e: Event) => (this._date = (e.target as HTMLInputElement).value)} /></label>
        <div class="row-actions">
          <button class="btn" data-remove @click=${() => this._save(null)}>${t("mhd_remove", lang)}</button>
          <button class="btn primary" data-save ?disabled=${!this._date}
            @click=${() => this._save(this._date)}>${t("save", lang)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }

  static styles = [
    baseStyles,
    uiStyles,
    logoStyles,
    css`
      :host([hidden]) {
        display: none;
      }
      :host {
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, var(--n-bg)));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, var(--n-border)));
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        backdrop-filter: var(--ha-card-backdrop-filter, none);
        padding: 14px 12px 8px;
        box-sizing: border-box;
      }
      .head {
        --logo: 28px;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 6px 6px;
      }
      h1 {
        margin: 0;
        flex: 1;
        min-width: 0;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.01em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .counts {
        display: flex;
        gap: 6px;
        flex: none;
      }
      .pill {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.3;
        white-space: nowrap;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
      }
      .pill.red {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .pill.yellow {
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      .list {
        display: grid;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        background: none;
        color: inherit;
        border: 0;
        border-radius: 10px;
        padding: 8px 6px;
        font: inherit;
        cursor: pointer;
        position: relative;
      }
      /* hairline between rows, inset so it does not touch the card edge */
      .row + .row::before {
        content: "";
        position: absolute;
        top: 0;
        left: 58px;
        right: 6px;
        border-top: 1px solid var(--divider-color, var(--n-border));
      }
      .row:hover,
      .row:focus-visible {
        background: color-mix(in srgb, var(--primary-text-color, #1a1f1c) 6%, transparent);
        outline: none;
      }
      .row:hover::before,
      .row:hover + .row::before {
        border-color: transparent;
      }
      .txt {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 1px;
      }
      .nm {
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .nm.big {
        font-size: 20px;
        font-weight: 700;
      }
      .sub {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .when {
        flex: none;
        max-width: 48%;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .empty {
        padding: 16px;
        color: var(--secondary-text-color, #3f4a45);
        font-weight: 600;
      }
      .edit {
        display: grid;
        gap: 12px;
        padding: 16px;
      }
      .sheet-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      label {
        display: grid;
        gap: 4px;
        font-weight: 600;
      }
    `,
  ];
}
customElements.define("nachschub-mhd-card", NachschubMhdCard);
