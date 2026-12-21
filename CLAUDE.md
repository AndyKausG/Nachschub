# Nachschub – Hinweise für Arbeitssitzungen

Home-Assistant-Integration (HACS) für Vorrat, Einkaufsliste und MHD mit eigenen Lovelace-Karten.
Benutzer-Doku: `README.md` (kurz, Optionen) und `docs/anleitung.md` (ausführlich). Änderungen: `CHANGELOG.md`.

## Zusammenarbeit

- Antworten auf **Deutsch**, knapp, ohne Floskeln. Der Nutzer ist IT-Experte. Empfehlungen mit Kurzbegründung; bei echten Unklarheiten fragen.
- **Oft committen, am Ende nach `main` pushen** (stehende Freigabe des Nutzers). Zusätzlich auf den Sitzungs-Branch pushen, falls einer vorgegeben ist.
- Design-/Ideenwünsche („mach mal Vorschläge“) erst als Mockup zeigen (HTML in den Scratchpad, mit Playwright rendern) und nicht ungefragt einbauen.
- Keine Änderungen an der produktiven HA-Instanz, keine Secrets lesen. Kosten externer APIs vorher nennen.
- Screenshots vom Handy/Tablet des Nutzers sind die Wahrheit: Problem dort nachstellen (Demo, Breite 390 bzw. 1280), dann beheben.

## Aufbau

```
custom_components/nachschub/   Integration (Python)
  data.py        Store, Logik, Migrationen (CATALOG_VERSION)
  models.py      Item-Dataclass (from_dict mit Standardwerten)
  services.py    Actions (voluptuous); dazu services.yaml + translations/de.json, en.json
  websocket.py   Snapshot-Abo, Lookup u. a.
  barcode.py     Open Food/Beauty/Products Facts (User-Agent mit Version)
  cards.py       liefert frontend/nachschub-cards.js aus (?v=mtime)
  frontend/nachschub-cards.js   GEBAUTES Karten-JS – wird mit eingecheckt!
frontend/                      Quellcode der Karten (Lit 3 + TypeScript, Vite)
  src/*-card.ts  Karten: vorrat, einkaufen, mhd, bestand
  src/components Kachel, Menü, Scan-Flow, Formular, Gruppen ordnen
  src/i18n.ts    Texte DE + EN (immer beide Schlüssel anlegen)
  test/          vitest + happy-dom
  demo/          index.html + fake-hass.js (Browser-Demo ohne HA)
  e2e/run.cjs    Playwright-Ende-zu-Ende gegen die Demo
tests/                         pytest (pytest-homeassistant-custom-component)
docs/                          Anleitung, Bilder (docs/img), Ideen, Design
```

## Einrichten (neue Sitzung)

```bash
python3 -m venv .venv && .venv/bin/pip install -q -r requirements_test.txt
cd frontend && npm ci
```

`.venv/` und `node_modules/` sind in `.gitignore`. Chromium + Playwright sind in der Cloud-Umgebung vorinstalliert (`require("playwright")`, nicht neu installieren).

## Prüfen – vor jedem Commit

```bash
.venv/bin/ruff format -q tests custom_components && .venv/bin/ruff check custom_components tests && .venv/bin/python -m pytest -q
cd frontend && npx tsc --noEmit && npx vitest run && npm run build
```

`npm run build` schreibt `custom_components/nachschub/frontend/nachschub-cards.js`. **Nach jeder Frontend-Änderung bauen und die JS-Datei mit committen**, sonst bekommt HA den alten Stand.

E2E (bei UI-Änderungen):

```bash
python3 -I -m http.server 8765 >/dev/null 2>&1 &   # aus dem Repo-Root
node frontend/e2e/run.cjs                           # erwartet „18/18 bestanden“ (Zahl wächst)
pkill -f "http.server 8765"
```

CI (`.github/workflows/ci.yml`): ruff, pytest, hassfest, HACS-Validierung.

## Demo und Screenshots

`http://localhost:8765/frontend/demo/index.html?…` – Parameter:

| Parameter | Wirkung |
|---|---|
| `card=vorrat\|einkaufen\|mhd\|bestand` | nur diese Karte (ohne: Vorrat + Einkaufen) |
| `dark=1` | dunkles HA-Theme |
| `n=20` | Anzahl Demo-Artikel |
| `halten=1` | Küchentablet wie produktiv: Halten = 1 geöffnet, Tippen = Küchen-Menü (sonst `tippen: direkt`) |
| `fav=1`, `wunsch=1`, `andere=1` | Favoriten, ein Wunsch, Korb einer anderen Person |
| `zone=Lidl` | Handy-Benutzer steht in dieser Zone (Laden-Vorauswahl) |
| `kacheln=…`, `filter=…`, `gruppiert=1`, `wachsen=1` | Aussehen-Optionen der Vorrat-Karte |

