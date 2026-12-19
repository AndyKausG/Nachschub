# Nachschub Stufe 1 – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** HA-Integration `nachschub` (Katalog, Actions, Websocket, Sensoren) mit zwei mitgelieferten Lovelace-Karten (Vorrat, Einkaufen) für den Alltagstest.

**Architecture:** Python-Backend hält Katalog + Log in zwei `Store`-Dateien und ist die einzige Wahrheit; Einkaufsliste und „Im Korb“ werden abgeleitet. Die Karten (TypeScript + Lit) abonnieren `nachschub/subscribe` und rufen Actions per `hass.callService`. Sperrzeit und Lang-Tipp leben nur im Frontend.

**Tech Stack:** Python 3.13 (von HA 2026.12 vorgegeben), `pytest-homeassistant-custom-component`, TypeScript, Lit, Vite, Vitest.

**Spec:** `docs/design/2026-12-19-nachschub-design.md`. Mockups: `design/mockups/` (`*.dc.html`, per `python3 -I -m http.server` ansehen). Logo: `design/logo/`.

## Global Constraints

- Domain `nachschub`, ein Konfigurationseintrag per Config Flow (`single_instance_allowed`).
- Mindestversion Home Assistant **2026.3** (`hacs.json`: `"homeassistant": "2026.3.0"`); Entwicklung/CI gegen 2026.12.
- Lizenz MIT. Keine Secrets, keine Familiennamen/internen Adressen/Übergaben im Repo.
- Katalog-Felder: `id`, `name`, `symbol` (Emoji oder `mdi:`), `gruppe` (Text, optional), `soll` ≥ 1, `bestand` ≥ 0, `schwelle` (Standard 0), `status` ∈ `aktiv|pausiert|archiviert`, `ean` (Text, optional, nur Ausfüllhilfe/Wiedererkennung; **Abweichung vom Entwurf, Andy-Vorgabe 2026-12-19: Artikel anlegen per Scanner gehört in Stufe 1**).
- Barcode: Scan in der HA Companion App über den External Bus (`bar_code/scan`), Rückfall Kamera im Browser (zxing) und manuelle EAN-Eingabe. Produktdaten von Open Food Facts (kostenlos, kein Key), Abruf nur vom Backend, generischer User-Agent ohne Kontaktdaten. Ohne Treffer oder ohne Internet: Formular manuell, EAN bleibt erhalten.
- Log-Felder: `id`, Zeit, Artikel, Art, Bestand vorher/nachher, Quelle, `rueckgaengig`. Log wird nie gekürzt.
- Nachkaufen = `status == aktiv` und `bestand <= schwelle`. Einkaufsliste nie gespeichert.
- Actions (englisch): `consume`, `restock`, `set_stock`, `undo`, `get_stock`, `add_item`, `update_item`, `finish_shopping`.
- Nichts wird gelöscht, nur pausiert/archiviert. Bestand nie < 0.
- Sortierung in Kacheln/Listen: Gruppe, dann Name.
- Sperrzeit 1,5 s je Kachel (nur Frontend), Lang-Tipp 600 ms, Rückgängig-Leiste 5 s, Verlauf = letzte 5 Aktionen.
- Keine Verbindung: keine Tipps annehmen, keine Warteschlange.
- UI-Sprachen DE und EN; Action-Fehlermeldungen übersetzt.
- Änderungen an einer produktiven HA-Instanz nur nach Rückfrage.

## Review Focus

1. Zwei fast gleichzeitige `consume` auf denselben Artikel (Tablet + Handy): beide zählen, kein Lost Update (Task 2).
2. `undo` einer bereits zurückgenommenen oder unbekannten Aktion, und `undo` bei leerem Log: übersetzter Fehler, kein Zustand geändert (Task 3).
3. `undo` einer älteren Aktion, nachdem der Artikel pausiert/archiviert/`soll` geändert wurde: Differenz wird zurückgerechnet, nie < 0, Status bleibt (Task 3).
4. Archivierter/pausierter Artikel steht im „Im Korb“ oder Verlauf: erscheint nicht in „Fehlt“ und nicht in „Im Korb“ (Task 4).
5. Websocket-Verbindung bricht ab und kommt wieder: Karte abonniert neu und zeigt Serverstand; währenddessen keine Tipps (Task 9).
6. Zwei Artikel mit gleichem Namen / leerer Name / `soll` 0: Validierungsfehler statt stillem Anlegen (Task 4).
7. HA-Neustart direkt nach einer Aktion: nichts verloren (`async_save` statt nur verzögertem Speichern) (Task 2).

