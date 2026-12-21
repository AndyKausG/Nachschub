export type Status = "aktiv" | "pausiert" | "archiviert";

export interface Item {
  id: string;
  name: string;
  symbol: string;
  gruppe: string | null;
  soll: number;
  bestand: number;
  schwelle: number;
  status: Status;
  ean: string | null;
  weitere_eans: string[];
  laeden: string[];
  verderblich: boolean;
  haltbarkeit_tage: number | null;
  mhd: string | null;
  packung: string | null;
  gebinde: number;
  /** pieces in the own basket (own + shared) */
  korb: number | null;
  /** what others have of it in their baskets */
  korb_andere?: Array<{ name: string; menge: number }>;
  kategorie: string | null;
  foto_v: number;
  geprueft: string | null;
  gekauft?: string | null;
  /** stock split by best-before date; `mhd` is the earliest */
  chargen?: Array<{ mhd: string | null; menge: number }>;
  korb_mhd?: string | null;
  /** false: stock only (best-before, batches), never missing, never on the list */
  nachkauf?: boolean;
  favorit?: boolean;
  einmal?: boolean;
  /** put on the list by hand (stock unchanged); `von` = display name */
  vormerkung?: { menge: number; fuer: string; von?: string } | null;
  /** low, but "not this time" until the next purchase */
  ausgesetzt?: boolean;
  /** how it is counted ("Bund", "Netz" ...); null = pieces */
  einheit?: string | null;
  /** ids of items merged into this one (their labels still lead here) */
  alte_ids?: string[];
}

export interface LogEntry {
  id: string;
  zeit: string;
  item_id: string;
  art: string;
  vorher: number;
  nachher: number;
  quelle: string;
  rueckgaengig: boolean;
  item_name: string;
}

/** Something to buy that is not an item yet ("3 × Schokolade"). */
export interface Wish {
  id: string;
  text: string;
  menge: number;
  person: string;
  /** display name of the person ("" = nobody in particular) */
  von: string;
  erstellt: string;
}

export interface Snapshot {
  items: Item[];
  missing: string[];
  basket: string[];
  /** active items only in other people's baskets */
  basket_andere?: string[];
  wishes?: Wish[];
  recent: LogEntry[];
  shopping_finished_at: string | null;
  shops: string[];
  warn_tage?: number;
}

export interface Hass {
  connected?: boolean;
  language?: string;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  /** logged-in user */
  user?: { id: string; name?: string };
  /** entity states; persons (person.*) feed "Für wen?" */
  states?: Record<string, { entity_id: string; state: string; attributes: Record<string, any> }>;
  connection: {
    subscribeMessage<T>(
      cb: (msg: T) => void,
      msg: Record<string, unknown>,
    ): Promise<() => void>;
  };
}

export interface ItemFields {
  name?: string;
  symbol?: string;
  gruppe?: string | null;
  soll?: number;
  bestand?: number;
  schwelle?: number;
  ean?: string | null;
  status?: Status;
  laeden?: string[];
  verderblich?: boolean;
  haltbarkeit_tage?: number | null;
  mhd?: string | null;
  packung?: string | null;
  gebinde?: number;
  kategorie?: string | null;
  korb_mhd?: string | null;
  chargen?: Array<{ mhd: string | null; menge: number }>;
  nachkauf?: boolean;
  favorit?: boolean;
  einmal?: boolean;
  einheit?: string | null;
}
