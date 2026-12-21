import type { Hass } from "./types";

type States = NonNullable<Hass["states"]>;

/** Shop → zone(s), by entity id (zone.kaufland_nord) or zone name. */
export type ShopZones = Record<string, string | string[]>;

const fold = (s: string) => s.trim().toLocaleLowerCase();

/**
 * The person this card belongs to: the configured `person` (entity id, name or
 * HA user id), else the person entity linked to the logged-in user.
 */
export function myPerson(states: States | undefined, userId: string | undefined, configured?: string) {
  const persons = Object.values(states ?? {}).filter((s) => s.entity_id.startsWith("person."));
  if (configured) {
    const c = fold(configured);
    return persons.find(
      (p) =>
        fold(p.entity_id) === c ||
        fold(p.entity_id) === `person.${c}` ||
        fold(String(p.attributes.friendly_name ?? "")) === c ||
        p.attributes.user_id === configured,
    );
  }
  return userId ? persons.find((p) => p.attributes.user_id === userId) : undefined;
}

/** The zone the person is in ({ id, name }), not home and not away. */
export function currentZone(states: States | undefined, person: { state: string } | undefined) {
  const where = person?.state;
  if (!where || ["home", "not_home", "unknown", "unavailable"].includes(where)) return undefined;
  const zone = Object.values(states ?? {}).find(
    (s) => s.entity_id.startsWith("zone.") && fold(String(s.attributes.friendly_name ?? "")) === fold(where),
  );
  return { id: zone?.entity_id ?? "", name: where };
}

/**
 * Which shop a zone belongs to: the explicit mapping first, else by name –
 * zone "Kaufland" or "Kaufland Nord" → shop "Kaufland".
 */
export function shopForZone(zone: { id: string; name: string } | undefined, shops: string[], mapping?: ShopZones): string | undefined {
  if (!zone) return undefined;
  const id = fold(zone.id);
  const name = fold(zone.name);
  for (const [shop, zones] of Object.entries(mapping ?? {})) {
    const list = (Array.isArray(zones) ? zones : [zones]).map(fold);
    if (list.includes(id) || list.includes(name)) return shop;
  }
  // longest name first: "Edeka Center" beats "Edeka"
  return [...shops]
    .sort((a, b) => b.length - a.length)
    .find((s) => name === fold(s) || name.startsWith(`${fold(s)} `));
}