---

### Task 0: Gerüst und Belege (Spike)

**Files:**
- Create: `LICENSE` (MIT), `README.md`, `hacs.json`, `pyproject.toml`, `requirements_test.txt`, `.gitignore`, `.github/workflows/ci.yml`, `custom_components/nachschub/{__init__.py,manifest.json,const.py}`, `custom_components/nachschub/brand/icon.png` (aus `design/logo/nachschub-icon.svg` gerendert, 256 und 512 px), `tests/conftest.py`, `tests/test_spike.py`
- Produces: lauffähige leere Integration; `const.py` mit `DOMAIN = "nachschub"`, `STORAGE_CATALOG = "nachschub.catalog"`, `STORAGE_LOG = "nachschub.log"`; geklärte Belege (siehe Step 4).

- [ ] **Step 1:** Venv anlegen, `pytest-homeassistant-custom-component` installieren (zieht HA 2026.12), `pytest` startet mit leerer Test-Datei.
- [ ] **Step 2:** `manifest.json` (`domain`, `name`, `version 0.1.0`, `config_flow: true`, `dependencies: ["http", "frontend", "websocket_api"]`, `integration_type: service`, `iot_class: calculated`), `hacs.json` (`name`, `homeassistant: 2026.3.0`).
- [ ] **Step 3:** Test `test_integration_loads`: Config Entry anlegen, `async_setup_entry` liefert `True`, Entry steht auf `LOADED`. Rot, dann `__init__.py` mit leerem Setup/Unload.
- [ ] **Step 4: Belege gegen die installierte HA-Quelle** (nicht gegen Erinnerung) und Ergebnis in `docs/belege.md` festhalten:
  - `homeassistant.helpers.storage.Store`: Signatur, `async_load`, `async_save`, `async_delay_save`, Speichern bei Shutdown.
  - Karten-JS automatisch laden: `hass.http.async_register_static_paths` (belegt) plus `homeassistant.components.frontend.add_extra_js_url` (nicht belegt: Existenz, Signatur, Verhalten bei Reload prüfen). Fällt das aus, Alternative festhalten (Lovelace-Resource per Websocket anlegen) und Plan Task 11 anpassen.
  - Websocket-Schema-Bibliothek: Doku-Beispiele nutzen `probatio`, Altbestand `voluptuous`; die in HA 2026.12 importierte verwenden.
  - `brand/`-Ordner im Custom Component wird erkannt (Logo im UI).
  - Barcode-Scan: Antwortnachricht der Companion App auf `bar_code/scan` (Typ und Payload; belegt sind nur `bar_code/scan` und `bar_code/notify`), Erkennung „externe App vorhanden“ (`hass.auth.external`), iOS-Verhalten von `getUserMedia` in der Companion App und Kamera-Rückfall (zxing) im Browser; Open-Food-Facts-API (Endpunkt, Felder, Rate-Limit, Nutzungsbedingungen, User-Agent-Pflicht). **Reales iPhone nötig für den iOS-Teil: Test durch Andy.**
- [ ] **Step 5:** `ci.yml`: pytest, ruff, `hassfest` und HACS-Action. Commit `"scaffold integration"`.

---

### Task 1: Modelle und Persistenz

**Files:**
- Create: `custom_components/nachschub/models.py`, `custom_components/nachschub/data.py`
- Test: `tests/test_data.py`

