# Nachschub

Home-Assistant-Integration für Dauerartikel, die sich beim Benutzen selbst pflegt und die geteilte Einkaufsliste ersetzt: **Tippen = 1 entnommen, Haken = gekauft.** Der Bestand ist absichtlich nur ungefähr; der nächste Einkauf korrigiert ihn.

Home-Assistant integration for staple items that maintains itself while you use it: **tap = took one, check = bought.** Stock is intentionally approximate; the next shopping trip corrects it.

Status: Stufe 1 (Alltagstest) / stage 1 (daily test). Lizenz / license: MIT. Mindestversion / minimum version: Home Assistant 2026.3.

## Installation (HACS, Custom Repository)

1. HACS → Integrationen → ⋮ → Benutzerdefinierte Repositories → `https://github.com/AndyKausG/Nachschub`, Kategorie „Integration“.
2. „Nachschub“ installieren, Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „Nachschub“.

Die Karten werden von der Integration selbst geladen; es ist keine Dashboard-Ressource nötig. / The cards are loaded by the integration; no dashboard resource is needed.

### Update

1. **Vorher eine Sicherung anlegen** (Einstellungen → System → Sicherungen). Die Daten liegen in `.storage/nachschub.catalog`, `nachschub.log`, `nachschub.photos`.
2. HACS → Nachschub → Aktualisieren, Home Assistant neu starten.
3. Companion App: Einstellungen → Companion App → Fehlerbehebung → Frontend-Cache zurücksetzen (sonst läuft altes Karten-JS).

Das Datenformat ist versioniert (`nachschub.catalog` Version 2). Beim ersten Start nach einem Update wird es migriert und sofort gespeichert. Ein **Downgrade** auf eine ältere Version lädt neuere Daten absichtlich nicht (Fehler im Log statt stillem Datenverlust): dann die Sicherung von vor dem Update zurückspielen.

Das Protokoll (Verlauf, Rückgängig) behält 90 Tage, mindestens die letzten 200 Einträge; Zusammenführungen bleiben dauerhaft rückgängig machbar.

## Karten / Cards

Tablet (Küche, Vorrat), Dashboard-Ansicht „Panel“ oder „Masonry“:

```yaml
type: custom:nachschub-vorrat-card
geraet: Küchentablet          # optional: Bezeichnung im Verlauf, sonst der HA-Benutzer
spalten: 6                    # optional; auf schmalen Karten gedeckelt (≤520 px: 3, ≤900 px: 4)
sperre_sekunden: 30            # optional: Ruhezeit im Erfassen-Modus (Standard 30)
bearbeiten_sekunden: 60        # optional: Ruhezeit im Bearbeiten-Modus (Standard 60)
favoriten: true               # optional: startet im Filter „★ Favoriten“ und kehrt beim Sperren dorthin zurück
einkaufen_pfad: /lovelace/einkaufen   # (Alias: navigation_path) optional: Button „Nachschub bestellen“ bei fehlenden Artikeln
```

Handy (Einkaufen):

```yaml
type: custom:nachschub-einkaufen-card
geraet: Handy          # optional
person: Andy           # optional: wessen Korb, nur bei gemeinsamem HA-Login nötig
```

