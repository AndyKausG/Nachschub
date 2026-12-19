# Abnahme Stufe 1

Stand: Entwicklung gegen `homeassistant 2026.2.3` (neueste auf PyPI in der Entwicklungsumgebung). Noch nicht auf einer echten HA-Instanz geprüft.

| # | Kriterium | Beleg |
|---|---|---|
| 1 | Tipp auf Vorrat-Kachel: Bestand −1; zweiter Tipp innerhalb 1,5 s zählt nicht | Vitest `vorrat-card.test.ts` (Sperrzeit, „gezählt“); Browser: `frontend/e2e/run.cjs` „1: Tipp = -1, Doppeltipp zählt einmal“ |
| 2 | Rückgängig (Leiste und Verlauf) stellt den Wert wieder her | pytest `test_undo.py`; Vitest (Leiste 5 s, Verlauf); Browser „2: Rückgängig (Leiste/Verlauf)“ |
| 3 | „Fehlt“ = aktive Artikel mit Bestand ≤ Schwelle; Haken setzt Bestand = Soll | pytest `test_acceptance.py::test_3_*`, `test_data.py`; Browser „3: Haken setzt Bestand = Soll …“ |
| 4 | Lang-Tipp ändert Bestand und pausiert; pausiert in keiner Liste | Vitest `long-press-menu.test.ts`; pytest `test_4_*`; Browser „4: …“ (3 Prüfungen) |
| 5 | Jede Änderung mit Zeitstempel im Log | pytest `test_acceptance.py::test_5_*`, `test_actions.py` |
| 6 | Artikel ohne YAML anlegen/ändern | pytest `test_6_*`, `test_catalog_actions.py`; Vitest `einkaufen-card.test.ts` (Formular) |
| 7 | Neustart verliert nichts | pytest `test_7_*` (Unload/Setup mit gleichem Storage), `test_actions.py::test_persisted_without_shutdown` |
| 8 | Artikel per Scan anlegen (Andy-Vorgabe) | pytest `test_barcode.py`, `test_8_*`; Vitest `scan.test.ts`, `scan-flow.test.ts` |

## Layout (Browser, 1280×800)

- 12 Artikel: 6 Spalten, kein Scrollen.
- 60 Artikel: Kacheln schrumpfen bis 104 px, danach Scrollen.

## Offen (braucht echtes Gerät / echte Instanz)

- **iPhone, Companion App:** Scan über `bar_code/scan` (Antwortweg `addCommandHandler`, Flag `hasBarCodeScanner` sind nach Doku/Erinnerung gebaut, nicht belegt). Test: „Artikel scannen“ im Kopfmenü der Einkaufen-Karte; Lang-Tipp auf „Vorrat“ in der Vorrat-Karte.
- **Open Food Facts** aus der Entwicklungsumgebung nicht erreichbar: nur mit gemockter Antwort getestet.
- **HA 2026.12**: Test, `hassfest` und HACS-Action laufen erst in CI/Testinstanz; Websocket-Schema (`voluptuous` vs. `probatio`) dort prüfen.
- **Optik** gegen die Mockups nur grob verglichen (Emoji statt Fotos, Stufe 2).