**Interfaces:**
- Produces (`models.py`): `Status = Literal["aktiv","pausiert","archiviert"]`; `@dataclass Item(id: str, name: str, symbol: str, gruppe: str | None, soll: int, bestand: int, schwelle: int, status: Status, ean: str | None = None)`; `@dataclass LogEntry(id: str, zeit: str, item_id: str, art: str, vorher: int, nachher: int, quelle: str, rueckgaengig: bool)`; jeweils `to_dict()` / `from_dict()`.
- Produces (`data.py`): `class NachschubData` mit `__init__(hass)`, `async_load() -> None`, `items: list[Item]` (sortiert Gruppe, Name; `None`-Gruppe zuerst), `get(item_id) -> Item | None`, `missing() -> list[Item]`, `recent(n: int = 5) -> list[LogEntry]` (neueste zuerst), `basket() -> list[Item]`, `shopping_finished_at: str | None`. Setter folgen in Tasks 2–4.

- [ ] **Step 1:** Tests: `Item` Roundtrip; `missing()` enthält genau aktive Artikel mit `bestand <= schwelle` (Fälle: Bestand = Schwelle, Bestand = Schwelle+1, pausiert mit Bestand 0, archiviert); Sortierung Gruppe→Name; Laden aus bereits gespeicherter Datei (Neustart-Simulation: zweite `NachschubData`-Instanz liest dieselben Stores).
- [ ] **Step 2:** Rot. **Step 3:** Zwei `Store(version=1)` (`catalog`, `log`); Katalog-Datei enthält `items` und `shopping_finished_at`. **Step 4:** Grün. **Step 5:** Commit.

---

### Task 2: Actions `consume`, `restock`, `set_stock` mit Log

**Files:**
- Modify: `data.py`, `__init__.py`, `const.py`
- Create: `custom_components/nachschub/services.py`, `services.yaml`
- Test: `tests/test_actions.py`

**Interfaces:**
- Consumes: Task 1.
- Produces (`data.py`): `async def async_apply(item_id: str, art: Literal["consume","restock","set_stock"], menge: int | None, quelle: str) -> LogEntry`. Wirkung: `consume` → `bestand = max(0, bestand - (menge or 1))`; `restock` → `bestand = menge if menge is not None else soll`; `set_stock` → `bestand = menge`. Wirft `ServiceValidationError` (Schlüssel `item_not_found`, `item_not_active`, `invalid_amount`) für unbekannt, nicht aktiv, `menge < 1` bei consume/`< 0` sonst. Ein `asyncio.Lock` serialisiert alle Schreibzugriffe; nach jeder Änderung `async_save` beider Stores und Dispatcher-Signal `SIGNAL_UPDATED`.
- Produces (`services.py`): `async_setup_services(hass)`. Felder je Action: `item_id` (Pflicht), `menge` (optional), `quelle` (optional; Standard: Name des auslösenden HA-Benutzers aus `call.context.user_id`, sonst `"system"`).

- [ ] **Step 1:** Tests (pytest, Actions über `hass.services.async_call(..., blocking=True)`): `consume` Bestand 3→2; `consume menge=5` bei Bestand 3 → 0; `restock` ohne Menge → `soll`; `restock menge=10` lässt `soll` unverändert; `set_stock`; jeder Aufruf erzeugt Log-Eintrag mit ISO-Zeitstempel, vorher/nachher, Quelle; unbekannt/pausiert → `ServiceValidationError`; **Review 1:** `asyncio.gather` zweier `consume` bei Bestand 5 → 3; **Review 7:** nach Aktion zweite `NachschubData`-Instanz lädt neuen Bestand ohne vorheriges `async_stop`.
- [ ] **Step 2:** Rot. **Step 3:** Implementieren; `services.yaml` mit Selektoren (Artikel als Text). **Step 4:** Grün. **Step 5:** Commit.

---

### Task 3: `undo`

**Files:**
- Modify: `data.py`, `services.py`, `services.yaml`
- Test: `tests/test_undo.py`

