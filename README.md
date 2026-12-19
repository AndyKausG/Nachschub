# Nachschub

Home-Assistant-Integration für Dauerartikel, die sich beim Benutzen selbst pflegt und die geteilte Einkaufsliste ersetzt: **Tippen = 1 entnommen, Haken = gekauft.** Der Bestand ist absichtlich nur ungefähr; der nächste Einkauf korrigiert ihn.

Home-Assistant integration for staple items that maintains itself while you use it: **tap = took one, check = bought.** Stock is intentionally approximate; the next shopping trip corrects it.

Status: Stufe 1 (Alltagstest) / stage 1 (daily test). Lizenz / license: MIT. Mindestversion / minimum version: Home Assistant 2026.3.

## Installation (HACS, Custom Repository)

1. HACS → Integrationen → ⋮ → Benutzerdefinierte Repositories → `https://github.com/AndyKausG/Nachschub`, Kategorie „Integration“.
2. „Nachschub“ installieren, Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „Nachschub“.

Die Karten werden von der Integration selbst geladen; es ist keine Dashboard-Ressource nötig. / The cards are loaded by the integration; no dashboard resource is needed.

## Karten / Cards

Tablet (Küche, Vorrat), Dashboard-Ansicht „Panel“ oder „Masonry“:

```yaml
type: custom:nachschub-vorrat-card
geraet: Küchentablet   # optional: Bezeichnung im Verlauf, sonst der HA-Benutzer
spalten: 6             # optional
```

Handy (Einkaufen):

```yaml
type: custom:nachschub-einkaufen-card
geraet: Handy          # optional
```

- **Vorrat:** Tippen = 1 entnommen (Sperrzeit 1,5 s je Kachel). Lang-Tipp (0,6 s): Bestand setzen, mehrere entnommen, Sollmenge, Schwellwert, Gruppe, Name/Symbol, Pausieren, Archivieren. Rückgängig-Leiste (5 s) und Verlauf der letzten 5 Aktionen. Lang-Tipp auf die Überschrift „Vorrat“: Artikel per Barcode anlegen.
- **Einkaufen:** „Fehlt“ und „Im Korb“. Haken = gekauft (Bestand = Soll), Tipp auf einen Eintrag im Korb nimmt zurück, Lang-Tipp auf den Haken = abweichende Kaufmenge. „Einkauf beenden“ leert den Korb. Kopfmenü: Artikel anlegen, Artikel scannen, alle Artikel (auch pausierte und archivierte).

## Artikel scannen

Über die Home Assistant Companion App (nativer Scanner). Produktdaten kommen von [Open Food Facts](https://world.openfoodfacts.org) (kostenlos, vom HA-Server abgefragt); ohne Treffer oder Verbindung legst du den Artikel von Hand an, die EAN bleibt gespeichert. Ohne Companion App: Kamera nur, wenn der Browser `BarcodeDetector` kann und die Seite über HTTPS läuft; sonst manuelle EAN-Eingabe.

## Actions

`nachschub.consume`, `restock`, `set_stock`, `undo`, `get_stock`, `add_item`, `update_item`, `finish_shopping`. Nichts wird gelöscht, nur pausiert oder archiviert.

## Entitäten

Ein Sensor je Artikel (Zustand = Bestand; Attribute `soll`, `schwelle`, `fehlt`) und „Fehlende Artikel“ (Anzahl).

## Entwicklung

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements_test.txt
pytest

cd frontend && npm install && npm test && npm run build   # baut custom_components/nachschub/frontend/nachschub-cards.js
```

Das gebaute JS ist eingecheckt (HACS installiert ohne Build). Browser-Abnahme gegen eine Fake-Instanz: `python3 -I -m http.server 8765` im Repo-Root, dann `node frontend/e2e/run.cjs` (Playwright).

Entwurf: `docs/design/`, Plan: `docs/superpowers/plans/`, Belege: `docs/belege.md`, Abnahme: `docs/abnahme.md`.
