import { LitElement } from "lit";
import { NachschubApi, NotConnectedError } from "./api";
import { PhotoCache } from "./photos";
import type { Hass, Item, Snapshot } from "./types";

export interface CardConfig {
  geraet?: string;
  /** whose shopping basket (for a login shared by several people) */
  person?: string;
  spalten?: number;
  tage?: number;
  /** MHD card: only these groups (e.g. ["Tiefkühl"]) */
  gruppen?: string[];
  /** MHD and stock card: own heading (e.g. "Tiefkühl") */
  titel?: string;
  leer_anzeigen?: boolean;
  auch_leere?: boolean;
  /** stock card starts with the favourites filter and returns to it when it locks */
  favoriten?: boolean;
  /** tile look: klassisch | fuellstand | vollbild | ring | liste */
  kacheln?: string;
  /** filters: chips (one row) | seitenleiste (left column) | umschalter (Alle|★|MHD + Gruppe ▾) */
  filter?: string;
  /** "Alle" shows one section per group */
  gruppiert?: boolean;
  /** filtered views with few items get bigger tiles (up to a third of the height) */
  kacheln_wachsen?: boolean;
  /** shopping card: shop → zone(s) where it preselects that shop */
  laden_zonen?: Record<string, string | string[]>;
  /** shopping card: false = never pick the shop from the zone */
  zonen?: boolean;
  /** shopping card: false = no short note when someone else puts something into their basket */
  andere_melden?: boolean;
  /** "halten" (default): hold = 1 opened, tap = kitchen menu; "direkt": tap = 1 opened */
  tippen?: string;
  /** before 0.6: false meant tap = 1 opened; read as tippen: direkt */
  sperre?: boolean;
}

/** Shared subscription, connection state and error handling for both cards. */
export abstract class NachschubBase extends LitElement {
  static properties = {
    _snap: { state: true },
    _error: { state: true },
    _connected: { state: true },
  };

  protected _config: CardConfig = {};
  protected api?: NachschubApi;
  protected photos = new PhotoCache();
  declare protected _snap?: Snapshot;
  declare protected _error: string;
  declare protected _connected: boolean;
  private _unsub?: () => void;
  private _subscribing = false;
  private _wasConnected = false;
  private _errTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    this._error = "";
    this._connected = true;
    // HA registers global hotkeys on window; keys typed into our inputs (shadow DOM,
    // retargeted to the card) must not reach them.
    for (const type of ["keydown", "keyup", "keypress"]) {
      this.addEventListener(type, (e) => {
        const target = e.composedPath()[0] as HTMLElement | undefined;
        if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) e.stopPropagation();
      });
    }
  }

  setConfig(config: CardConfig) {
    this._config = config ?? {};
    this.requestUpdate(); // the config is no reactive property (visual editor changes it live)
    if (this.api) {
      this.api = new NachschubApi(this.api.hass, this._config.geraet, this._config.person);
      if (this._unsub) void this._subscribe(); // another person sees another basket
    }
  }

  getCardSize() {
    return 6;
  }

  set hass(h: Hass) {
    if (!this.api) this.api = new NachschubApi(h, this._config.geraet, this._config.person);
    else this.api.hass = h;
    const connected = this.api.connected;
    this._connected = connected;
    if (connected && (!this._unsub || !this._wasConnected)) void this._subscribe();
    this._wasConnected = connected;
    this.onHass(h);
  }

  /** every hass update (states changed): e.g. the shopping card follows the zone */
  protected onHass(_h: Hass): void {}

  protected photoOf(item: Item): string | undefined {
    return this.photos.get(item);
  }

  get lang(): string {
    return this.api?.hass.language ?? "en";
  }

  private async _subscribe() {
    if (this._subscribing || !this.api) return;
    this._subscribing = true;
    try {
      this._unsub?.();
      this._unsub = undefined;
      this._unsub = await this.api.subscribe((s) => {
        this._snap = s;
        void this.photos.sync(s.items, this.api!, () => this.requestUpdate());
        this.onSnapshot(s);
      });
    } catch (e) {
      this.showError(e);
    } finally {
      this._subscribing = false;
    }
  }

  protected onSnapshot(_s: Snapshot): void {}

  disconnectedCallback() {
    super.disconnectedCallback();
    this._unsub?.();
    this._unsub = undefined;
    this._wasConnected = false;
  }

  protected showError(e: unknown) {
    if (e instanceof NotConnectedError) return;
    const msg = e instanceof Error ? e.message : String(e);
    this._error = msg;
    clearTimeout(this._errTimer);
    this._errTimer = setTimeout(() => (this._error = ""), 4000);
  }

  /** Run an action; failures show a message, the view follows the server. */
  protected async run(fn: () => Promise<unknown>): Promise<boolean> {
    try {
      await fn();
      return true;
    } catch (e) {
      this.showError(e);
      return false;
    }
  }
}