**Interfaces:**
- Consumes: Task 2.
- Produces (`data.py`): `async def async_undo(log_id: str | None, quelle: str) -> LogEntry`. Rechnet `delta = nachher - vorher` zurück: `bestand = max(0, bestand - delta)`; markiert den Eintrag `rueckgaengig = True`; schreibt zusätzlich einen Log-Eintrag `art="undo"`. Ohne `log_id`: letzter noch nicht zurückgenommener Eintrag (Undo-Einträge selbst zählen nicht). Fehler: `log_not_found`, `already_undone`, `nothing_to_undo`.

- [ ] **Step 1:** Tests: Undo der letzten Aktion stellt Vorwert her; ältere Aktion bei späterer Aktion: `consume`(5→4), `consume`(4→3), Undo der ersten → 4; zweites Undo derselben Aktion → `already_undone`, Bestand unverändert; leeres Log → `nothing_to_undo`; unbekannte ID; Undo eines `restock` nach `set_stock` auf 0 bleibt ≥ 0; Undo bei inzwischen pausiertem Artikel funktioniert und lässt Status.
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 4: Katalogpflege, `finish_shopping`, `get_stock`

**Files:**
- Modify: `data.py`, `services.py`, `services.yaml`
- Test: `tests/test_catalog_actions.py`

**Interfaces:**
- Produces (`data.py`): `async_add_item(name, symbol, gruppe=None, soll=1, bestand=None, schwelle=0, ean=None) -> Item` (Standard `bestand = soll`); `async_update_item(item_id, **felder) -> Item` (erlaubt `name, symbol, gruppe, soll, schwelle, status, ean`; `bestand` nur über `set_stock`); `async_finish_shopping() -> None` (setzt `shopping_finished_at = jetzt`); `basket() -> list[Item]` = Artikel mit mindestens einem `restock`-Log-Eintrag seit `shopping_finished_at`, nicht zurückgenommen, Status `aktiv`, Bestand > Schwelle.
- Produces: Action `get_stock` mit `SupportsResponse.ONLY`, Antwort `{"items": [...], "missing": [item_id, ...]}`.
- Fehler: `invalid_name` (leer), `duplicate_name` (case-insensitive unter nicht archivierten), `invalid_soll` (< 1), `invalid_schwelle` (< 0), `invalid_ean` (nicht 8/12/13/14 Ziffern), `duplicate_ean` (unter nicht archivierten).

- [ ] **Step 1:** Tests: Artikel anlegen/ändern (inkl. Status auf `pausiert` → verschwindet aus `missing()`, **Review 4:** und aus `basket()`); Validierungsfehler **(Review 6)**; `basket()` nach `restock`, nach Undo des `restock` (weg), nach `finish_shopping` (leer, Zeitpunkt gesetzt); `get_stock` Antwortform; kein Löschen-API vorhanden.
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 5: Websocket `nachschub/subscribe`

**Files:**
- Create: `custom_components/nachschub/websocket.py`
- Modify: `__init__.py`
- Test: `tests/test_websocket.py`

**Interfaces:**
- Produces: Befehl `nachschub/subscribe` (Event-Subscription). Erste Nachricht und jede Änderung (über `SIGNAL_UPDATED`): `{"items": [Item.to_dict()...], "missing": [item_id...], "basket": [item_id...], "recent": [LogEntry.to_dict() + "item_name"...(5)], "shopping_finished_at": str | None}`. Abmeldung entfernt den Dispatcher-Listener.

- [ ] **Step 1:** Tests mit `hass_ws_client`: Subscribe liefert Anfangsstand; nach `consume` kommt Update mit neuem Bestand und `recent[0]`; zwei Clients erhalten beide das Update; nach Unsubscribe kein Update mehr; Nicht-Admin-Benutzer darf lesen (Befehl ist nicht `require_admin`).
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 6: Sensoren

**Files:**
- Create: `custom_components/nachschub/sensor.py`
- Modify: `__init__.py` (Plattform laden)
- Test: `tests/test_sensor.py`

**Interfaces:**
- Produces: je aktivem Artikel `sensor` (Zustand = Bestand; Attribute `soll`, `schwelle`, `fehlt: bool`; `unique_id = item.id`); `sensor` „Fehlende Artikel“ (Zustand = Anzahl). Neue/aktivierte Artikel erzeugen Entitäten zur Laufzeit, pausierte/archivierte werden aus dem Entity-Registry-Eintrag nicht gelöscht, sondern `unavailable`.

