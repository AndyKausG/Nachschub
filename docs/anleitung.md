# Nachschub – Anleitung

Diese Anleitung erklärt Nachschub so, wie es im Alltag benutzt wird: erst einrichten, dann Vorrat in der Küche, Einkaufen im Laden und die Extras. Installation und Kartenoptionen stehen kurz im [README](../README.md).

**Inhalt**

1. [Erste Schritte](#1-erste-schritte)
2. [Das Prinzip in einer Minute](#2-das-prinzip-in-einer-minute)
3. [Vorrat (Küche, Wandtablet)](#3-vorrat-küche-wandtablet)
4. [Artikel anlegen](#4-artikel-anlegen)
5. [Einkaufen (Handy)](#5-einkaufen-handy)
6. [Barcodes im Laden](#6-barcodes-im-laden)
7. [Wünsche](#7-wünsche)
8. [Haltbarkeit (MHD)](#8-haltbarkeit-mhd)
9. [Favoriten](#9-favoriten)
10. [Ordnung halten: Gruppen, Zusammenführen, Zählen](#10-ordnung-halten-gruppen-zusammenführen-zählen)
11. [Etiketten und Einheiten für Unverpacktes](#11-etiketten-und-einheiten-für-unverpacktes)
12. [Mehrere Personen](#12-mehrere-personen)
13. [Bestand-Karte („Was ist da?“)](#13-bestand-karte-was-ist-da)
14. [Benachrichtigungen und Automationen](#14-benachrichtigungen-und-automationen)
15. [Referenz: Barcodes, Symbole, Chargen](#15-referenz-barcodes-symbole-chargen)
16. [Fragen und Probleme](#16-fragen-und-probleme)

---

## 1. Erste Schritte

1. Integration installieren (siehe [README](../README.md#installation)) und unter *Geräte & Dienste* hinzufügen.
2. **Zwei Dashboard-Seiten anlegen**, am besten in der Ansicht *Panel* (eine Karte, volle Breite):
   - **Küche / Tablet:** `custom:nachschub-vorrat-card`
   - **Einkaufen / Handy:** `custom:nachschub-einkaufen-card`
3. Optional: `custom:nachschub-mhd-card` auf die Startseite (unsichtbar, solange nichts abläuft) und `custom:nachschub-bestand-card` zum Kochen.
4. **Erste Artikel anlegen:** Auf dem Handy in der Einkaufen-Karte über *⋯ → Neuer Artikel per Barcode* die Sachen aus dem Schrank scannen, oder von Hand über *⋯ → Neuer Artikel von Hand* (am Handy; das Küchentablet braucht keine Tastatur).
5. **Ordnung schaffen:** *⋯ → Gruppen aufräumen* schlägt für alle Artikel Warengruppen vor (Abschnitt [10](#10-ordnung-halten-gruppen-zusammenführen-zählen)).

> **Tipp:** Lieber mit 20 Dingen anfangen, die wirklich regelmäßig ausgehen (Milch, Butter, Kaffee, Toilettenpapier), als den ganzen Keller zu erfassen.

## 2. Das Prinzip in einer Minute

| Wo | Was du tust | Was passiert |
|---|---|---|
| Küche | Kachel antippen | Bestand −1 |
| automatisch | Bestand ≤ Schwellwert | Artikel steht auf der Einkaufsliste |
| Laden | Haken oder Barcode scannen | Artikel liegt **im Korb** – der Bestand zuhause ändert sich noch nicht |
| zuhause | „Einkauf beenden“ | Alles aus dem Korb wird in den Bestand gebucht |

Jeder Artikel hat eine **Sollmenge** (so viel soll da sein) und einen **Schwellwert** (ab hier fehlt er, meist 0). Der Bestand ist bewusst nur ungefähr; wer mal vergisst zu tippen, korrigiert es beim nächsten Einkauf oder per [Bestand zählen](#bestand-zählen).

Fast alles lässt sich **rückgängig** machen: Nach jeder Aktion erscheint kurz eine Leiste mit „Rückgängig“, und im Verlauf („Zuletzt“) bleibt die Aktion umkehrbar. Gelöscht wird nichts, Artikel werden nur pausiert oder archiviert.

## 3. Vorrat (Küche, Wandtablet)

![Vorrat-Karte](img/vorrat-tablet.png)

### Die Kachel

- **Symbol oder Foto**, darunter Name und **Bestand / Soll** (bei Einheiten z. B. „2 / 3 Bund“).
- **„leer“** (rot): fehlt, steht auf dem Zettel. **„im Korb“**: jemand hat ihn gerade im Laden in den Korb gelegt.
- **MHD-Pille:** „abgelaufen“, „heute“ (rot), „morgen“, „in 2 Tagen“ (gelb), sonst grün.
- **Kleiner Stern** oben links: [Favorit](#9-favoriten).
- Aussehen wählbar ([Aussehen anpassen](#aussehen-anpassen)), z. B. als Füllstand.

### Bedienung: Halten = 1 geöffnet

Am Küchentablet gibt es **kein Schloss** mehr. Damit Kinder beim Wischen nicht versehentlich etwas abziehen, bucht nur eine bewusste Geste:

| Geste | Wirkung |
|---|---|
| **Kachel halten** (~0,6 s, ein Ring läuft voll) | **1 geöffnet** – danach kurz die Leiste „Rückgängig“ |
| **Kurz tippen** | öffnet das **Küchen-Menü** – harmlos, einfach wieder schließen |
| Wischen / Scrollen | nichts |

**Wann abziehen?** Beim **Öffnen**, nicht beim Wegwerfen: Der Bestand zählt die ungeöffneten Packungen. So steht Nutella auf dem Zettel, sobald das letzte Glas aufgemacht wird – während es noch reicht. Bei Dingen, die auf einmal verbraucht werden (Dose Tomaten), ist Öffnen = Verbrauchen.

Nach einer Buchung ist dieselbe Kachel 1,5 s gesperrt („gezählt“), damit nichts doppelt zählt. Für ein Handy oder ein Tablet ohne Kinder: `tippen: direkt` (Tippen = 1 geöffnet, Halten = Menü).

### Das Küchen-Menü (Tippen)

<img src="img/kueche-menue.png" alt="Küchen-Menü" width="480" align="right">

- **1 geöffnet** / **Mehrere geöffnet …** (Menge wählen)
- **Auf den Zettel …** – Menge und **für wen** (die Personen aus Home Assistant, oder „Für alle“). Der Bestand bleibt unverändert; ist der Artikel schon vorgemerkt, wird der Eintrag geändert.
- **Ist leer** – Bestand 0, kommt auf den Zettel
- **Bearbeiten …** – muss **gedrückt gehalten** werden; öffnet das volle Artikelmenü (Soll, Läden, Zusammenführen …). So landen Kinder nicht versehentlich dort.

Alles ohne Tastatur – das Tablet braucht nie ein Textfeld.

<br clear="right">

![Auf den Zettel – für wen?](img/kueche-fuer-wen.png)

### Der Zettel am Tablet

![Zettel am Tablet](img/kueche-zettel.png)

„🛒 **N auf dem Zettel**“ oben öffnet den Einkaufszettel:

- **Fehlt (automatisch):** knappe Artikel, mit **„diesmal nicht“** – der Artikel bleibt diesmal weg, der Bestand stimmt weiter; nach dem nächsten Einkauf ist er wieder dabei.
- **Vorgemerkt:** von Hand draufgesetzt, mit Person; ✕ nimmt ihn wieder runter.
- **Diesmal nicht:** mit „doch kaufen“.
- **Wünsche** (Freitext vom Handy), mit Person.
- **+ Hinzufügen** bzw. die Favoriten: Kachel antippen → Menge und für wen.

„Mama, bring mir meinen Lieblingsjoghurt mit“: Kachel antippen → *Auf den Zettel* → *Lena* → fertig. In der Einkaufen-Karte steht der Joghurt dann mit „vorgemerkt · 2 kaufen“ und der Pille **Lena**.

### Filter und Suche

Oben: **Alle**, **★ Favoriten**, **MHD · N** (Anzahl bald ablaufender Artikel; filtert auf Artikel mit MHD, sortiert nach Ablauf) und die **Gruppen** (z. B. Kühl, Vorrat). Passen die Gruppen nicht mehr in die Zeile, werden sie zu einem Chip **„Gruppe ▾“**, der alle Gruppen darunter aufklappt; die gewählte Gruppe steht dann auf dem Chip. 🔍 sucht nach Name oder Gruppe – immer über **alle** Artikel, auch wenn gerade Favoriten, eine Gruppe oder MHD gewählt ist (die Chips sind solange ausgegraut; nach dem Leeren gilt der Filter wieder). Findet die Suche nichts, kannst du den Begriff direkt als [Wunsch](#7-wünsche) merken. Der **Scan-Knopf** daneben sucht einen Artikel per Barcode oder Etikett: Ist er bekannt, öffnet sich sofort sein Küchen-Menü – praktisch beim Kochen. Unbekannte Codes führen wie gewohnt zum Anlegen. 🕘 öffnet den Verlauf.

Gefilterte Kacheln behalten ihre Größe – es bleibt Platz frei, statt dass zwei Kacheln den ganzen Bildschirm füllen.

### Das Artikelmenü (Bearbeiten)

<img src="img/artikel-menue.png" alt="Artikelmenü" width="480" align="right">

Im Küchen-Menü **„Bearbeiten …“ gedrückt halten** (mit `tippen: direkt`: Kachel halten → Küchen-Menü → Bearbeiten) öffnet das volle Menü:

- **☆/★** oben: Favorit an/aus
- **Bestand setzen** – korrigiert nur die Zahl, wirkt kurz nach dem letzten Tipp
- **Zugang buchen** – +n Stück mit eigenem MHD (z. B. Geschenktes, Eingefrorenes)
- **Sollmenge**, **Läden**, **Haltbarkeit** (MHD beim Einkauf abfragen, Standard-Tage)
- **Etikett drucken** ([Abschnitt 11](#11-etiketten-und-einheiten-für-unverpacktes))
- **Weitere Einstellungen:** Schwellwert, Stück je Packung, Gruppe, Einheit, Name/Symbol/Foto, „Nur Bestand“ umschalten, Zusammenführen
- **Pausieren** (verschwindet aus Vorrat und Einkauf) und **Archivieren**

Die Chargen mit ihrem MHD stehen im Menü als Liste („2 × Mi 23.12. · 1 × So 27.12.“).

<br clear="right">

### Verlauf

🕘 oben öffnet die letzten Aktionen mit Gerät („von Küchentablet“) und Rückgängig-Knopf. Der **Scan-Knopf** (oder Lang-Tipp auf die Überschrift „Vorrat“) startet den Barcode-Scan: bekannte Artikel öffnen ihr Küchen-Menü, unbekannte führen zum Anlegen.

### Aussehen anpassen

Die Vorrat-Karte hat fünf Kachel-Looks und drei Filter-Layouts. Am einfachsten im **visuellen Editor**: Dashboard bearbeiten → Karte ✏️ → *Kacheln* und *Filter* auswählen, Schalter für *Statusleiste*, *Gruppiert* und *Kacheln in Filtern größer*.

| Kacheln (`kacheln:`) | Wirkung |
|---|---|
| `klassisch` | Bildfeld, Name, „3 / 7“, Balken, Haken – wie bisher |
| `fuellstand` | Die Kachel füllt sich wie ein Glas: grün, knapp (≤ 1/3) gelb, leer roter Rahmen. Zahl groß oben rechts |
| `vollbild` | Symbol oder Foto über die ganze Kachel, Name und „3 von 7“ auf dunklem Verlauf. Am schönsten mit Fotos |
| `ring` | Fortschrittsring um das Symbol, leer = gestrichelt rot |
| `liste` | Kompakte Zeilen mit einem Punkt je Stück – doppelt so viele Artikel auf dem Schirm, gut fürs Handy |

![Füllstand](img/kacheln-fuellstand.png)

| Layout | Wirkung |
|---|---|
| `filter: chips` | Eine Chip-Zeile; zu viele Gruppen klappen in „Gruppe ▾“ zusammen |
| `filter: seitenleiste` | Alle, ★, MHD und alle Gruppen links untereinander. Unter 700 px Breite wird daraus der Umschalter |
| `filter: umschalter` | Umschalter „Alle \| ★ Favoriten \| MHD“ und daneben immer „Gruppe ▾“ |
| `gruppiert: true` | Unter „Alle“ ein Abschnitt je Gruppe; ohne Gruppe kommt zuletzt. Ein Filter oder die Suche zeigen wieder das normale Raster |
| `kacheln_wachsen: true` | Ein Filter mit wenigen Artikeln bekommt größere Kacheln (bis 1/3 der Höhe) |

![Umschalter](img/layout-umschalter.png)

## 4. Artikel anlegen

Drei Wege:

1. **Per Barcode** (Einkaufen *⋯ → Neuer Artikel per Barcode* oder Scan-Knopf im Vorrat): Name, Marke, Packungsgröße, Gruppe und Symbol kommen aus Open Food Facts und lassen sich vor dem Speichern ändern. Schon bekannte Barcodes öffnen den vorhandenen Artikel.
2. **Von Hand:** *⋯ → Neuer Artikel von Hand* in der Einkaufen-Karte (mit `tippen: direkt` auch die +-Kachel im Vorrat).
3. **Beim Einkaufen:** In der Suche „… neu anlegen“, oder ein unbekannter Barcode beim Einkaufsscan – der Artikel startet dann mit Bestand 0 und liegt sofort im Korb.

**Felder, die man kennen sollte:**

| Feld | Bedeutung |
|---|---|
| Sollmenge | So viel soll da sein; „Einkaufen“ schlägt die Differenz vor |
| Schwellwert | Ab diesem Bestand fehlt der Artikel (Standard 0) |
| Stück je Packung | Mehrfachpackungen, z. B. 3 Dosen mit einem Barcode: der Bestand zählt Dosen, ein Haken im Laden legt eine Packung (+3) in den Korb. Aus Open Food Facts („3 x 150 g“) vorgeschlagen |
| Läden | Für den Laden-Filter beim Einkaufen |
| MHD beim Einkauf abfragen | Bei Frischware: nach dem Kauf wird das MHD abgefragt (bei Fleisch-, Milch- und Frisch-Kategorien vorgewählt) |
| Einheit | Bund, Netz, Laib, Portion … (leer = Stück) |

### Nur Bestand und Einmal kaufen

Für Eingefrorenes, Selbstgemachtes, Geschenktes: beim Anlegen „Nur Bestand“ wählen. Der Artikel wird mit Bestand, MHD und Chargen geführt (1 geöffnet = das Älteste zuerst), steht aber **nie** auf der Einkaufsliste. Neue Portionen kommen über **Zugang buchen** dazu. Aufgebrauchte Nur-Bestand-Artikel verschwinden aus dem Vorrat und tauchen in der Suche wieder auf.

**Einmal kaufen** ist die dritte Art: Der Artikel steht einmal auf der Einkaufsliste und wird nach dem Einkauf automatisch zu *nur Bestand* – praktisch für Grillkohle, Geschenkpapier oder eine Zutat für ein bestimmtes Rezept. Voreingestellt bei [Auf den Zettel scannen](#auf-den-zettel-scannen).

### Gewichtsware (Theke)

Codes, die mit 2 beginnen, enthalten Preis oder Gewicht und ändern sich je Packung. Nachschub merkt sich nur die ersten 7 Ziffern und erkennt so jede Packung desselben Artikels wieder. Eine Produktdatenbank kennt solche Codes nicht – Name und Gruppe trägst du einmal selbst ein. Ohne scanbaren Code: von Hand anlegen.

## 5. Einkaufen (Handy)

<img src="img/einkaufen-korb.png" alt="Einkaufen" width="300" align="right">

**Die Liste** zeigt oben den Fortschritt („1 von 5 im Korb“), dann die **Wünsche**, dann alle fehlenden Artikel nach Gruppe, mit der Kaufmenge als Pille (+3).

- **Laden-Filter** oben (Lidl, Metzger, dm …) mit Anzahl; die Auswahl bleibt gespeichert, ausgeblendete Artikel werden erwähnt.
- **Bild antippen:** zeigt Foto oder Symbol groß mit dem vollen Namen, Packung, Gruppe und Läden – praktisch, wenn der Name in der Liste gekürzt ist oder man die Packung im Regal sucht. Ein Tipp schließt die Ansicht.
- **Laden per Standort:** Für jeden Laden eine Zone anlegen (*Einstellungen → Bereiche & Zonen → Zonen*, Radius 50–100 m). Betrittst du die Zone, wählt die Karte den Laden vor – erkennbar am **📍** auf dem Chip. Beim Verlassen geht sie zurück auf „Alle“. Wählst du selbst einen anderen Laden, bleibt deine Wahl. Während du in der Liste tippst, springt nichts um; der Wechsel kommt nach 20 s Ruhe. Zone und Laden passen automatisch, wenn der Zonenname mit dem Ladennamen beginnt („Kaufland Nord“ → Kaufland). Andere Namen oder mehrere Filialen: Kartenoption `laden_zonen`, z. B. `{Kaufland: [zone.kaufland_nord, zone.kaufland_city], Metzger: zone.metzgerei_mayer}`. Grundlage ist der Standort der Companion App (Personenstatus); er kommt je nach Handy ein bis zwei Minuten verzögert.
- **Haken** = in den Korb. Nochmal tippen (oder − bei Menge 1) = wieder raus.
- **Menge ändern:** im Korb mit −/+, oder Tipp auf die Mengenpille, oder Lang-Tipp auf den Haken.
- **MHD-Abfrage:** Bei verderblichen Artikeln fragt Nachschub nach dem Haken nach Tagen oder Datum (überspringbar; sonst gilt die Standard-Haltbarkeit).
- **Suche:** über alle Artikel. + legt auch Dinge in den Korb, die gar nicht fehlen (z. B. Rumpsteak). Unter dem leeren Suchfeld stehen „Zuletzt gekauft“ als Chips.
- **Einkauf beenden** bucht den Korb in den Bestand und leert ihn. 10 Sekunden lang (und später im Verlauf) lässt sich der ganze Einkauf rückgängig machen.

Ist alles da, zeigt die Karte „Alles da“ mit Hinweis auf bald ablaufende Artikel und dem Datum des letzten Einkaufs.

**Menü ⋯**, nach Zweck gegliedert:

| Abschnitt | Eintrag | Wofür |
|---|---|---|
| Einkaufszettel | Auf den Zettel scannen | Aufgebrauchte Packung scannen → steht auf der Liste |
| Artikel | Neuer Artikel per Barcode | Packung scannen, Daten aus der Produktdatenbank |
| | Neuer Artikel von Hand | Unverpacktes, Produkte ohne Barcode |
| | Alle Artikel verwalten | Auch pausierte; antippen zum Bearbeiten |
| Pflege | Bestand zählen (Inventur) | Ist-Bestand bestätigen oder korrigieren |
| | Gruppen aufräumen | Gruppenvorschläge, Umbenennen |
| | Scan-Diagnose | Wenn ein Barcode nicht erkannt wird |

<br clear="right">

## 6. Barcodes im Laden

### Abhaken per Scan

Der Knopf **Scannen** oben in der Einkaufen-Karte öffnet den Scanner (Companion App). Ein bekannter Barcode hakt den Artikel direkt ab. Liegt er schon im Korb oder steht nicht auf der Liste, kommt ein Hinweis mit „Trotzdem kaufen“. Steht auf einem GS1-Etikett (z. B. Frischetheke) ein MHD, wird es direkt übernommen.

### Anderer Laden, anderer Barcode – „Ist das dein Artikel?“

<img src="img/ist-das-dein-artikel.png" alt="Ist das dein Artikel?" width="300" align="right">

Auf der Liste stehen Nürnberger, im anderen Laden gibt es eine andere Marke mit anderem Barcode. Nachschub vergleicht dann Produktname, Kategorie und Gruppe aus Open Food Facts mit deinen Artikeln und fragt:

- Bis zu **drei Vorschläge**; Artikel, die auf der Liste stehen, sind grün markiert und stehen oben.
- **Ein Tipp** ordnet den Barcode dem Artikel zu und legt ihn in den Korb. Ab dann wird auch dieser Barcode direkt erkannt (ein Artikel kann beliebig viele Barcodes haben).
- Gibt es keinen ähnlichen Artikel, fragt Nachschub gar nicht erst, sondern öffnet direkt das Schnellformular (siehe unten).
- **Anderer Artikel…** durchsucht alle Artikel, **Neu anlegen** öffnet das Schnellformular.

Zugeordnet wird nie ungefragt – sonst landen Wiener bei den Nürnbergern.

<br clear="right">

### Neues Produkt im Laden – Schnellformular

Ein unbekanntes Produkt anlegen geht im Laden in Sekunden: **Name** (aus der Produktdatenbank vorbelegt), **Menge** und die Wahl **Einmal kaufen** (danach nur Bestand) oder **Dauerhaft nachkaufen** (kommt wieder auf die Liste, wenn er fehlt). Symbol und Gruppe wählt Nachschub selbst, der gerade gewählte Laden wird eingetragen, und der Artikel liegt sofort im Korb. Alles Weitere (Schwellwert, Haltbarkeit, Einheit, Foto) über **Mehr …** oder später zuhause im Artikelmenü.

### Auf den Zettel scannen

*⋯ → Auf den Zettel scannen:* Die Zahnpasta ist leer → Tube scannen → der Bestand geht auf den Schwellwert, der Artikel steht auf der Liste (mit Rückgängig). Unbekannte Barcodes laufen wie oben über „Ist das dein Artikel?“ oder das Formular.

Ein **neuer** Artikel ist hier auf **Einmal kaufen** voreingestellt: Er steht mit der gewählten Menge auf der Liste („einmal · 2 kaufen“) und wird nach „Einkauf beenden“ automatisch zu *nur Bestand* – er kommt also nicht wieder auf die Liste, wird aber weiter gezählt und per Barcode erkannt. Soll er regelmäßig nachgekauft werden, im Formular gleich **Nachkaufen** wählen oder später im Artikelmenü *Weitere Einstellungen → Dauerhaft nachkaufen*. „Einkauf beenden“ rückgängig machen stellt auch den Einmal-Kauf wieder her.

## 7. Wünsche

Für Dinge, die (noch) kein Artikel sind: „Ich brauche Schokolade.“

1. In der Suche (Einkaufen oder Vorrat) „Schokolade“ tippen → kein Treffer → **„Schokolade“ als Wunsch merken**.
2. Mengen gehen gleich mit: `3x Schokolade`, `3 × Schokolade`, `Schokolade x3`.
3. Wünsche stehen oben auf dem Einkaufszettel, mit Menge und wer es sich wünscht, und zählen zum Fortschritt.
4. Im Laden den Haken antippen: **Artikel scannen** (unbekannter Barcode → Formular mit „Schokolade“ als Name), **vorhandenen Artikel wählen** oder **neu anlegen**. Der Artikel kommt mit der Wunschmenge in den Korb, der Wunsch verschwindet.
5. „Ohne Artikel abhaken“ entfernt nur den Wunsch.

Per Sprachassistent oder Automation: Action `nachschub.add_wish` mit `text` und `menge`.

## 8. Haltbarkeit (MHD)

<img src="img/mhd-karte.png" alt="Haltbarkeit" width="380" align="right">

- **Chargen:** Jeder Einkauf bringt sein eigenes MHD mit (vom Etikett, aus der Abfrage nach dem Haken oder die Standard-Haltbarkeit). Bei „Einkauf beenden“ entsteht daraus eine Charge.
- **Das Älteste zuerst:** Tippen in der Küche nimmt die Charge mit dem frühesten MHD; Rückgängig stellt genau diese wieder her.
- **Die Karte „Haltbarkeit“** listet je Charge, was innerhalb von `tage` (Standard 7) abläuft: oben „N fällig“ (rot: abgelaufen/heute) und „N bald“ (gelb: innerhalb der Warnschwelle). Tippen öffnet Datum ändern oder entfernen.
- **Vorrat:** Der Chip „MHD · N“ filtert auf Artikel mit Datum, die Kachel zeigt das früheste MHD.
- **Warnschwelle** (Standard 3 Tage): *Geräte & Dienste → Nachschub → Konfigurieren*.
- **Karte einstellen:** Dashboard bearbeiten → Karte ✏️ – Zeitraum (`tage`), Überschrift, „auch zeigen, wenn nichts abläuft“ und **nur bestimmte Gruppen**. So bekommst du z. B. eine Karte „Kühlschrank“ (7 Tage, Gruppen Kühl und Milchprodukte) und eine Karte „Tiefkühl“ (60 Tage, Gruppe Tiefkühl).

Bestand von Hand erhöht → Charge ohne Datum; von Hand gesenkt → das Älteste zuerst. Artikel ohne MHD-Abfrage haben keine Chargen, außer ein Einkauf bringt ein Datum mit.

<br clear="right">

## 9. Favoriten

![Favoriten-Filter](img/vorrat-favoriten.png)

Für das, was ständig gebraucht wird: Lang-Tipp → **☆** oben im Menü. Favoriten tragen einen kleinen Stern auf der Kachel, der Chip **★ Favoriten** zeigt nur sie.

- Favoriten und Gruppen schließen sich aus; **Alle** hebt beide auf; den MHD-Filter kann man dazunehmen.
- **Wandtablet:** `favoriten: true` lässt die Karte im Favoriten-Filter starten und nach dem automatischen Sperren dorthin zurückkehren.
- Ohne markierte Favoriten gibt es keinen Chip, und die Option wird ignoriert.

## 10. Ordnung halten: Gruppen, Zusammenführen, Zählen

### Gruppen aufräumen

<img src="img/gruppen-ordnen.png" alt="Gruppen aufräumen" width="300" align="right">

*Einkaufen → ⋯ → Gruppen aufräumen* schlägt für alle Artikel eine Warengruppe vor – per Barcode aus Open Food Facts, sonst nach dem Namen. Standardgruppen: Brot & Backwaren, Butter, Fleisch & Wurst, Genuss, Getränke, Haushalt, Konservendosen, Milchprodukte, Obst & Gemüse, Saucen & Gewürze, Tiefkühl, Trockenware.

- Haken prüfen, Gruppe bei Bedarf ändern (eigene Gruppen sind erlaubt).
- **Namen antippen (✎)** benennt den Artikel direkt um – praktisch bei fremdsprachigen Namen aus der Datenbank. Enter übernimmt, Esc verwirft.
- **„N übernehmen“** speichert alles auf einmal. Artikel, die schon passen, werden nur gezählt.

<br clear="right">

### Zusammenführen

Zwei Artikel sind eigentlich dasselbe (passierte Tomaten von Lidl und Aldi)? Lang-Tipp → *Weitere Einstellungen → Zusammenführen*: Bestand, Chargen, Läden, Barcodes, Körbe und Favorit gehen auf den Zielartikel über, der andere wird archiviert. Gedruckte Etiketten des alten Artikels finden den neuen. Über den Verlauf jederzeit rückgängig.

### Bestand zählen

*Einkaufen → ⋯ → Bestand zählen (Inventur):* Bestand je Artikel mit −/+ korrigieren oder per Haken als „stimmt“ bestätigen; „Alles stimmt“ bestätigt den Rest. Bestätigte Artikel tragen danach den grünen Haken-Punkt.

## 11. Etiketten und Einheiten für Unverpacktes

Für Unverpacktes, Eingemachtes, Gefrierbeutel: Lang-Tipp → **Etikett drucken**.

| Klein (50 × 25 mm, Etikettendrucker) | A4-Bogen (2 × 6) |
|---|---|
| <img src="img/etikett-klein.png" alt="Kleines Etikett" width="300"> | <img src="img/etiketten-a4.png" alt="A4-Bogen" width="260"> |

- Format, Anzahl und optional ein Datum („abgefüllt“, bei Nur-Bestand- und Tiefkühl-Artikeln vorgewählt), dann Vorschau und Drucken über den Druckdialog (auch „Als PDF“).
- Der QR-Code enthält nur `NSB:<Artikel-ID>` – keine Daten, nichts geht nach außen.
- **Scannen:** Einkaufen *Scannen* legt den Artikel in den Korb, der Scan-Knopf im Vorrat öffnet ihn, „Neuer Artikel per Barcode“ zeigt ihn als bekannt.

**Einheit:** Pro Artikel optional (Bund, Netz, Laib, Portion, Glas, Beutel … oder frei). Angezeigt auf Kachel, Einkaufsliste und in den Menüs; der Bestand bleibt eine ganze Zahl.

## 12. Mehrere Personen

- **Jeder HA-Benutzer hat seinen eigenen Korb.** „Einkauf beenden“ bucht nur den eigenen Korb.
- Was andere gerade im Korb haben, steht unter **„Im Korb bei anderen“** (mit Name und Menge) und fehlt nicht mehr auf der eigenen Liste – so wird nichts doppelt gekauft. Die Vorrat-Kachel zeigt „im Korb“.
- Scannst du trotzdem einen Artikel, den jemand anderes schon im Korb hat, kommt der Hinweis **„… liegt schon im Korb bei Angelika: 2“** – mit „Trotzdem kaufen“, falls ihr wirklich beide welchen braucht. Das läuft live, ohne Neuladen.
- **Live-Meldung:** Legt jemand anderes während deines Einkaufs etwas in seinen Korb, erscheint kurz „👀 Angelika hat Käse in den Korb gelegt“ (bei mehreren auf einmal „… 3 Artikel …“). Abschalten mit `andere_melden: false` bzw. im Karteneditor.
- **Gemeinsamer Login** (z. B. ein Tablet-Benutzer): `person:` in der Karten-Konfiguration setzen.
- Automationen ohne Benutzer legen in den **gemeinsamen Korb**; den sieht jeder, gebucht wird er von dem, der zuerst beendet.
- Im Verlauf steht, wer was getan hat (`geraet:` in der Karte setzt einen eigenen Namen, z. B. „Küchentablet“).

## 13. Bestand-Karte („Was ist da?“)

<img src="img/bestand-karte.png" alt="Was ist da?" width="320" align="right">

Reine Ansicht zum Kochen: alle Artikel mit Bestand nach Gruppen, mit Suche, Gruppen-Chips, „auch leere“ und „MHD zuerst“. Nichts darin ändert den Bestand – gut für ein zweites Tablet oder die Startseite.

<br clear="right">

## 14. Benachrichtigungen und Automationen

Nachschub verschickt selbst nichts, liefert aber alles für Automationen:

- **Sensoren:** einer je Artikel (Zustand = Bestand; Attribute `soll`, `schwelle`, `fehlt`, `nachkauf`, `favorit`), „Fehlende Artikel“ (Anzahl) und „Ablaufende Artikel“ (Anzahl; Attribut `artikel` mit Name, Datum, `in_tagen`).
- **Actions:** siehe [README](../README.md#automationen), z. B. `get_expiring` für eine tägliche MHD-Warnung, `add_wish` für Sprachassistenten, `consume` für einen Knopf am Kühlschrank.

Beispiel „MHD-Warnung um 8 Uhr“: siehe [README](../README.md#automationen).

In allen Actions, die einen Artikel betreffen (`consume`, `restock`, `set_stock`, `check_stock`, `put_in_basket`, `take_from_basket`, `add_to_list`, `remove_from_list`), kannst du statt der internen `item_id` einfach den **Sensor des Artikels** als `entity_id` angeben – im Automations-Editor per Auswahlliste.

### Verbrauch, wenn ein Gerät fertig ist

Spülmaschinentabs, Waschmittel, Weichspüler, Trocknertücher: Die Geräte melden selbst, wann ein Programm fertig ist – Nachschub zieht dann ab, und bei Erreichen des Schwellwerts steht der Artikel auf dem Zettel.

1. **Artikel anlegen**, z. B. „Spülmaschinentabs“: *Nachkaufen*, **Stück je Packung = 80**, Soll 80, **Schwellwert 20**. Der Haken beim Einkauf bucht dann genau eine Packung (+80).
2. **Blueprint importieren:** [![Blueprint importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FAndyKausG%2FNachschub%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnachschub%2Fverbrauch_bei_geraet.yaml)
3. **Automation daraus anlegen:** Gerät = Zustands-Sensor, Zustände „läuft“ und „fertig“, Artikel (auch mehrere), Menge pro Durchlauf.

| Gerät | Zustands-Sensor | läuft → fertig |
|---|---|---|
| Bosch/Siemens über **Home Connect** (z. B. Siemens SX65ZX00BD) | *Betriebszustand* (`sensor.…_operation_state` bzw. `…_betriebszustand`) | `run` → `finished` |
| Andere | Status-Sensor der Integration (Entwicklerwerkzeuge → Zustände) | je nach Integration, z. B. `on` → `off` |

Nur der **Wechsel** von „läuft“ nach „fertig“ zählt: Ein HA-Neustart oder „nicht verfügbar“ zieht nichts ab. Im Verlauf steht „Spülmaschinentabs −1 · von Spülmaschine“ mit Rückgängig.

**Erinnerung aufs Handy**, wenn die Tabs knapp werden – zusätzlich zum Zettel:

```yaml
triggers:
  - trigger: state
    entity_id: sensor.spulmaschinentabs   # Sensor des Artikels
    attribute: fehlt
    to: true
actions:
  - action: notify.mobile_app_dein_handy
    data:
      message: "Noch {{ states('sensor.spulmaschinentabs') }} Spülmaschinentabs – stehen auf dem Zettel."
```

## 15. Referenz: Barcodes, Symbole, Chargen

<details>
<summary><b>Barcode-Quellen und Datenschutz</b></summary>

Gescannt wird über den nativen Scanner der Home-Assistant-Companion-App. Ohne App klappt die Kamera nur, wenn der Browser `BarcodeDetector` kann und die Seite über HTTPS läuft, sonst gibt man die EAN von Hand ein.

Produktdaten kommen von [Open Food Facts](https://world.openfoodfacts.org); findet es nichts, fragt der HA-Server nacheinander Open Beauty Facts (Drogerie) und Open Products Facts. Dabei geht **nur der Barcode** an diese Dienste, abgefragt vom HA-Server, kostenlos. Ergebnisse werden zwischengespeichert.
</details>

<details>
<summary><b>GS1-Etiketten (Frischetheke)</b></summary>

QR-Codes mit GS1-Link (z. B. `https://kauf.land/t1?01=<EAN>&10=<Charge>` oder `/01/<GTIN>` im Pfad) und PDF417 bzw. Elementstrings (`01<EAN>17<MHD JJMMTT>3103<Gewicht>392n<Preis>`, auch mit Klammern, GTIN-14) tragen eine echte EAN. Nachschub verwendet sie und ignoriert die Charge. Ein enthaltenes MHD setzt der Einkaufsscan direkt; Gewicht und Preis zeigt die Scan-Diagnose.
</details>

<details>
<summary><b>Scan-Diagnose</b></summary>

*Einkaufen → ⋯ → Scan-Diagnose* zeigt die Rohantwort des Scanners (Format, Wert), Länge, Prüfziffer, Präfix, bei Gewichtsware den Artikelteil und die Antwort der Datenbankabfrage – mit Kopieren-Knopf für Fehlerberichte.
</details>

<details>
<summary><b>Eigene Symbole</b></summary>

Neben Emoji gibt es 59 flache, mehrfarbige SVG-Symbole ([Übersicht](symbole-vorschau.png)): Verpackungen (`dose`, `glas`, `tetrapack`, `flasche`, `tuete` …), Lebensmittel (`brot`, `kaese`, `wurst`, `apfel`, `schokolade`, `kaffee` …), Haushalt (`spuelmittel`, `klopapier`, `zahnpasta` …) und beliebte Produktarten (`nussnougat`, `cola`, `limodose`, `bier`, `wein`, `senf`, `mayo`, `muesli`, `toast`, `gummibaer`, `chips`, `chipsrolle`, `kekse`, `tee`, `kapsel`, `pizza`, `fischstaebchen`, `bruehe`, `eis`, `frischkaese`, `tabs`, `taschentuecher`, `deo`, `tierfutter`). Sie sind im Karten-JS eingebettet und brauchen kein Netz.

**Automatische Auswahl:** Beim Anlegen sucht Nachschub im Namen (und in der Kategorie aus Open Food Facts) nach Produktart oder Marke – „Nutella“ → Nuss-Nougat-Glas, „Heinz Ketchup“ → Ketchup, „Haribo“ → Gummibärchen, „Pringles“ → Chipsrolle, „Whiskas“ → Tierfutter. Ohne Treffer gilt das Symbol der Gruppe, sonst 📦. Ein von Hand gewähltes Symbol bleibt immer stehen. Die Piktogramme sind bewusst neutral, ohne Markenlogos.
</details>

<details>
<summary><b>Chargen per Action</b></summary>

`put_in_basket` nimmt `mhd` (ein erneuter Aufruf mit `mhd` ändert das Datum im Korb), `restock` nimmt `mhd` für die neue Charge, `update_item` nimmt `chargen` als Liste `{mhd, menge}`.
</details>

## 16. Fragen und Probleme

**Die Karte sieht nach einem Update noch alt aus.**
Companion App: *Einstellungen → Companion App → Fehlerbehebung → Frontend-Cache zurücksetzen*. Im Browser: neu laden.

**Am Tablet zieht niemand ab, obwohl getippt wird.**
Am Küchentablet bucht nur **Halten** (bis der Ring voll ist). Kurzes Tippen öffnet das Küchen-Menü. Wer direkt tippen will: `tippen: direkt`.

**Ein Artikel taucht nicht mehr auf.**
Pausiert, archiviert oder ein aufgebrauchter Nur-Bestand-Artikel. Per Suche findest du ihn; „Alle Artikel verwalten“ in der Einkaufen-Karte zeigt auch pausierte.

**Der Barcode wird nicht gefunden.**
Nicht jedes Produkt steht in Open Food Facts, und Codes von der Theke (Anfang 2) stehen nie darin. Einmal von Hand anlegen oder einem vorhandenen Artikel zuordnen – danach erkennt Nachschub ihn.

**Etwas wurde falsch gebucht.**
Verlauf „Zuletzt“ öffnen und die Aktion rückgängig machen – das geht auch für einen ganzen Einkauf und fürs Zusammenführen.

**Wo liegen meine Daten?**
Lokal in Home Assistant (`.storage/nachschub.*`) und damit in jeder HA-Sicherung.
