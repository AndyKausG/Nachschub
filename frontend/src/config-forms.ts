/** HA's built-in visual card editor (dashboard → edit card) for the smaller cards. */

type Pair = [string, string];
const de = () => (document.documentElement.lang || navigator.language || "de").toLowerCase().startsWith("de");
const pick = (m: Record<string, Pair>, k: string) => (m[k] ? m[k][de() ? 0 : 1] : undefined);

function form(schema: unknown[], labels: Record<string, Pair>, help: Record<string, Pair> = {}) {
  return {
    schema,
    computeLabel: (s: { name: string }) => pick(labels, s.name),
    computeHelper: (s: { name: string }) => pick(help, s.name),
  };
}

const COMMON: Record<string, Pair> = {
  titel: ["Überschrift", "Heading"],
  geraet: ["Gerätename (Protokoll)", "Device name (log)"],
  person: ["Person (eigener Korb)", "Person (own basket)"],
};

export function mhdConfigForm() {
  return form(
    [
      { name: "titel", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "tage", selector: { number: { min: 1, max: 365, mode: "box", unit_of_measurement: de() ? "Tage" : "days" } } },
          { name: "leer_anzeigen", selector: { boolean: {} } },
        ],
      },
      { name: "gruppen", selector: { select: { multiple: true, custom_value: true, options: [] } } },
    ],
    {
      ...COMMON,
      tage: ["Zeitraum", "Period"],
      leer_anzeigen: ["Auch zeigen, wenn nichts abläuft", "Show when nothing expires"],
      gruppen: ["Nur diese Gruppen", "Only these groups"],
    },
    {
      titel: ["Leer = „Haltbarkeit“, z. B. „Tiefkühl“ für eine eigene Truhen-Karte", "Empty = “Best before”, e.g. “Freezer” for a card of its own"],
      tage: ["Chargen, die innerhalb dieser Tage ablaufen (abgelaufene immer)", "Batches expiring within these days (expired always)"],
      gruppen: ["Gruppennamen wie im Vorrat, z. B. Tiefkühl. Leer = alle", "Group names as in the pantry, e.g. Frozen. Empty = all"],
    },
  );
}

export function bestandConfigForm() {
  return form(
    [
      { name: "titel", selector: { text: {} } },
      { name: "auch_leere", selector: { boolean: {} } },
    ],
    { ...COMMON, auch_leere: ["Auch leere Artikel zeigen", "Also show empty items"] },
    { titel: ["Leer = „Was ist da?“", "Empty = “What's there?”"] },
  );
}

export function einkaufenConfigForm() {
  return form(
    [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "geraet", selector: { text: {} } },
          { name: "person", selector: { text: {} } },
        ],
      },
      { name: "zonen", selector: { boolean: {} } },
      { name: "andere_melden", selector: { boolean: {} } },
      { name: "laden_zonen", selector: { object: {} } },
    ],
    {
      ...COMMON,
      zonen: ["Laden nach Standort vorwählen", "Preselect the shop by location"],
      andere_melden: ["Melden, wenn andere etwas in den Korb legen", "Note when others put something into their basket"],
      laden_zonen: ["Laden → Zone(n)", "Shop → zone(s)"],
    },
    {
      person: ["Nur nötig, wenn sich mehrere einen HA-Login teilen", "Only if several people share one HA login"],
      zonen: ["In der Zone eines Ladens wird er vorgewählt (📍)", "In a shop's zone it is preselected (📍)"],
      laden_zonen: ["Nur für abweichende Namen oder Filialen, z. B. Kaufland: [zone.kaufland_nord, zone.kaufland_city]", "Only for other names or branches, e.g. Kaufland: [zone.kaufland_nord, zone.kaufland_city]"],
    },
  );
}