- [ ] **Step 1:** Tests: Sensor nach `add_item`; Zustand folgt `consume`; „Fehlende Artikel“ zählt; Pausieren macht Artikel-Sensor `unavailable`, Zählung sinkt.
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 7: Config Flow, Übersetzungen, Icons

**Files:**
- Create: `config_flow.py`, `translations/de.json`, `translations/en.json`, `strings.json`, `icons.json`
- Test: `tests/test_config_flow.py`

**Interfaces:**
- Produces: Flow ohne Eingabefelder (Bestätigung), `single_instance_allowed`. Übersetzungen für: Config-Flow, Action-Namen/-Felder, Entitätsnamen, alle `ServiceValidationError`-Schlüssel aus Tasks 2–4 (`item_not_found`, `item_not_active`, `invalid_amount`, `log_not_found`, `already_undone`, `nothing_to_undo`, `invalid_name`, `duplicate_name`, `invalid_soll`, `invalid_schwelle`, `invalid_ean`, `duplicate_ean`, `lookup_failed`).

- [ ] **Step 1:** Tests: Flow erzeugt Eintrag; zweiter Versuch bricht mit `single_instance_allowed` ab; Test, dass jeder Fehlerschlüssel in `de.json` **und** `en.json` existiert (Schlüsselliste aus dem Code gescannt).
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 8: Frontend-Gerüst und Kernlogik

**Files:**
- Create: `frontend/package.json`, `frontend/vite.config.ts` (Library-Build → `custom_components/nachschub/frontend/nachschub-cards.js`), `frontend/tsconfig.json`, `frontend/src/{types.ts,api.ts,lockout.ts,longpress.ts,i18n.ts,format.ts}`, `frontend/test/*.test.ts`
- Produces:
  - `types.ts`: `Item`, `LogEntry`, `Snapshot` (Form wie Websocket-Nachricht Task 5).
  - `api.ts`: `class NachschubApi { constructor(hass, geraet?: string); subscribe(cb: (s: Snapshot) => void): Promise<() => void>; consume(id, menge?); restock(id, menge?); setStock(id, menge); undo(logId?); addItem(...); updateItem(id, fields); finishShopping(); connected: boolean }`. Übergibt `quelle = geraet ?? ""` (leer → Backend nimmt HA-Benutzer).
  - `lockout.ts`: `class Lockout { constructor(ms = 1500, now = () => performance.now()); tryAcquire(key: string): boolean }`.
  - `longpress.ts`: `attachLongPress(el, onTap, onLong, {ms = 600, moveTolerancePx = 10})` – Tipp = Loslassen vor `ms` ohne Bewegung > Toleranz; Lang-Tipp feuert beim Erreichen von `ms` genau einmal und unterdrückt den Tipp; Wischen (Bewegung/`pointercancel`) feuert nichts.
  - `i18n.ts`: `t(key, lang)` mit DE/EN.

- [ ] **Step 1:** Vitest: `Lockout` – zweiter Zugriff auf gleichen Schlüssel nach 1,4 s false, nach 1,5 s true, anderer Schlüssel unabhängig; `longpress` – Tipp 100 ms → `onTap`; 650 ms → nur `onLong`; Bewegung 30 px → nichts; `pointercancel` → nichts; `api` – `consume` ruft `hass.callService("nachschub","consume",{item_id,...})`; bei `connected=false` wirft `api` `NotConnectedError`, ohne Aufruf **(Review 5)**.
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 9: Karte Vorrat

**Files:**
- Create: `frontend/src/vorrat-card.ts`, `frontend/src/components/{tile.ts,undo-bar.ts,history.ts}`
- Test: `frontend/test/vorrat-card.test.ts`
- Referenz: `design/mockups/Tablet.dc.html`, `Main.dc.html`

