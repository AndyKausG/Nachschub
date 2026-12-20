import { css, html, nothing } from "lit";
import { NachschubBase } from "./base-card";
import { t } from "./i18n";
import { addDays, daysUntil, isoDate, parseIso, shortDate } from "./mhd";
import { baseStyles } from "./styles";
import type { Item } from "./types";
import { thumb, uiStyles } from "./ui";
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
      .sort((a, b) => a.mhd.localeCompare(b.mhd));
  }

  private _level(days: number): "red" | "yellow" | "ok" {
    const warn = this._snap?.warn_tage ?? 3;
    return days <= 0 ? "red" : days <= warn ? "yellow" : "ok";
  }

  private _when(days: number): string {
    const lang = this.lang;
    if (days < 0) return t("mhd_expired_days", lang, { n: -days });
    if (days === 0) return t("today", lang);
    if (days === 1) return t("tomorrow", lang);
    return t("mhd_in_days", lang, { n: days });
  }

  render() {
    const lang = this.lang;
    const rows = this._rows();
    return html`<div class="root">
      <h1>${t("mhd_title", lang)}</h1>
      ${!this._connected ? html`<div class="banner">${t("disconnected", lang)}</div>` : nothing}
      ${this._error ? html`<div class="error">${t("action_failed", lang)}: ${this._error}</div>` : nothing}
      <div class="list">
        ${rows.length === 0 && this._snap ? html`<div class="empty" data-empty>${t("mhd_empty", lang)}</div>` : nothing}
        ${rows.map((r) => {
          const i = r.item;
          const d = daysUntil(r.mhd);
          return html`<button class="row ${this._level(d)}" data-row=${i.id} data-batch=${r.mhd} @click=${() => this._open(i, r.mhd)}>
            ${thumb(i, this.photoOf(i), 44)}
            <span class="txt"><span class="nm">${i.name}</span>
              <span class="sub">${shortDate(parseIso(r.mhd), lang)} · ${i.chargen && i.chargen.length > 1 ? `${r.menge} ×` : `${i.bestand} / ${i.soll}`}</span></span>
            <span class="when">${this._when(d)}</span></button>`;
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
        padding: 12px 16px;
        box-sizing: border-box;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 28px;
      }
      .list {
        display: grid;
        gap: 8px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        background: var(--secondary-background-color, #fff);
        color: var(--primary-text-color, #1a1f1c);
        border: 1px solid var(--divider-color, var(--n-border));
        border-left: 6px solid var(--n-green);
        border-radius: 14px;
        padding: 10px 12px;
        font: inherit;
        cursor: pointer;
      }
      .row.yellow {
        border-left-color: var(--n-yellow);
      }
      .row.red {
        border-left-color: var(--n-red-text);
      }
      .txt {
        flex: 1;
        min-width: 0;
        display: grid;
      }
      .nm {
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .nm.big {
        font-size: 20px;
      }
      .sub {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
      }
      .when {
        font-weight: 700;
      }
      .row.red .when {
        color: var(--n-red-text);
      }
      .row.yellow .when {
        color: var(--warning-color, var(--n-yellow));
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