Screenshots mit Playwright (Viewport 1280×800 Tablet, 390×800 Handy). Für Bilder, die der Nutzer sieht: `deviceScaleFactor: 2`. Doku-Bilder in `docs/img/` vorher verkleinern (max. 1600 px breit, PIL `quantize(256)`, `optimize=True`).

## Konventionen und Fallstricke

- **Neues Artikelfeld:** `models.py` (Default in `from_dict`), ggf. `data.py` (Merge/Undo), `services.py` `_ITEM_FIELDS`, `services.yaml`, `translations/de.json` + `en.json`, `sensor.py`-Attribut, `frontend/src/types.ts`, Test. Braucht es eine Umrechnung alter Daten: `CATALOG_VERSION` erhöhen und Migration in `_CatalogStore` mit Test – und im CHANGELOG unter **Daten** vermerken.
- **Neue Kartenoption:** `CardConfig` in `base-card.ts`, ggf. `vorratConfigForm()` (visueller Editor) in `vorrat-card.ts`, Demo-Parameter, Tabelle im README, Abschnitt in der Anleitung.
- Kacheln (`nachschub-tile`) rendern im **Light DOM** der Karte: in Tests über `el.shadowRoot.querySelector('[data-id="…"] …')`.
- **happy-dom-Eigenheit:** Ein verschachteltes Template, dessen oberste Ebene nur aus Child-Parts besteht (`html\`${a}${b}\``), wird falsch zugeordnet. In ein `<div class="fset">` (`display: contents`) packen.
- happy-dom hat kein Layout (`clientWidth` = 0): Zustand im Test direkt setzen (z. B. `el._width = 400`).
- Eingabefelder nicht beim Tippen neu aufbauen (iOS schließt sonst die Tastatur): stabiles Template, `.value=${…}`.
- Fake-Backend `demo/fake-hass.js`: `set_stock` nutzt das Feld `menge`.
- **Shell:** Kein Markdown mit Backticks in ungequoteten Heredocs (`<<EOF`) – das führt Befehle aus. Immer `<<'EOF'` oder eine Datei schreiben.
- GitHub nur über `gh api` (REST); GraphQL/`gh pr` gehen in der Cloud-Umgebung nicht.

## Versionen und Changelog

Versionsnummer nach SemVer, vor 1.0: neue Funktionen = MINOR, nur Fehlerbehebungen = PATCH.

**Bei jeder nennenswerten Änderung:** Eintrag in `CHANGELOG.md` unter `## [Unveröffentlicht]` (Neu / Geändert / Behoben / Daten / Entfernt), aus Nutzersicht formuliert.

**Noch keine Releases/Tags:** Der Nutzer gibt erst den initialen Umfang frei. Bis dahin Änderungen nur unter `[Unveröffentlicht]` sammeln, keine Versionsnummer anheben, keine Tags oder GitHub-Releases anlegen.

**Release** (erst nach ausdrücklicher Freigabe durch den Nutzer):

1. Version an allen Stellen gleich setzen – `tests/test_version.py` prüft das:
   - `custom_components/nachschub/manifest.json`
   - `frontend/package.json` und `frontend/package-lock.json` (zwei Stellen)
   - `custom_components/nachschub/barcode.py` (User-Agent)
   - `README.md` (Badge)
2. In `CHANGELOG.md` `[Unveröffentlicht]` in `## [x.y.z] – JJJJ-MM-TT` umbenennen, neuen leeren `[Unveröffentlicht]`-Block darüber, Vergleichslinks unten ergänzen.
3. Prüfen, bauen, committen („Version x.y.z“), nach `main` pushen.
4. Tag und GitHub-Release (HACS zeigt dann die Version statt eines Commit-Hashes) – nur nach Rückfrage, da nach außen sichtbar:
   `gh api repos/AndyKausG/Nachschub/git/refs -f ref=refs/tags/vX.Y.Z -f sha=<commit>` und
   `gh api repos/AndyKausG/Nachschub/releases -f tag_name=vX.Y.Z -f name=vX.Y.Z -f body=<Abschnitt aus dem CHANGELOG>`.

Nach einem Update: in der Companion App *Einstellungen → Companion App → Fehlerbehebung → Frontend-Cache zurücksetzen*.

## Commits

- Commit-Text auf Deutsch, erste Zeile = was sich für den Nutzer ändert (Bereich voran, z. B. „Vorrat: …“).
- Keine Modellbezeichnungen in Commits, Code oder Doku.