**Interfaces:**
- Consumes: Task 8.
- Produces: `custom:nachschub-vorrat-card`, Konfig `{ geraet?: string, spalten?: number }`; `getStubConfig`, `getCardSize`. Kachel: Symbol, Name, `bestand / soll`, Balken (grün vorhanden, rot leer = `bestand <= schwelle`). Kopf: „N fehlen“ und Gruppenfilter. Raster: 6 Spalten Querformat; bei > 12 Artikeln Kacheln bis Mindestgröße kleiner, dann Scrollen. Tipp → `consume`, Puls-Animation, Sperrzeit mit Anzeige „gezählt“. Lang-Tipp öffnet das Menü (Task 10). Rückgängig-Leiste 5 s nach jeder Aktion (`undo` der betreffenden `log_id`). Verlauf „Zuletzt“ aus `snapshot.recent` mit Rückgängig je Zeile (nicht bei `rueckgaengig`). Ohne Verbindung: Banner, Tipps gesperrt; bei Wiederverbindung neu abonnieren. Fehler einer Action: Meldung in der Karte, Anzeige folgt dem Snapshot.

- [ ] **Step 1:** Vitest (Lit-Komponente im jsdom/happy-dom mit Fake-`hass`): Tipp → ein `consume`-Aufruf; zweiter Tipp < 1,5 s → keiner, Kachel zeigt „gezählt“; Pausierte/archivierte Artikel nicht sichtbar; Sortierung Gruppe→Name; Gruppenfilter; Rückgängig-Leiste erscheint und verschwindet nach 5 s; Verlauf zeigt max. 5; Verbindungsverlust sperrt Tipps und Reconnect abonniert neu; Action-Fehler zeigt Meldung.
- [ ] **Step 2–5:** Rot, implementieren, grün; Screenshot per Playwright (Tablet 1280×800 mit 12 Artikeln: kein Scrollen) gegen Mockup prüfen. Commit.

---

### Task 10: Lang-Tipp-Menü

**Files:**
- Create: `frontend/src/components/long-press-menu.ts`
- Test: `frontend/test/long-press-menu.test.ts`
- Referenz: `design/mockups/Lang-Tipp-Menue.dc.html`, `Menge-aendern.dc.html`

**Interfaces:**
- Produces: Dialog mit Aktionen: Bestand setzen (`set_stock`), Mehrere entnommen (`consume` mit `menge`), Sollmenge, Schwellwert, Gruppe (freier Text mit Vorschlägen aus vorhandenen Gruppen), Name/Symbol, Pausieren, Archivieren (`update_item`). Pausieren/Archivieren ohne Rückfrage, aber mit Rückgängig-Leiste (Status-Wiederherstellung per `update_item`, nicht per Log-`undo`).

- [ ] **Step 1:** Tests: je Menüpunkt der erwartete Service-Aufruf mit korrekten Feldern; Pausieren → Artikel verschwindet aus dem Snapshot-Rendering; Wiederherstellen-Leiste setzt `status` zurück; ungültige Eingaben (Soll 0, Bestand < 0) sperren „Speichern“.
- [ ] **Step 2–5:** Rot, implementieren, grün, Commit.

---

### Task 11: Karte Einkaufen und Auslieferung

**Files:**
- Create: `frontend/src/einkaufen-card.ts`, `custom_components/nachschub/frontend/__init__.py` (Registrierung), `frontend/src/components/{artikel-form.ts,alle-artikel.ts}`
- Modify: `custom_components/nachschub/__init__.py`
- Test: `frontend/test/einkaufen-card.test.ts`, `tests/test_frontend_registration.py`
- Referenz: `design/mockups/Einkaufen.dc.html`, `Artikel-anlegen.dc.html` (nur Name, Symbol, Gruppe, Soll; Barcode/Läden/MHD entfallen)

