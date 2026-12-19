# Abnahme Stufe 1 und Mockup-Umfang

Stand: Entwicklung gegen `homeassistant 2026.2.3` (neueste auf PyPI in der Entwicklungsumgebung). Noch nicht auf einer echten HA-Instanz geprüft.

| # | Kriterium | Beleg |
|---|---|---|
| 1 | Tipp auf Vorrat-Kachel: Bestand −1; zweiter Tipp innerhalb 1,5 s zählt nicht | Vitest `vorrat-card.test.ts` (Sperrzeit, „gezählt“); Browser: `frontend/e2e/run.cjs` „1: Tipp = -1, Doppeltipp zählt einmal“ |
| 2 | Rückgängig (Leiste und Verlauf) stellt den Wert wieder her | pytest `test_undo.py`; Vitest (Leiste 5 s, Verlauf); Browser „2: Rückgängig (Leiste/Verlauf)“ |
| 3 | „Fehlt“ = aktive Artikel mit Bestand ≤ Schwelle; Haken legt in den Korb (Bestand zuhause unverändert), „Einkauf beenden“ bucht auf Soll bzw. +Menge | pytest `test_acceptance.py::test_3_*`, `test_data.py`; Browser „3: Haken setzt Bestand = Soll …“ |
| 4 | Lang-Tipp ändert Bestand und pausiert; pausiert in keiner Liste | Vitest `long-press-menu.test.ts`; pytest `test_4_*`; Browser „4: …“ (3 Prüfungen) |
| 5 | Jede Änderung mit Zeitstempel im Log | pytest `test_acceptance.py::test_5_*`, `test_actions.py` |
| 6 | Artikel ohne YAML anlegen/ändern | pytest `test_6_*`, `test_catalog_actions.py`; Vitest `einkaufen-card.test.ts` (Formular) |
| 7 | Neustart verliert nichts | pytest `test_7_*` (Unload/Setup mit gleichem Storage), `test_actions.py::test_persisted_without_shutdown` |
| 8 | Artikel per Scan anlegen (Andy-Vorgabe) | pytest `test_barcode.py`, `test_8_*`; Vitest `scan.test.ts`, `scan-flow.test.ts` |

## Layout (Browser, 1280×800)

- 12 Artikel: 6 Spalten, kein Scrollen.
- 60 Artikel: Kacheln schrumpfen bis 104 px, danach Scrollen.

## Offen (braucht echtes Gerät / echte Instanz)

- **Fully Browser:** Tastatureingabe in Suchfeldern funktioniert dort laut Test nicht (auch nicht bei Assist), Ursache liegt bei Fully, nicht in der Karte.

- **iPhone, Companion App:** Scan über `bar_code/scan` (Antwortweg `addCommandHandler`, Flag `hasBarCodeScanner` sind nach Doku/Erinnerung gebaut, nicht belegt). Test: „Artikel scannen“ im Kopfmenü der Einkaufen-Karte; Lang-Tipp auf „Vorrat“ in der Vorrat-Karte.
- **Open Food Facts** aus der Entwicklungsumgebung nicht erreichbar: nur mit gemockter Antwort getestet.
- **HA 2026.12**: Test, `hassfest` und HACS-Action laufen erst in CI/Testinstanz; Websocket-Schema (`voluptuous` vs. `probatio`) dort prüfen.
- **Optik** gegen die Mockups per Playwright-Screenshots (Handy 390 px, Tablet) verglichen, nicht auf echtem Gerät.
- **Fotos** (Kamera/Galerie → verkleinert, ≤300 k Zeichen): Aufnahme nur im Browser-Test mit Fake-Backend belegt.
- **Open-Food-Facts-Kategorie** (letzter Eintrag von `categories`) nur mit gemockter Antwort getestet.
- **Scanner-Schließen** (`bar_code/close` nach Treffer): per Test belegt, auf dem iPhone noch zu bestätigen.

## Mockup-Umfang (Stand jetzt)

| Funktion | Beleg |
|---|---|
| Läden je Artikel, Filter, Hinweis „nur bei X“ | pytest `test_extended.py`; Vitest `einkaufen-card.test.ts` |
| MHD/Haltbarkeit, Badges, MHD-Abfrage nach Kauf | pytest `test_extended.py`; Vitest `einkaufen-card.test.ts`, `vorrat-card.test.ts` |
| Packung/Kategorie, Formular im Mockup-Stil | Vitest `artikel-form.test.ts` |
| Fotos | pytest `test_extended.py`, `test_websocket.py`; Vitest `ui.test.ts` |
| Zählmodus, `check_stock` | pytest `test_extended.py`; Vitest `einkaufen-card.test.ts` |
| Gruppe/Symbol auswählen oder anlegen (`nachschub-picker`) | Vitest `ui.test.ts`, `artikel-form.test.ts`, `long-press-menu.test.ts` |
| Stück je Packung (`gebinde`), Einkauf in Packungen, Vorschlag aus OFF | pytest `test_extended.py`, `test_barcode.py`; Vitest `einkaufen-card.test.ts` |
| Verlauf hinter Knopf (Sheet) | Vitest `vorrat-card.test.ts`; E2E |
| Artikel zusammenführen, mehrere EANs (`merge_items`) | pytest `test_extended.py` (inkl. Undo); Vitest `long-press-menu.test.ts`, `vorrat-card.test.ts` |
| Laden-Chips mit Anzahl, Scan beim Einkauf (abhaken per Barcode) | Vitest `einkaufen-card.test.ts`, `scan-flow.test.ts`; Scan selbst nur gemockt |
| MHD-Karte, MHD-Filter, Sensor/Service/Warnschwelle für Benachrichtigung | pytest `test_extended.py`; Vitest `mhd-card.test.ts`, `vorrat-card.test.ts`; Push selbst nicht geprüft (Automation-Beispiel im README) |
| Sperre: Gesperrt/Erfassen/Bearbeiten, Auto-Sperre, Geister-Klick-Schutz im Menü | Vitest `vorrat-card.test.ts`, `long-press-menu.test.ts`; E2E „Sperre: …“ (4 Prüfungen); Geister-Klick-Ursache nicht auf Gerät bestätigt |
| Bestandsansicht (nur lesen) | Vitest `bestand-card.test.ts` |
| MHD-Schalter im Formular | Vitest `artikel-form.test.ts` |
| Gewichtsware (Code mit 2…): Artikelteil, ohne OFF | pytest `test_extended.py`, `test_websocket.py`; Vitest `scan-flow.test.ts` |
| Nachbestell-Button, Verlauf, Countdown | Vitest `vorrat-card.test.ts`; E2E `frontend/e2e/run.cjs` |

Nicht enthalten (nicht in den Mockups): tägliche MHD-Push, Siri-Einmalartikel, Laden-Reihenfolge, Vorschläge aus dem Log.