- **Vorrat:** Tippen = 1 entnommen (Sperrzeit 1,5 s je Kachel). Kacheln: im gesperrten Zustand ruhig nur mit Symbol, nach dem Entsperren (Erfassen/Bearbeiten oder `sperre: false`) mit Foto, falls vorhanden; Farbe nach Status, Haken-Punkt = frisch geprüft, „leer“-Pille, MHD-Badge („morgen“, „heute“, „abgelaufen“). Gruppenfilter, Suche nach Name oder Gruppe (🔍), „N fehlen“, Sperre mit drei Zuständen: **🔒 Gesperrt** (Start; nur Ansehen, Filter, Suche), **🔓 Erfassen** (Schloss antippen: Tippen auf eine Kachel zieht 1 ab, kein Menü), **✏️ Bearbeiten** (Schloss 1,5 s halten: Tippen öffnet das Menü und zieht nie etwas ab; Plus-Kachel sichtbar). Erfassen sperrt nach 30 s ohne Berührung wieder, Bearbeiten nach 60 s (nie unter einem offenen Dialog). `sperre_sekunden`, `bearbeiten_sekunden` ändern die Zeiten (mind. 5), `sperre: false` schaltet die Sperre ab (Tippen = −1, Lang-Tipp = Menü wie früher). Lang-Tipp (0,6 s) öffnet das Menü: Bestand setzen (wirkt direkt), Sollmenge, Läden, Haltbarkeit, „Weitere Einstellungen“ (Schwellwert, Stück je Packung, Gruppe, Name/Symbol/Foto, Zusammenführen; Gruppe und Symbol: auswählen oder neu anlegen), Pausieren, Archivieren. Rückgängig-Leiste (5 s, Countdown-Ring); der Verlauf „Zuletzt“ öffnet sich über einen Knopf. Lang-Tipp auf die Überschrift: Artikel per Barcode anlegen. Die gestrichelte Plus-Kachel am Ende des Rasters legt einen Dauerartikel von Hand an.
- **Einkaufen:** Kopfmenü: Artikel anlegen, Artikel scannen, Zählmodus, alle Artikel. Laden-Filter mit Anzahl fehlender Artikel je Laden (nur wenn welche fehlen; Auswahl bleibt gespeichert, Hinweis auf ausgeblendete Artikel). Scan-Knopf (▦) im Kopf: Barcode scannen hakt einen fehlenden Artikel direkt ab; liegt er schon im Korb oder steht nicht auf der Liste, kommt ein Hinweis (mit „Trotzdem kaufen“). „Fehlt“ und „Im Korb“ (durchgestrichen, mit „Bestand jetzt a / b“). Haken = in den Korb gelegt: der Bestand zuhause ändert sich dabei **nicht** (die Ware ist noch nicht da), die Vorrat-Kachel zeigt „im Korb“. Erst „Einkauf beenden“ bucht alle Korb-Artikel in den Bestand. Lang-Tipp auf den Haken = andere Menge (Stück bzw. Packungen). Bei verderblichen Artikeln folgt die MHD-Abfrage (Tage oder Datum, überspringbar). „Einkauf beenden“ leert den Korb; der Hinweis danach hat 10 s lang „Rückgängig“ und nimmt den ganzen Einkauf zurück (Bestand runter, alles wieder im Korb, auch über „Zuletzt“).
- **Mehrfachpackungen:** „Stück je Packung“ (z. B. 3 Konserven, ein Barcode). Der Bestand zählt Einzelstücke (Tippen = 1 Dose). Der Haken beim Einkaufen legt genau eine Packung in den Korb (+3, gebucht bei „Einkauf beenden“); mehr Packungen über Lang-Tipp auf den Haken. „Fehlt“ gilt weiter bei Bestand ≤ Schwellwert. Aus Open Food Facts („3 x 150 g“) wird der Wert vorgeschlagen.
- **Aus dem Korb nehmen:** Haken nochmal tippen oder − bei Menge 1; der Hinweis hat „Rückgängig“ (Menge und MHD bleiben erhalten). Pausieren oder Archivieren nimmt einen Artikel aus dem Korb, Zusammenführen übernimmt den Korb der Quelle. **Beim Einkaufsscan (▦) neu angelegte Artikel** starten mit Bestand 0 und liegen sofort im Korb; „Alle Artikel“ hat eine Suche.
- **Anderer Laden, anderer Barcode („Ist das dein Artikel?“):** Scannst du beim Einkaufen (oder „Auf die Liste scannen“) einen unbekannten Barcode, vergleicht Nachschub den Produktnamen, die Kategorie und die Gruppe aus Open Food Facts mit deinen Artikeln, Artikel auf der Einkaufsliste zuerst. Bis zu drei Vorschläge erscheinen als große Knöpfe; ein Tipp hängt den Barcode an den Artikel (künftig direkt erkannt) und legt ihn in den Korb. Kennt keine Datenbank den Code, stehen die Artikel deiner Liste zur Auswahl. Daneben „Anderer Artikel…“ und „Neu anlegen“. Es wird nie ungefragt zugeordnet.
- **Auf die Liste scannen (Einkaufen-Menü ⋯):** Zahnpasta ist aus → Barcode scannen → der Bestand geht auf den Schwellwert (meist 0), der Artikel steht damit auf der Liste (Hinweis mit Rückgängig). Steht er schon drauf, kommt nur ein Hinweis; Nur-Bestand- und pausierte Artikel bleiben unverändert. Unbekannter Barcode: Formular, der neue Artikel startet mit Bestand 0 und steht sofort auf der Liste. Eigene QR-Etiketten funktionieren genauso.
- **Wünsche:** Für Dinge, die noch kein Artikel sind. Suchfeld (Einkaufen oder Vorrat) → kein Treffer → „„Schokolade“ als Wunsch merken“; „3x Schokolade“, „3 × Schokolade“ oder „Schokolade x3“ setzt die Menge. Wünsche stehen oben auf dem Einkaufszettel (mit Menge und wer es sich wünscht) und zählen zum Fortschritt. Haken → Artikel scannen (unbekannter Barcode: Formular mit dem Wunsch als Name), vorhandenen Artikel wählen oder neu anlegen; der Artikel kommt mit der Wunschmenge in den Korb und der Wunsch verschwindet (mit Rückgängig). „Ohne Artikel abhaken“ entfernt ihn nur. Dienste `add_wish` (text, menge, person) und `remove_wish`, z. B. für Sprachassistenten.
- **Eigene Etiketten (unverpackte Ware, Dosen, Gefrierbeutel):** Lang-Tipp auf einen Artikel → „Etikett drucken“. Klein (50 × 25 mm, eine pro Seite, für Etikettendrucker) oder A4-Bogen (2 × 6, 42 mm hoch), Anzahl, optional Datum („abgefüllt“; bei Nur-Bestand- und Tiefkühl-Artikeln vorgewählt), Vorschau, dann Drucken über den Browser-Druckdialog (auch „Als PDF“). Der QR-Code enthält nur `NSB:<Artikel-ID>`, nichts geht nach außen. Scannen: Einkaufen (▦) legt den Artikel in den Korb, Vorrat (Lang-Tipp auf „Vorrat“) öffnet ihn, Artikel anlegen zeigt ihn als bekannt. Nach dem Zusammenführen finden Etiketten des alten Artikels den neuen.
- **Favoriten:** Häufig genutzte Artikel im Lang-Tipp-Menü mit dem Stern (☆/★) oben rechts markieren. Sie tragen einen kleinen Stern auf der Kachel; der Chip „★ Favoriten“ in der Vorrat-Karte zeigt nur sie (schließt Gruppenfilter aus, „Alle“ hebt ihn auf, MHD-Filter bleibt kombinierbar). Mit `favoriten: true` startet die Karte dort und springt nach dem automatischen Sperren zurück – fürs Wandtablet. Ohne markierte Favoriten gibt es keinen Chip, der Filter wird ignoriert. Action-Feld `favorit` bei `add_item`/`update_item`, Sensor-Attribut `favorit`.
- **Einheit:** Pro Artikel optional (Bund, Netz, Laib, Portion, Glas …, frei wählbar; leer = Stück). Angezeigt an Kachel („2 / 3 Bund“), Einkaufsliste und Menü; der Bestand bleibt eine ganze Zahl. Feld `einheit` bei `add_item`/`update_item`.
- **Gruppen ordnen (Einkaufen-Menü):** Schlägt für alle Artikel eine Warengruppe vor (Brot & Backwaren, Butter, Fleisch & Wurst, Genuss, Getränke, Haushalt, Konservendosen, Milchprodukte, Obst & Gemüse, Saucen & Gewürze, Tiefkühl, Trockenware): per Barcode aus Open Food Facts, sonst nach dem Namen. Liste prüfen, Haken setzen/entfernen, Gruppe frei änderbar, „N übernehmen“. Ändert nur die Gruppe; Artikel, die schon passen, werden nur gezählt. Websocket `nachschub/suggest_groups` liefert die Vorschläge, ohne etwas zu ändern. Namen antippen (✎) benennt den Artikel direkt um (z. B. fremdsprachige Namen aus Open Food Facts); Enter übernimmt, Esc verwirft, gespeichert wird mit „übernehmen“.
- **Korb je Person:** Jeder HA-Benutzer hat seinen eigenen Korb. „Einkauf beenden“ bucht nur den eigenen Korb, Rückgängig legt den Einkauf genau dorthin zurück. Was andere gerade im Korb haben, steht unter „Im Korb bei anderen“ (mit Name und Menge) und fehlt nicht mehr auf der eigenen Liste; die Vorrat-Kachel zeigt „im Korb“. Bei gemeinsamem Login (Tablet) `person:` in der Karten-Konfiguration setzen. Automationen ohne Benutzer nutzen den gemeinsamen Korb, den sieht jeder und bucht, wer beendet; ein Korb aus 0.2 wird beim Update zum gemeinsamen Korb. Dienste `put_in_basket`, `take_from_basket`, `finish_shopping` nehmen optional `person`.
- **Menge beim Einkaufen:** Im Korb hat jede Zeile ein −/+ (Mehrfachpackungen zählen Packungen), die Änderung gilt sofort. Tipp auf die Mengenpille (+3) einer offenen Zeile öffnet das Mengenfenster, Lang-Tipp auf den Haken wie bisher.
- **Einkaufsliste:** Fortschrittsbalken „x von y im Korb“, Artikel nach Gruppe gegliedert, Kaufmenge als Pille (+3), große Symbole. Leerzustand „Alles da“ mit Hinweis auf bald ablaufende Artikel (MHD innerhalb der Warnfrist) und Datum des letzten Einkaufs.
- **Suche und Schnellauswahl (Einkaufen):** Suchfeld über alle aktiven Artikel (Name oder Gruppe), Tipp auf + legt den Artikel in den Korb, auch wenn er nicht fehlt (z. B. Rumpsteak ohne Barcode), mit Rückgängig. Ohne Treffer: „… neu anlegen“ (Name vorbelegt, danach direkt im Korb). Unter dem leeren Feld „Zuletzt gekauft“: die letzten 10 Artikel ohne Barcode als Chips (Tipp = in den Korb); der Kaufzeitpunkt wird bei „Einkauf beenden“ am Artikel gespeichert (`gekauft`).
- **MHD je Charge:** Jeder Einkauf bringt sein eigenes MHD mit (vom Etikett, aus der Abfrage nach dem Kauf oder 5 Tage Standard); bei „Einkauf beenden“ entsteht daraus eine Charge. Abziehen (Tippen) nimmt zuerst die Charge mit dem frühesten MHD (FIFO), Rückgängig stellt genau diese Charge wieder her. Der Artikel zeigt weiter das früheste MHD (Kachel, Badge, Sensor, Filter); die MHD-Karte hat eine Zeile je Charge („2 ×“), das Lang-Tipp-Menü listet die Chargen. Bestand von Hand erhöht: Charge ohne Datum, von Hand gesenkt: FIFO. Artikel ohne MHD-Pflicht haben keine Chargen, außer ein Einkauf bringt ein Datum mit. Bestehende MHD-Werte werden beim Start zu einer Charge mit dem ganzen Bestand. Dienste: `put_in_basket` nimmt `mhd`, `update_item` nimmt `chargen` (Liste `{mhd, menge}`). Das MHD im Korb ändert ein erneutes `put_in_basket` mit `mhd`.
- **Eigene Symbole:** Neben Emoji gibt es flache, mehrfarbige SVG-Symbole (35 Stück, Übersicht in `docs/symbole-vorschau.png`; u. a. `dose`, `glas`, `tetrapack`, `karton`, `flasche`, `tuete`, `ketchup`, `eierkarton`, `brot`, `kaese`, `ei`, `nudeln`, `reis`, `mehl`, `butter`, `apfel`, `karotte`, `tomate`, `fisch`, `steak`, `wurst`, `joghurt`, `schokolade`, `kaffee`, `banane`, `zwiebel`, Haushalt: `spuelmittel`, `kuechenrolle`, `klopapier`, `seife`, `waschmittel`, `muellbeutel`, `schwamm`, `shampoo`, `zahnpasta`), im Karten-JS eingebettet, ohne Netz. Auswahl im Symbol-Picker. Beim Scan wird das Symbol je Standardgruppe vorbelegt (Konservendosen → Dose, Milchprodukte → Karton, Getränke → Flasche, Trockenware → Tüte, Butter, Fleisch & Wurst → Steak, Obst & Gemüse → Apfel, Genuss → Schokolade, Haushalt → Spülmittel), nur solange noch das Standardsymbol 📦 gesetzt ist.
- **Gruppe aus Open Food Facts:** Beim Anlegen nach Scan wird die Gruppe aus den OFF-Kategorien vorbelegt (feste Standardgruppen: Konservendosen, Butter, Milchprodukte, Fleisch & Wurst, Obst & Gemüse, Getränke, Tiefkühl, Genuss, Trockenware, Haushalt; Tabelle `GROUP_RULES` in `barcode.py`). Existiert die Gruppe schon (Groß-/Kleinschreibung egal), wird deren Name verwendet. Nur Vorbelegung, jederzeit änderbar oder leerbar.
- **Zusammenführen:** gleichwertige Artikel (z. B. Passierte Tomaten Lidl/Aldi) im Lang-Tipp-Menü in einen anderen Artikel überführen: Bestand addiert, Läden und Barcodes vereint (ein Artikel kann mehrere EANs haben), Quelle wird archiviert. Über den Verlauf rückgängig zu machen (Bestand, Läden, Barcodes, Quelle wieder aktiv).
- **Nur Bestand (ohne Nachkauf):** Beim Anlegen „Nur Bestand“ wählen (z. B. Eingefrorenes, Selbstgemachtes, Geschenktes). Der Artikel wird mit Bestand, MHD und Chargen geführt (Tippen = 1 entnommen, FIFO), erscheint aber **nie** in „fehlt“ oder auf der Einkaufsliste. Statt Soll/Schwelle/Läden fragt das Formular „Bestand jetzt“ und das MHD. Neue Portionen über Lang-Tipp → **„Zugang buchen“** (+n mit eigenem MHD; geht auch bei normalen Artikeln, z. B. Geschenktes). Aufgebrauchte Artikel verschwinden aus dem Vorrat und sind im Bearbeiten-Modus oder per Suche wieder da. Umstellen unter „Weitere Einstellungen“. Action-Feld: `nachkauf: false`; `restock` nimmt `mhd`.
- **Aussehen:** Die Karten folgen dem Home-Assistant-Theme (hell/dunkel). Alle Bedienelemente sind mindestens 44 px groß.
- **Zählmodus:** Bestand je Artikel mit Stepper korrigieren oder per Haken als „stimmt“ bestätigen; „Alles stimmt“ und „Zählen beenden“. Bestätigte Artikel erscheinen mit Haken-Punkt.