**Interfaces:**
- Produces: `custom:nachschub-einkaufen-card`, Konfig `{ geraet?: string }`. Liste „Fehlt“ (aus `snapshot.missing`) und „Im Korb“ (aus `snapshot.basket`). Haken → `restock`; Tipp auf „Im Korb“-Eintrag → `undo` des zugehörigen Kauf-Logeintrags (jüngster nicht zurückgenommener `restock` des Artikels). „Einkauf beenden“ → `finish_shopping`. Lang-Tipp auf „Fehlt“: abweichende Kaufmenge (`restock` mit `menge`). Kopfmenü: Artikel anlegen, „Alle Artikel“ (inkl. pausierte/archivierte, mit Reaktivieren).
- Produces (Backend): Static Path `/nachschub/nachschub-cards.js` (Datei aus `custom_components/nachschub/frontend/`), Auto-Laden per Mechanismus aus Task 0 Step 4, Cache-Busting über Manifest-Version.

- [ ] **Step 1:** Vitest: Haken → `restock` ohne `menge`; Lang-Tipp mit Menge 10 → `restock` mit `menge=10`; Tipp im Korb → `undo` mit der richtigen `log_id`; „Einkauf beenden“ leert „Im Korb“ nach Snapshot; „Alle Artikel“ zeigt pausierte und archivierte. pytest: nach Setup ist der Pfad registriert (HTTP-GET liefert JS, 200) und die JS-URL ist als Extra-Modul eingetragen; nach Entry-Unload kein Fehler beim erneuten Setup.
- [ ] **Step 2–5:** Rot, implementieren, `npm run build` schreibt JS ins Integrationsverzeichnis (gebautes JS wird eingecheckt, damit HACS ohne Build installieren kann). Commit.

---

### Task 12: Artikel per Barcode-Scan anlegen

**Files:**
- Create: `custom_components/nachschub/barcode.py`, `frontend/src/scan.ts`, `frontend/src/components/scan-flow.ts`
- Modify: `websocket.py` (Befehl), `frontend/src/einkaufen-card.ts` und `vorrat-card.ts` (Einstieg), `translations/*.json`
- Test: `tests/test_barcode.py`, `frontend/test/scan.test.ts`, `frontend/test/scan-flow.test.ts`
- Referenz: `design/mockups/Artikel-anlegen.dc.html` (nur Name, Symbol, Gruppe, Soll, EAN; Läden/MHD/Packungsgröße entfallen)

**Interfaces:**
- Consumes: Tasks 4, 8, 11; Belege aus Task 0 Step 4.
- Produces (`barcode.py`): `async def async_lookup(hass, ean: str) -> ProductInfo | None` mit `ProductInfo(name: str, marke: str | None, menge: str | None)`; HTTP über `async_get_clientsession`, Timeout 5 s, generischer User-Agent, Ergebnis je EAN im Speicher gecacht; Netzwerkfehler/Timeout → `lookup_failed` (wird im Frontend zu „manuell weiter“), kein Treffer → `None`. Kein Bild-Download (Foto ist Stufe 2).
- Produces (Websocket): `nachschub/lookup_barcode {ean}` → `{known_item_id: str | None, product: {name, marke, menge} | None, lookup_failed: bool}`; bekannte EAN (nicht archiviert) liefert `known_item_id` ohne externen Abruf.
- Produces (`scan.ts`): `scanBarcode(hass, {title, description}): Promise<string | null>` – nutzt die Companion-App (External Bus, `bar_code/scan`), sonst Kamera im Browser (zxing, nur über HTTPS/localhost verfügbar), sonst `null`; `null` führt in die manuelle EAN-Eingabe. Abbruch durch Nutzer → `null`.
- Produces (`scan-flow.ts`): Ablauf „Artikel anlegen“: Scan (oder manuelle EAN) → `lookup_barcode` → (a) bekannter Artikel: Hinweis „gibt es schon“ mit Optionen „Reaktivieren“ (falls pausiert) / „Öffnen“ (Lang-Tipp-Menü), kein Duplikat; (b) Treffer: Formular vorbefüllt (Name aus Open Food Facts, Marke angehängt falls nicht im Namen enthalten, Soll 1, Symbol Standard 📦); (c) kein Treffer/Fehler: leeres Formular mit EAN, Hinweistext. Speichern → `add_item` mit `ean`. Einstieg: Kopfmenü der Einkaufen-Karte („Artikel scannen“) und Lang-Tipp auf den Kopf der Vorrat-Karte.

