import type { Hass, Item, ItemFields, Snapshot } from "./types";

export interface BarcodeLookup {
  known_item_id: string | null;
  product: {
    name: string;
    marke: string | null;
    menge: string | null;
    gebinde?: number;
    kategorie: string | null;
    gruppe?: string | null;
    quelle?: string;
  } | null;
  lookup_failed: boolean;
  variable?: boolean;
}

const DOMAIN = "nachschub";

export class NotConnectedError extends Error {
  constructor() {
    super("not connected");
    this.name = "NotConnectedError";
  }
}

export class NachschubApi {
  constructor(
    public hass: Hass,
    private geraet?: string,
    /** whose basket; default: the logged-in HA user */
    private person?: string,
  ) {}

  get connected(): boolean {
    return this.hass.connected !== false;
  }

  private quelle(): Record<string, unknown> {
    return this.geraet ? { quelle: this.geraet } : {};
  }

  private whose(): Record<string, unknown> {
    return this.person ? { person: this.person } : {};
  }

  private async call(service: string, data: Record<string, unknown>) {
    if (!this.connected) throw new NotConnectedError();
    return this.hass.callService(DOMAIN, service, data);
  }

  private async callResponse<T>(service: string, data: Record<string, unknown>) {
    if (!this.connected) throw new NotConnectedError();
    const res = await this.hass.callWS<{ response: T }>({
      type: "call_service",
      domain: DOMAIN,
      service,
      service_data: data,
      return_response: true,
    });
    return res.response;
  }

  subscribe(cb: (s: Snapshot) => void): Promise<() => void> {
    return this.hass.connection.subscribeMessage<Snapshot>(cb, {
      type: "nachschub/subscribe",
      ...this.whose(),
    });
  }

  consume(id: string, menge?: number) {
    return this.call("consume", {
      item_id: id,
      ...(menge !== undefined ? { menge } : {}),
      ...this.quelle(),
    });
  }

  putInBasket(id: string, menge?: number, mhd?: string) {
    return this.call("put_in_basket", {
      item_id: id,
      ...(menge !== undefined ? { menge } : {}),
      ...(mhd ? { mhd } : {}),
      ...this.whose(),
    });
  }

  takeFromBasket(id: string) {
    return this.call("take_from_basket", { item_id: id, ...this.whose() });
  }

  /** A wish for the shopping list; returns its id. */
  async addWish(text: string, menge = 1): Promise<string> {
    const res = await this.callResponse<{ wish: { id: string } }>("add_wish", { text, menge, ...this.whose() });
    return res.wish.id;
  }

  /** On the list by hand; `person` "" = for everybody. Stock stays. */
  addToList(id: string, menge?: number, person?: string) {
    return this.call("add_to_list", {
      item_id: id,
      ...(menge !== undefined ? { menge } : {}),
      ...(person !== undefined ? { person } : this.whose()),
    });
  }

  /** Off the list: drops a manual entry, a low item is skipped this time. */
  removeFromList(id: string) {
    return this.call("remove_from_list", { item_id: id });
  }

  removeWish(id: string) {
    return this.call("remove_wish", { wish_id: id });
  }

  /** Stock to `menge` (absolute); `mhd` dates the added pieces (own batch). */
  restock(id: string, menge?: number, mhd?: string) {
    return this.call("restock", {
      item_id: id,
      ...(menge !== undefined ? { menge } : {}),
      ...(mhd ? { mhd } : {}),
      ...this.quelle(),
    });
  }

  setStock(id: string, menge: number) {
    return this.call("set_stock", { item_id: id, menge, ...this.quelle() });
  }

  undo(logId?: string) {
    return this.call("undo", {
      ...(logId ? { log_id: logId } : {}),
      ...(logId ? this.quelle() : {}),
    });
  }

  async addItem(fields: ItemFields & { name: string }): Promise<Item> {
    const res = await this.callResponse<{ item: Item }>("add_item", { ...fields });
    return res.item;
  }

  async addEan(id: string, ean: string): Promise<Item> {
    const res = await this.callResponse<{ item: Item }>("add_ean", { item_id: id, ean });
    return res.item;
  }

  async mergeItem(sourceId: string, targetId: string): Promise<Item> {
    const res = await this.callResponse<{ item: Item }>("merge_items", {
      source_id: sourceId,
      target_id: targetId,
      ...this.quelle(),
    });
    return res.item;
  }

  async updateItem(id: string, fields: ItemFields): Promise<Item> {
    const res = await this.callResponse<{ item: Item }>("update_item", {
      item_id: id,
      ...fields,
    });
    return res.item;
  }

  checkStock(id: string) {
    return this.call("check_stock", { item_id: id, ...this.quelle() });
  }

  async setPhoto(id: string, data: string): Promise<void> {
    if (!this.connected) throw new NotConnectedError();
    await this.hass.callWS({ type: "nachschub/set_photo", item_id: id, data });
  }

  getPhotos(ids: string[]): Promise<Record<string, string>> {
    return this.hass.callWS<Record<string, string>>({
      type: "nachschub/get_photos",
      ids,
    });
  }

  /** A standard group for every item (Open Food Facts / name); changes nothing. */
  async suggestGroups(): Promise<Array<{ id: string; name: string; gruppe: string | null; vorschlag: string | null; quelle: "ean" | "name" | null }>> {
    if (!this.connected) throw new NotConnectedError();
    const res = await this.hass.callWS<{ items: any[] }>({ type: "nachschub/suggest_groups" });
    return res.items;
  }

  lookupBarcode(ean: string): Promise<BarcodeLookup> {
    if (!this.connected) throw new NotConnectedError();
    return this.hass.callWS<BarcodeLookup>({ type: "nachschub/lookup_barcode", ean });
  }

  /** Books the own basket; returns the id of the purchase entry (for undo), null if empty. */
  async finishShopping(): Promise<string | null> {
    const res = await this.callResponse<{ log_id: string | null }>("finish_shopping", {
      ...this.quelle(),
      ...this.whose(),
    });
    return res?.log_id ?? null;
  }
}