### Bestand (Kochen)

Nur-Ansicht „Was ist da?“: Artikel mit Bestand, nach Gruppen, mit Suche, Gruppen-Chips, „auch leere“ und „MHD zuerst“. Nichts darin ändert den Bestand. Nimmt die Theme-Farben des Dashboards.

```yaml
type: custom:nachschub-bestand-card
auch_leere: false   # optional: leere Artikel von Anfang an zeigen
```

**Gewichtsware** (Fleisch, Käse von der Theke): Codes mit Anfang 2 enthalten den Preis und ändern sich je Packung. Nachschub speichert nur die ersten 7 Ziffern und erkennt so jede Packung desselben Artikels; eine Produktdatenbank gibt es dafür nicht. Ohne scanbaren Code legst du den Artikel über die Plus-Kachel ohne Barcode an. Im Formular „Neuer Artikel“ schaltest du „MHD beim Einkauf abfragen“ direkt ein (bei Fleisch-, Milch- und Frisch-Kategorien vorgeschaltet).

### Haltbarkeit (MHD)

Karte mit den Artikeln, deren MHD bald erreicht ist, nach Ablauf sortiert (rot = abgelaufen/heute, gelb = innerhalb der Warnschwelle). Tippen öffnet Datum ändern oder entfernen. In der Vorrat-Karte zeigt der Chip „MHD · N“ die Zahl der ablaufenden Artikel und filtert auf Artikel mit MHD.