- [ ] **Step 1:** pytest (HTTP gemockt, `aioclient_mock`): Treffer → Name/Marke/Menge; kein Treffer (`status: 0`) → `None`; Timeout/5xx → `lookup_failed`, Artikelanlage danach trotzdem möglich; Cache (zweiter Aufruf ohne HTTP); bekannte EAN → `known_item_id`, kein HTTP; ungültige EAN (Prüfziffer/Länge) → `invalid_ean` ohne HTTP; User-Agent enthält keine Kontaktdaten. Vitest: `scanBarcode` nutzt External Bus wenn vorhanden und gibt die EAN der Antwortnachricht zurück; Abbruch → `null`; ohne App und ohne Kamera → `null`; Flow a/b/c wie beschrieben; Speichern ruft `add_item` mit `ean`.
- [ ] **Step 2–4:** Rot, implementieren, grün.
- [ ] **Step 5:** Manueller Test auf echtem iPhone (Companion App) und Tablet durch Andy, Ergebnis in `docs/abnahme.md`. Commit.

---

### Task 13: Abnahme, Doku, HACS

**Files:**
- Create: `tests/test_acceptance.py`, `docs/abnahme.md`, `docs/belege.md` (Task 0)
- Modify: `README.md` (DE + EN: Installation über HACS, Karten-Konfiguration, Actions, Siri-Hinweis auf Stufe 2), `hacs.json`

- [ ] **Step 1:** Je ein Test pro Abnahmekriterium der Spec (1–7) und Kriterium 8 (Andy): Artikel per Scan anlegen, bekannte EAN erzeugt kein Duplikat, Open-Food-Facts-Ausfall blockiert die Anlage nicht; Kriterium 1 (Sperrzeit) und 4 (Lang-Tipp pausiert) gegen die Karten im Browser (Playwright, Fake-HA oder echte Testinstanz), die übrigen im pytest. Kriterium 8 zusätzlich real auf dem iPhone (Task 12 Step 5). Kriterium 7: Neustart-Simulation (Entry unload/setup mit gleichem Storage).
- [ ] **Step 2:** `docs/abnahme.md` mit Beleg je Kriterium (Test-Name oder Screenshot). Alle Tests, `ruff`, `hassfest`, HACS-Validierung grün.
- [ ] **Step 3:** Commit; Branch pushen; Alltagstest-Anleitung (Dashboard-YAML für Tablet „Vorrat“ und Handy „Einkaufen“) in die README. **Kein PR ohne Auftrag.**

---

## Self-Review

- **Spec-Abdeckung:** Katalog/Log/Nachkaufen (1), Actions (2–4), Undo-Semantik (3), Sensoren (6), Websocket (5), Config Flow/Brand/Übersetzung (0, 7), Vorrat-Karte (9), Lang-Tipp (10), Einkaufen-Karte + Auslieferung (11), Fehlerfälle (2, 9), Abnahme 1–7 (12). Gruppen: Tasks 1, 9, 10. Rückgängig-Leiste/Verlauf: Task 9. `geraet:`-Override: Tasks 8, 9, 11.
- **Neu (Barcode):** Zeilen in Global Constraints, Task 0 (Beleg), 1, 4, 7, 12, 13. Scannen löst nur das Anlegen aus; Scan-Verbrauch/-Einkauf bekannter Artikel ist nicht Teil davon.
- **Bewusst offen:** Auto-Laden des Karten-JS (Task 0 Step 4); Websocket-Schema-Bibliothek (Task 0 Step 4); „Im Korb“-Tipp-Undo hängt am Log-Eintrag, nicht am Artikel (Task 11 Interfaces).
- **Nicht in Stufe 1:** Einmalartikel, Siri, Foto, Zählmodus, FR, Läden, MHD, Packungsgröße, Laden-Reihenfolge (Mockups dazu werden ignoriert). Barcode-Anlage ist laut Andy in Stufe 1 (Task 12).
