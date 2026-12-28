# Änderungen

Alle nennenswerten Änderungen an Nachschub. Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionen nach [SemVer](https://semver.org/lang/de/) (vor 1.0: neue Funktionen = MINOR, Fehlerbehebungen = PATCH).

Kategorien: **Neu**, **Geändert**, **Behoben**, **Daten** (Speicherformat/Migration), **Entfernt**.
Wer aktualisiert, liest vor allem **Daten** und **Geändert**.

## [Unveröffentlicht]

### Neu
- Actions mit Artikelbezug (`consume`, `restock`, `set_stock`, `check_stock`, `put_in_basket`, `take_from_basket`, `add_to_list`, `remove_from_list`) nehmen statt `item_id` auch `entity_id` – den Sensor des Artikels, im Automations-Editor als Auswahlliste.
- Blueprint **„Verbrauch, wenn ein Gerät fertig ist“**: z. B. Spülmaschine (Home Connect: `run` → `finished`) zieht pro Spülgang 1 Tab ab; mehrere Artikel und Menge pro Durchlauf wählbar.

- Einkaufen: **Live-Meldung**, wenn jemand anderes gerade etwas in seinen Korb legt („👀 Angelika hat Käse in den Korb gelegt“); abschaltbar mit `andere_melden: false`.
- **Visueller Editor für alle Karten:** auch Haltbarkeit (MHD), Einkaufen und Bestand lassen sich unter *Dashboard bearbeiten → Karte ✏️* ohne YAML einstellen.
- Haltbarkeit (MHD): neue Optionen `gruppen` (nur bestimmte Gruppen, z. B. eine eigene „Tiefkühl“-Karte) und `titel` (eigene Überschrift); Bestand: `titel`.
- Einkaufen: **Schnellformular** für neue Artikel beim Scannen im Laden und bei „Auf den Zettel scannen“ – Name, Menge, „Einmal kaufen“ oder „Dauerhaft nachkaufen“; Symbol, Gruppe und der aktuelle Laden kommen automatisch, „Mehr …“ öffnet alle Felder.
- Einkaufen: **Bild antippen** zeigt Foto bzw. Symbol groß mit vollem Namen, Packung, Gruppe und Läden; Namen in der Liste zweizeilig.
- Einkaufen: **Laden per Standort** – in der Zone eines Ladens wird er vorgewählt (📍), beim Verlassen zurück auf „Alle“; Zuordnung automatisch über den Namen oder per `laden_zonen`, abschaltbar mit `zonen: false`.

### Behoben
- Einkaufen: Scannen oder Auswählen eines Artikels, der schon im Korb einer anderen Person liegt, legt ihn nicht mehr kommentarlos doppelt in den eigenen Korb – es kommt „… liegt schon im Korb bei Angelika: 2“ mit „Trotzdem kaufen“.
- Vorrat: Nach „Bearbeiten …“ (halten) traf das Loslassen des Fingers oft die Zeile im neu geöffneten Menü – z. B. „Archivieren“. Menüs, die per Halten aufgehen, nehmen Tipps jetzt erst nach dem Loslassen an; „Archivieren“ fragt zusätzlich „Wirklich archivieren?“.
- Einkaufen → „Alle Artikel verwalten“: Antippen einer Zeile öffnet jetzt wirklich das Artikelmenü (Bestand, Soll, Läden, Name/Symbol, Zusammenführen …); vorher ging nur Pausieren/Reaktivieren.
- Einkaufen-Scan: Ein Produkt ohne ähnlichen Artikel führt direkt zum Anlegen. „Ist das dein Artikel?“ erscheint nur noch bei echten Treffern (Name, Kategorie) – keine unpassende Auswahl aus der ganzen Liste mehr und keine falsche Meldung „Keine Datenbank kennt den Code“.
- Zettel-Ansicht am Handy lief rechts über den Rand (Kopfzeile und Zeilen); jetzt volle Breite, kompakte Kopfzeile.

### Geändert
- Feinschliff: „Bestand zählen“ heißt überall gleich, Namen auch im Zählmodus zweizeilig, das Artikelformular hat oben ein ✕, alle Suchfelder heißen „Artikel suchen …“.
- Feinschliff: Barcode-Symbol statt ▦ im Wunsch-Dialog, Werte im Artikelmenü brechen nicht mehr um, EAN-Eingabe mit gleich großen Knöpfen und dunklem Theme, „Soll“ im Zählmodus übersetzt und mit Einheit.
- Vorrat: Artikelnamen auf den Kacheln zweizeilig (mit Silbentrennung) statt nach wenigen Zeichen abgeschnitten.
- Vorrat am Handy: „🛒 14“ bleibt in der Titelzeile statt einer eigenen Zeile.
- Das Nachschub-Logo steht jetzt in allen Karten (Vorrat, Einkaufen, MHD, Bestand), auch am Handy; dort sind die Knöpfe kompakter und „Scannen“ ist nur ein Symbol.

## [0.6.0] – 2026-12-21

### Neu
- **Auf den Zettel ohne Bestandsänderung (Vormerken):** Artikel mit Menge und „für wen“ auf die Einkaufsliste setzen; auch Nur-Bestand-Artikel. Actions `add_to_list` / `remove_from_list`.
- **„Diesmal nicht“:** knappe Artikel für einen Einkauf von der Liste nehmen; der Bestand bleibt, nach dem nächsten Einkauf sind sie wieder dabei.
- Vorrat: **Küchen-Menü** (Tippen) mit 1/mehrere geöffnet, Auf den Zettel (Personen aus Home Assistant), Ist leer; „Bearbeiten …“ nur gedrückt gehalten.
- Vorrat: **Zettel-Ansicht** am Tablet (fehlt, vorgemerkt, diesmal nicht, Wünsche, Hinzufügen per Kachel) – ganz ohne Tastatur.
- Einkaufen: vorgemerkte Artikel mit Menge und Personen-Pille.
- Artikel-Art **Einmal kaufen**: steht einmal auf der Liste, nach dem Einkauf automatisch *nur Bestand*. Beim „Auf den Zettel scannen“ für neue Artikel voreingestellt; im Artikelmenü „Dauerhaft nachkaufen“.

### Geändert
- Einkaufen-Menü nach Zweck gegliedert (Einkaufszettel, Artikel, Pflege), jeder Eintrag mit Erklärzeile; neue Namen: „Auf den Zettel scannen“, „Neuer Artikel per Barcode“, „Neuer Artikel von Hand“, „Alle Artikel verwalten“, „Bestand zählen (Inventur)“, „Gruppen aufräumen“.
- Einkaufen: Scan-Knopf oben mit Barcode-Symbol und Text „Scannen“ statt ▦.
- **Vorrat ohne Schloss:** Kachel **halten** (Ring läuft voll) = 1 geöffnet, kurz tippen = Küchen-Menü. Option `tippen: halten | direkt`; `sperre: false` wirkt wie `direkt`.
- Vorrat: kein Fußbereich mehr (kein „N fehlen“, „Einkaufen öffnen“, Bedienhinweis); Rückgängig-Leiste schwebt kurz, Verlauf über 🕘, oben „N auf dem Zettel“.
- Vorrat: Fotos immer sichtbar; Scan öffnet das Küchen-Menü; `favoriten` kehrt nach einer Minute ohne Bedienung zur Startansicht zurück.

### Entfernt
- Vorrat-Optionen `sperre_sekunden`, `bearbeiten_sekunden`, `statusleiste`, `einkaufen_pfad` (`navigation_path`); die +-Kachel nur noch mit `tippen: direkt`.

### Daten
- Artikel-Feld `einmal` (bool, Standard `false`), auch in `add_item`/`update_item` und als Sensor-Attribut.
- Artikel-Felder `vormerkung` (`{menge, fuer}` oder leer) und `ausgesetzt` (bool); Sensor-Attribut `vorgemerkt`. Keine Migration nötig, alte Daten bleiben gültig.

## [0.5.0] – 2026-12-20

### Neu
- Vorrat: Aussehen wählbar. `kacheln: klassisch | fuellstand | vollbild | ring | liste`, `filter: chips | seitenleiste | umschalter`, `statusleiste`, `gruppiert`, `kacheln_wachsen`.
- Vorrat: alle Optionen im visuellen Karteneditor (Dashboard bearbeiten → Karte ✏️).
- Vorrat: Scan-Knopf neben der Suche. Ein bekannter Barcode öffnet direkt das Artikelmenü, auch bei gesperrtem Display.
- Favoriten: Stern im Artikelmenü, Markierung auf der Kachel, Filter „★ Favoriten“, Option `favoriten` als Startansicht.
- Einkaufen-Scan: unbekannte Barcodes einem vorhandenen Artikel zuordnen („Ist das dein Artikel?“), Treffer nach Name, Kategorie, Gruppe; Artikel auf der Liste zuerst.
- Einkaufen: „Auf die Liste scannen“ – aufgebrauchte Artikel per Barcode auf den Zettel.
- Gruppen ordnen: Artikel direkt umbenennen.
- 24 neue Piktogramme für beliebte Produktarten (59 gesamt), automatische Symbolwahl nach Name/Marke beim Anlegen.
- Doku: README neu gestaltet, ausführliche Anleitung `docs/anleitung.md`.

### Geändert
- MHD-Karte: ruhigeres Design (Zähl-Pills im Kopf, Zeilen statt Kacheln, Restlaufzeit als Pill).
- Suche in Vorrat und Bestand geht immer über alle Artikel; aktive Filter ruhen solange.
- Vorrat: MHD-Chip steht vorn; Gruppen, die nicht in die Kopfzeile passen, klappen in „Gruppe ▾“.
- Vorrat am Handy: Logo ausgeblendet, damit Suche, Scan, Status und Schloss in eine Zeile passen.

### Behoben
- Einkaufen-Suche: iOS-Tastatur schließt sich beim Tippen nicht mehr.
- Gelbe MHD-Schrift im dunklen Theme lesbar.

### Daten
- Artikel-Feld `favorit` (bool, Standard `false`). Keine Migration nötig, alte Daten bleiben gültig.

## [0.4.0] – 2026-12-20

### Neu
- Wünsche für den Einkaufszettel (`add_wish`, `remove_wish`): „3× Schokolade“ ohne angelegten Artikel, im Laden per Scan oder Auswahl abhaken.
- Eigene QR-Etiketten für unverpackte Ware, Einheit pro Artikel (Bund, Netz, Laib …).
- Zusammenführen merkt sich alte Artikel-IDs (Etiketten bleiben gültig).

### Geändert
- Vorrat: Kopfzeile auch auf breiten Tablets einzeilig, Gruppen-Chips wischbar.

### Daten
- Neue Felder (`einheit`, alte Artikel-IDs, Wünsche) mit Standardwerten; keine Migration nötig.

## [0.3.1] – 2026-12-20

### Neu
- Gruppenvorschläge für vorhandene Artikel (`suggest_groups`), Dialog „Gruppen ordnen“ im Einkaufen-Menü.

### Behoben
- Vorrat: ein Filter streckt die Kacheln nicht mehr auf Bildschirmhöhe.
- Einkaufen: leerer eigener Korb neben Körben anderer ausgeblendet.

## [0.3.0] – 2026-12-20

### Neu
- Körbe je Person: eigener Korb pro HA-Benutzer (Option `person` für geteilte Logins), „Im Korb bei anderen“; „Einkauf beenden“ bucht nur den eigenen Korb.

### Daten
- Catalog-Store Version 3: Korb wird zu Körben je Person, ein laufender Korb wird zum gemeinsamen. Automatische Migration, kein Downgrade auf 0.2.x.

## [0.2.0] – 2026-12-20

### Neu
- Artikeltyp „nur Bestand“ (`nachkauf: false`): mit MHD, nie auf der Einkaufsliste; Zugang mit MHD buchen.
- Einkauf beenden und Korb-Herausnehmen mit Rückgängig; Zusammenführen rückgängig machbar.
- GS1-Codes: Elementstring mit FNC1, MHD im Digital-Link-Pfad.
- Karten folgen dem HA-Theme (hell/dunkel).

### Geändert
- Actions sind in `async_setup` registriert und antworten ohne Eintrag mit „nicht geladen“; Längengrenzen für Textfelder.
- Verlauf: 90 Tage Aufbewahrung (mindestens 200 Einträge).
- Alle Bedienelemente mindestens 44 px.

### Daten
- Catalog-Store Version 2: MHD je Charge (ein vorhandenes MHD wird eine Charge mit dem ganzen Bestand). Explizite Migration mit Downgrade-Schutz – vor dem Update Sicherung anlegen.

## [0.1.0] – 2026-12-19

Erste Version.

- Karten Vorrat, Einkaufen, MHD und Bestand; Artikel-Formular; Karten-JS wird automatisch geladen.
- Barcode-Scan (Companion App), Abfrage bei Open Food/Beauty/Products Facts, GS1-Digital-Link (Kaufland-Fleischetikett).
- Läden, MHD je Charge (FIFO), Mehrfachpackungen, Fotos, Zählmodus, Display-Sperre mit Erfassen/Bearbeiten.
- Sensoren, Actions, Verlauf mit Rückgängig, Artikel zusammenführen, eigene SVG-Symbole.

[Unveröffentlicht]: https://github.com/AndyKausG/Nachschub/compare/v0.6.0...HEAD
[0.6.0]: https://github.com/AndyKausG/Nachschub/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/AndyKausG/Nachschub/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/AndyKausG/Nachschub/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/AndyKausG/Nachschub/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/AndyKausG/Nachschub/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/AndyKausG/Nachschub/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/AndyKausG/Nachschub/releases/tag/v0.1.0
