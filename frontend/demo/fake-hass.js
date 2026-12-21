// Minimal in-memory stand-in for Home Assistant + backend (demo and e2e only).
const NAMES = ["Salami","Käse","Mais","Dosentomaten","Milch","Butter","Nudeln","Reis","Zucker","Mehl","Eier","Joghurt"];
const GROUPS = ["Kühl","Kühl","Vorrat","Vorrat","Kühl","Kühl","Vorrat","Vorrat","Vorrat","Vorrat","Kühl","Kühl"];
const SYM = ["🥓","🧀","🌽","nachschub:dose","🥛","🧈","🍝","🍚","🧂","🌾","🥚","🥣"];

export function createFake(count = 12) {
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const inDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const base = { schwelle: 0, status: "aktiv", ean: null, laeden: [], verderblich: false, haltbarkeit_tage: null, mhd: null, packung: null, gebinde: 1, korb: null, kategorie: null, foto_v: 0, geprueft: null };
  const items = NAMES.slice(0, count).map((name, i) => ({
    ...base, id: "i" + i, name, symbol: SYM[i], gruppe: GROUPS[i], soll: 3, bestand: i === 1 ? 0 : 3,
    laeden: i % 3 === 0 ? ["Lidl", "Metzger"] : i % 3 === 1 ? ["Lidl"] : ["dm"],
    verderblich: i === 0 || i === 4, haltbarkeit_tage: i === 0 ? 5 : i === 4 ? 7 : null,
    mhd: i === 0 ? inDays(0) : i === 4 ? inDays(1) : null,
    gebinde: i === 2 ? 3 : 1,
  }));
  const photos = {};
  const log = [];
  let finished = null;
  const wishes = [];
  const subs = new Set();
  let n = 0;
  const sorted = () => [...items].sort((a, b) => (a.gruppe || "").localeCompare(b.gruppe || "") || a.name.localeCompare(b.name));
  const entryFor = (id) => log.find((e) => e.id === id);
  const basket = () => sorted().filter((i) => i.status === "aktiv" && i.korb);
  const snapshot = () => JSON.parse(JSON.stringify(rawSnapshot())); // like a websocket message: fresh objects
  const rawSnapshot = () => {
    const b = basket();
    const names = Object.fromEntries(items.map((i) => [i.id, i.name]));
    return {
      items: sorted(),
      missing: sorted().filter((i) => i.status === "aktiv" && (i.vormerkung || (i.nachkauf !== false && i.bestand <= i.schwelle && !i.ausgesetzt))).map((i) => i.id),
      basket: b.map((i) => i.id),
      basket_andere: sorted().filter((i) => i.status === "aktiv" && !i.korb && i.korb_andere?.length).map((i) => i.id),
      recent: [...log].reverse().slice(0, 5).map((e) => ({ ...e, item_name: names[e.item_id] })),
      shopping_finished_at: finished, warn_tage: 3,
      wishes: wishes.map((w) => ({ ...w })),
      shops: [...new Set(items.flatMap((i) => i.laeden))].sort(),
    };
  };
  const push = () => subs.forEach((cb) => cb(snapshot()));
  const write = (item, art, nachher, quelle = "demo") => {
    const e = { id: "L" + ++n, zeit: new Date(Date.now() + n).toISOString(), item_id: item.id, art, vorher: item.bestand, nachher, quelle, rueckgaengig: false };
    item.bestand = nachher; log.push(e); return e;
  };
  const services = {
    consume: (d) => { const i = items.find((x) => x.id === d.item_id); write(i, "consume", Math.max(0, i.bestand - (d.menge ?? 1))); },
    restock: (d) => {
      const i = items.find((x) => x.id === d.item_id);
      const g = i.gebinde || 1;
      write(i, "restock", d.menge ?? (g > 1 ? i.bestand + g : Math.max(i.bestand, i.soll)));
    },
    set_stock: (d) => { const i = items.find((x) => x.id === d.item_id); write(i, "set_stock", d.menge); },
    undo: (d) => {
      const t = d.log_id ? entryFor(d.log_id) : [...log].reverse().find((e) => e.art !== "undo" && !e.rueckgaengig);
      const i = items.find((x) => x.id === t.item_id);
      t.rueckgaengig = true; write(i, "undo", Math.max(0, i.bestand - (t.nachher - t.vorher)));
    },
    check_stock: (d) => { const i = items.find((x) => x.id === d.item_id); i.geprueft = new Date().toISOString(); },
    put_in_basket: (d) => {
      const i = items.find((x) => x.id === d.item_id);
      const g = i.gebinde || 1;
      i.korb = d.menge ?? (g > 1 ? g : Math.max(1, i.soll - i.bestand, i.vormerkung?.menge ?? 0));
    },
    take_from_basket: (d) => { items.find((x) => x.id === d.item_id).korb = null; },
    finish_shopping: () => {
      for (const i of items) { i.ausgesetzt = false; if (i.korb) { i.gekauft = new Date().toISOString(); i.vormerkung = null; } if (i.korb && i.einmal) { i.einmal = false; i.nachkauf = false; } if (i.korb && i.status === "aktiv") write(i, "restock", i.bestand + i.korb); i.korb = null; }
      finished = new Date().toISOString();
    },
    add_to_list: (d) => { const i = items.find((x) => x.id === d.item_id); i.vormerkung = { menge: d.menge ?? Math.max(1, i.soll - i.bestand), fuer: d.person ?? "", von: d.person ?? "" }; i.ausgesetzt = false; },
    remove_from_list: (d) => { const i = items.find((x) => x.id === d.item_id); if (i.vormerkung) i.vormerkung = null; else if (i.nachkauf !== false && i.bestand <= i.schwelle) i.ausgesetzt = true; },
    add_wish: (d) => { const w = { id: "w" + ++n, text: d.text, menge: d.menge ?? 1, person: "", von: d.person ?? "", erstellt: new Date().toISOString() }; wishes.push(w); return { wish: w }; },
    remove_wish: (d) => { const k = wishes.findIndex((w) => w.id === d.wish_id); if (k >= 0) wishes.splice(k, 1); },
    merge_items: (d) => {
      const s = items.find((x) => x.id === d.source_id);
      const t = items.find((x) => x.id === d.target_id);
      t.bestand += s.bestand;
      t.laeden = !s.laeden.length || !t.laeden.length ? [] : [...new Set([...t.laeden, ...s.laeden])];
      s.status = "archiviert"; s.bestand = 0;
      return { item: t };
    },
    update_item: (d) => { const i = items.find((x) => x.id === d.item_id); const { item_id, ...rest } = d; Object.assign(i, rest); return { item: i }; },
    add_item: (d) => { const i = { ...base, id: "n" + ++n, symbol: "📦", gruppe: null, soll: 1, bestand: d.soll ?? 1, ...d }; items.push(i); return { item: i }; },
  };
  const hass = {
    connected: true, language: "de",
    calls: [],
    async callService(domain, service, data = {}) { hass.calls.push([service, data]); services[service](data); push(); },
    async callWS(msg) {
      if (msg.type === "call_service") { hass.calls.push([msg.service, msg.service_data]); const r = services[msg.service](msg.service_data); push(); return { response: r }; }
      if (msg.type === "nachschub/set_photo") { const i = items.find((x) => x.id === msg.item_id); if (msg.data) photos[i.id] = msg.data; else delete photos[i.id]; i.foto_v += 1; push(); return null; }
      if (msg.type === "nachschub/get_photos") return Object.fromEntries(msg.ids.filter((id) => photos[id]).map((id) => [id, photos[id]]));
      if (msg.type === "nachschub/suggest_groups") {
        const guess = { Salami: "Fleisch & Wurst", Käse: "Milchprodukte", Milch: "Milchprodukte", Butter: "Butter", Mais: "Konservendosen", Dosentomaten: "Konservendosen", Nudeln: "Trockenware", Reis: "Trockenware", Zucker: "Trockenware", Mehl: "Trockenware", Joghurt: "Milchprodukte" };
        return { items: items.filter((i) => i.status !== "archiviert").map((i) => ({ id: i.id, name: i.name, gruppe: i.gruppe, vorschlag: guess[i.name] ?? null, quelle: guess[i.name] ? (i.ean ? "ean" : "name") : null })) };
      }
      throw new Error("unsupported " + msg.type);
    },
    connection: { async subscribeMessage(cb) { subs.add(cb); cb(snapshot()); return () => subs.delete(cb); } },
  };
  /** Someone else (another HA user) has the item in their basket. */
  const otherBasket = (id, name, menge) => { items.find((x) => x.id === id).korb_andere = [{ name, menge }]; push(); };
  return { hass, items, snapshot, otherBasket };
}