```yaml
type: custom:nachschub-mhd-card
tage: 7              # optional (Standard 7): nur Artikel, die innerhalb dieser Tage ablaufen
leer_anzeigen: false # optional: Karte auch zeigen, wenn nichts abläuft (sonst unsichtbar)
```

Die Karte übernimmt die Farben des Dashboard-Themes (Hell/Dunkel).

**Benachrichtigung:** Nachschub verschickt selbst nichts, sondern liefert die Daten für eine Automatisierung. Die Warnschwelle (Standard 3 Tage) stellst du unter Einstellungen → Geräte & Dienste → Nachschub → Konfigurieren ein. Der Sensor „Ablaufende Artikel“ zählt Artikel innerhalb der Schwelle oder abgelaufen (Attribut `artikel` mit Name, Datum, `in_tagen`); der Service `nachschub.get_expiring` liefert dieselbe Liste (optional `tage`).

```yaml
automation:
  - alias: Nachschub MHD-Warnung
    trigger:
      - platform: time
        at: "08:00:00"
    action:
      - action: nachschub.get_expiring
        response_variable: ablauf
      - condition: template
        value_template: "{{ ablauf['items'] | length > 0 }}"
      - action: notify.mobile_app_dein_handy   # eigenen Notify-Dienst eintragen
        data:
          title: "MHD läuft ab"
          message: >
            {% for i in ablauf['items'] %}{{ i.name }} ({{ 'abgelaufen' if i.in_tagen < 0 else 'in ' ~ i.in_tagen ~ ' Tagen' }}){{ ', ' if not loop.last }}{% endfor %}
```

