# Nachschub: Mockup-Umfang (Stufe 2) – Kurzplan

Auftrag von Andy (2026-12-19, nach erstem Test von Stufe 1): „wie auf den Mockups inkl. der Features“. Gilt damit vor der Stufen-Einteilung des Entwurfs. Quelle: `design/mockups/*.dc.html`.

## Umfang

Vorrat-Karte: farbige Kacheln mit Foto/Symbol, ✓-Badge (vorhanden), „leer“-Badge, MHD-Badge (heute rot, morgen/≤2 Tage gelb, abgelaufen rot), „gezählt“-Badge; Kopf mit Gruppenfilter, „N fehlen“, Display sperren; unten Rückgängig-Leiste mit Countdown-Ring, Verlauf „Zuletzt“ mit Gerät, Hinweiszeile; Handy-Variante mit Button „N Artikel nachkaufen: Einkaufen öffnen“.
Lang-Tipp-Menü: Kopf mit Bild und Kurzstatus; Bestand setzen und Mehrere entnommen mit −/+; Sollmenge, Läden, Haltbarkeit (MHD), pausieren, archivieren (plus Schwellwert, Gruppe, Name/Symbol/Foto).
Einkaufen-Karte: Laden-Filter, „Fehlt“ / „Im Korb“ (durchgestrichen, „Bestand jetzt a / b“), Hinweis „N Artikel nur bei X – Alle zeigen“, Fußzeile mit „Einkauf beenden“, Menge-ändern-Sheet, MHD-Sheet, Zählmodus (Inventur).
Artikel anlegen: Scan, Name, Packungsgröße/Kategorie-Chips, Sollmenge und Schwellwert mit −/+, Läden (Mehrfachauswahl, neue anlegen), Foto aufnehmen.

## Schritte

1. Backend: Felder `laeden`, `verderblich`, `haltbarkeit_tage`, `mhd`, `packung`, `kategorie`, `foto_v`, `geprueft`; Action `check_stock`; Fotos (`nachschub.photos`, Websocket `set_photo`/`get_photos`); Snapshot `shops`; OFF-Kategorie. pytest.
2. Frontend-Bausteine: Stepper, Sheet, Badges, Foto-Cache; Kachel und Vorrat-Karte; Lang-Tipp-Menü.
3. Einkaufen-Karte inkl. Läden, Sheets, Zählmodus; Artikel-Formular.
4. Demo/E2E, Screenshots gegen Mockups, Doku, Build, Push.

Nicht enthalten (nicht in den Mockups): tägliche MHD-Push-Nachricht, Siri-Einmalartikel, Laden-Reihenfolge, Vorschläge aus dem Log.