## Artikel scannen

Über die Home Assistant Companion App (nativer Scanner). Produktdaten kommen von [Open Food Facts](https://world.openfoodfacts.org) (kostenlos, vom HA-Server abgefragt); **Datenschutz:** Dabei wird der gescannte Barcode (EAN) an Open Food Facts übertragen, sonst nichts. Ohne Treffer oder Verbindung legst du den Artikel von Hand an, oder ordnest den Barcode einem vorhandenen Artikel zu (ein Artikel kann mehrere Barcodes haben), die EAN bleibt gespeichert. Ohne Companion App: Kamera nur, wenn der Browser `BarcodeDetector` kann und die Seite über HTTPS läuft; sonst manuelle EAN-Eingabe. Findet Open Food Facts den Code nicht, fragt die HA-Instanz nacheinander Open Beauty Facts (Drogerie, Gruppe „Drogerie“) und Open Products Facts ab; dabei geht der Barcode (EAN) an diese beiden Dienste. **GS1-Etiketten (Kaufland Frischetheke):** QR-Code (`https://kauf.land/t1?01=<EAN>&10=<Charge>`) und PDF417 (`01<EAN>17<MHD JJMMTT>3103<Gewicht>392n<Preis>`) tragen eine echte EAN; Nachschub verwendet sie und ignoriert die Charge. Steht ein MHD auf dem Etikett, setzt der Einkaufsscan (▦) es direkt am Artikel, statt zu fragen. Gewicht und Preis zeigt die Scan-Diagnose. Weitere Formen: GS1-Link mit `/01/<GTIN>` im Pfad, Elementstring mit Klammern, GTIN-14. **Alt (QR-Link):** Enthält ein QR-Code einen GS1-Link (z. B. `https://kauf.land/t1?01=<EAN>&10=<Charge>`, Fleischetiketten) oder einen GS1-Elementstring, wird die EAN daraus verwendet; die Chargennummer wird ignoriert. **Scan-Diagnose:** Einkaufen-Karte → ⋯ → „Scan-Diagnose“ zeigt Rohantwort des Scanners (Format, Wert), Länge, Prüfziffer, Präfix, bei Gewichtsware den Artikelteil und die Antwort der Datenbankabfrage; Kopieren-Knopf für Fehlerberichte.

## Actions

`nachschub.consume`, `restock`, `set_stock`, `check_stock`, `merge_items`, `add_ean`, `get_expiring`, `put_in_basket`, `take_from_basket`, `undo`, `get_stock`, `add_item`, `update_item`, `finish_shopping`. Nichts wird gelöscht, nur pausiert oder archiviert.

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
