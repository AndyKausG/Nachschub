<p align="center">
  <img src="docs/img/vorrat-tablet.png" alt="Vorrat-Karte auf dem Küchentablet" width="760">
</p>

<h1 align="center">Nachschub</h1>

<p align="center">
  <b>Vorrat und Einkaufsliste für Home Assistant, die sich beim Benutzen selbst pflegen.</b><br>
  Halten = 1 geöffnet · Auf den Zettel · Haken = gekauft · „Einkauf beenden“ = wieder da
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-41BDF5.svg" alt="HACS Custom"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2026.3%2B-03A9F4.svg" alt="Home Assistant 2026.3+">
  <img src="https://img.shields.io/badge/Version-0.6.0-1f8a4c.svg" alt="Version 0.6.0">
  <img src="https://img.shields.io/badge/Lizenz-MIT-lightgrey.svg" alt="MIT">
</p>

<p align="center">
  <a href="docs/anleitung.md"><b>📖 Anleitung</b></a> ·
  <a href="#installation">Installation</a> ·
  <a href="#karten">Karten</a> ·
  <a href="#automationen">Automationen</a> ·
  <a href="#entwicklung">Entwicklung</a>
</p>

---

Nachschub ersetzt die geteilte Einkaufsliste durch einen Vorrat, der sich nebenbei aktuell hält: Wer etwas aus dem Schrank öffnet, hält die Kachel kurz gedrückt. Was knapp wird, steht automatisch auf dem Einkaufszettel am Handy. Im Laden wandert es per Haken (oder Barcode) in den Korb, zuhause bucht „Einkauf beenden“ alles zurück in den Bestand. Der Bestand ist absichtlich nur ungefähr: Der nächste Einkauf korrigiert ihn.

*English: Home Assistant integration for staple items that maintains itself while you use it — hold = opened one, check = bought. The UI is German and English.*

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/img/einkaufen-korb.png" alt="Einkaufen am Handy" width="250"><br><sub><b>Einkaufen</b> am Handy: Liste, Wünsche, Korb je Person</sub></td>
    <td align="center" width="33%"><img src="docs/img/ist-das-dein-artikel.png" alt="Ist das dein Artikel?" width="250"><br><sub><b>Barcode scannen</b>: auch fremde Barcodes werden zugeordnet</sub></td>
    <td align="center" width="33%"><img src="docs/img/mhd-karte.png" alt="Haltbarkeit" width="250"><br><sub><b>Haltbarkeit</b>: was bald abläuft, je Charge</sub></td>
  </tr>
</table>

## Was Nachschub kann

| | |
|---|---|
| 🧺 **Vorrat** | Kacheln mit Symbol oder Foto, Halten = 1 geöffnet (kindersicher), Küchen-Menü, „Auf den Zettel“ für jemanden, Zettel-Ansicht ohne Tastatur, Filter, Suche, Scan |
| 🛒 **Einkaufen** | Automatische Liste aus allem, was unter den Schwellwert fällt; Laden-Filter, Mengen, Fortschritt, „Einkauf beenden“ mit Rückgängig |
| 👥 **Korb je Person** | Jeder sieht, was die anderen schon im Korb haben – nichts wird doppelt gekauft |
| 📷 **Barcodes** | Anlegen per Scan mit Daten aus Open Food Facts; im Laden abhaken per Scan; „Ist das dein Artikel?“ für andere Marken |
| 📝 **Auf den Zettel** | Vorhandene Artikel mit Menge und „für wen“ vormerken, ohne den Bestand zu verfälschen; „diesmal nicht“ für knappe Artikel |
| 💭 **Wünsche** | „3x Schokolade“ auf den Zettel, auch wenn es noch kein Artikel ist |
| 📅 **MHD** | Haltbarkeit je Einkauf (Charge), entnommen wird das Älteste zuerst, eigene Karte und Sensor für Benachrichtigungen |
| 🏷️ **Etiketten** | QR-Etiketten für Unverpacktes, Eingemachtes und Gefrierbeutel |
| 🖼️ **Symbole** | 59 eigene Piktogramme (Dose, Nuss-Nougat-Glas, Cola, Chips …), beim Anlegen automatisch nach Name oder Marke gewählt |
| ⭐ **Favoriten** | Häufig genutzte Artikel als eigener Filter, ideal fürs Wandtablet |
| 🧊 **Nur Bestand / Einmal kaufen** | Eingefrorenes, Selbstgemachtes: mit Bestand und MHD, aber nie auf der Einkaufsliste – oder einmal kaufen, danach nur Bestand |
| 🍽️ **Geräte** | Spülmaschine oder Waschmaschine fertig → Tabs automatisch −1 (Blueprint, z. B. Home Connect) |
| 🔁 **Rückgängig** | Jede Aktion ist umkehrbar, nichts wird gelöscht (nur pausiert oder archiviert) |

Alles läuft lokal in Home Assistant. Nach außen geht nur der gescannte Barcode an Open Food Facts (bzw. Open Beauty/Products Facts), sonst nichts.

## Installation

1. **HACS** → Integrationen → ⋮ → *Benutzerdefinierte Repositories* → `https://github.com/AndyKausG/Nachschub`, Kategorie *Integration*.
2. „Nachschub“ installieren und Home Assistant neu starten.
3. *Einstellungen → Geräte & Dienste → Integration hinzufügen* → „Nachschub“.

Die Karten lädt die Integration selbst, eine Dashboard-Ressource ist nicht nötig. Weiter geht's mit den [ersten Schritten in der Anleitung](docs/anleitung.md#1-erste-schritte).

<details>
<summary><b>Update und Sicherung</b></summary>

1. **Vorher eine Sicherung anlegen** (*Einstellungen → System → Sicherungen*). Die Daten liegen in `.storage/nachschub.catalog`, `nachschub.log` und `nachschub.photos`.
2. HACS → Nachschub → *Aktualisieren*, Home Assistant neu starten.
3. Companion App: *Einstellungen → Companion App → Fehlerbehebung → Frontend-Cache zurücksetzen*, falls noch die alte Karte erscheint.

Was sich je Version ändert, steht im [CHANGELOG](CHANGELOG.md) – vor allem die Abschnitte **Daten** und **Geändert**. Das Datenformat ist versioniert (derzeit Version 3) und wird beim ersten Start nach einem Update automatisch migriert. Ein **Downgrade** lädt neuere Daten absichtlich nicht (Fehler im Log statt stillem Datenverlust) – dann die Sicherung von vor dem Update zurückspielen. Der Verlauf behält 90 Tage, mindestens die letzten 200 Einträge.
</details>

## Karten

Vier Karten, alle folgen dem Home-Assistant-Theme (hell/dunkel). Ausführlich in der [Anleitung](docs/anleitung.md).

### Vorrat – Küche, Wandtablet

```yaml
type: custom:nachschub-vorrat-card
geraet: Küchentablet
favoriten: true
kacheln: fuellstand
```

| Option | Standard | Bedeutung |
|---|---|---|
| `geraet` | HA-Benutzer | Name im Verlauf („von Küchentablet“) |
| `spalten` | automatisch | Kacheln je Zeile (schmale Karten: max. 3 bzw. 4) |
| `tippen` | `halten` | `halten`: Kachel halten = 1 geöffnet, Tippen = Küchen-Menü (kindersicher). `direkt`: Tippen = 1 geöffnet, Halten = Menü (Handy) |
| `favoriten` | `false` | Startet im Filter „★ Favoriten“ und kehrt nach einer Minute ohne Bedienung dorthin zurück |
| `kacheln` | `klassisch` | Aussehen der Kacheln: `klassisch`, `fuellstand`, `vollbild`, `ring`, `liste` |
| `filter` | `chips` | `chips` (eine Zeile), `seitenleiste` (links, Querformat; am Handy Umschalter), `umschalter` (Alle \| ★ \| MHD + Gruppe ▾) |
| `gruppiert` | `false` | „Alle“ zeigt je Gruppe einen Abschnitt mit Überschrift |
| `kacheln_wachsen` | `false` | Filter mit wenigen Artikeln: Kacheln bis 1/3 der Höhe statt Größe wie unter „Alle“ |

Alle Optionen lassen sich auch im **visuellen Editor** setzen (Dashboard bearbeiten → Karte ✏️), ohne YAML – das gilt für alle vier Karten. Die früheren Optionen `sperre`, `sperre_sekunden`, `bearbeiten_sekunden`, `statusleiste` und `einkaufen_pfad` gibt es nicht mehr; `sperre: false` wirkt wie `tippen: direkt`.

<details>
<summary><b>Aussehen: Kacheln und Layout</b></summary>

| `kacheln: fuellstand` | `kacheln: ring` |
|---|---|
| ![Füllstand](docs/img/kacheln-fuellstand.png) | ![Ring](docs/img/kacheln-ring.png) |
| `kacheln: vollbild` | `kacheln: liste` |
| ![Vollbild](docs/img/kacheln-vollbild.png) | ![Liste](docs/img/kacheln-liste.png) |
| `filter: seitenleiste` | `filter: umschalter` |
| ![Seitenleiste](docs/img/layout-seitenleiste.png) | ![Umschalter](docs/img/layout-umschalter.png) |
| `gruppiert: true` | |
| ![Gruppiert](docs/img/layout-gruppiert.png) | |

Empfehlung Wandtablet quer: `kacheln: fuellstand`, `filter: umschalter`.
</details>

### Einkaufen – Handy

```yaml
type: custom:nachschub-einkaufen-card
geraet: Handy
```

| Option | Standard | Bedeutung |
|---|---|---|
| `geraet` | HA-Benutzer | Name im Verlauf |
| `person` | angemeldeter Benutzer | Wessen Korb – nur nötig, wenn sich mehrere Personen einen HA-Login teilen. Auch: wessen Standort für die Laden-Zonen |
| `laden_zonen` | – | Laden → Zone(n), wenn die Namen nicht passen oder es mehrere Filialen gibt, z. B. `{Kaufland: [zone.kaufland_nord, zone.kaufland_city], Metzger: zone.metzgerei_mayer}` |
| `zonen` | `true` | `false` = Laden nie automatisch nach Standort wählen |
| `andere_melden` | `true` | Kurze Meldung, wenn jemand anderes gerade etwas in seinen Korb legt („👀 Angelika hat Käse in den Korb gelegt“); `false` = aus |

**Laden per Standort:** Stehst du in der Zone eines Ladens, wählt die Karte ihn vor (📍 am Chip). Zone und Laden passen automatisch, wenn der Zonenname mit dem Ladennamen beginnt („Kaufland Nord“ → Kaufland), sonst über `laden_zonen`.

### Haltbarkeit (MHD)

```yaml
type: custom:nachschub-mhd-card
tage: 7
```

| Option | Standard | Bedeutung |
|---|---|---|
| `tage` | `7` | Nur Chargen, die innerhalb dieser Tage ablaufen |
| `leer_anzeigen` | `false` | Karte auch zeigen, wenn nichts abläuft (sonst unsichtbar) |
| `gruppen` | alle | Nur diese Gruppen, z. B. `[Tiefkühl]` für eine eigene Truhen-Karte |
| `titel` | „Haltbarkeit“ | Eigene Überschrift, z. B. „Tiefkühl“ |

Mehrere MHD-Karten nebeneinander sind möglich, z. B. „Kühlschrank“ (`tage: 7`, Gruppen Kühl, Milchprodukte) und „Tiefkühl“ (`tage: 60`, Gruppe Tiefkühl).

### Bestand – „Was ist da?“

Reine Ansicht zum Kochen, ändert nichts.

```yaml
type: custom:nachschub-bestand-card
```

| Option | Standard | Bedeutung |
|---|---|---|
| `auch_leere` | `false` | Leere Artikel von Anfang an zeigen |
| `titel` | „Was ist da?“ | Eigene Überschrift |

## Automationen

**Entitäten:** ein Sensor je Artikel (Zustand = Bestand; Attribute `soll`, `schwelle`, `fehlt`, `nachkauf`, `favorit`), dazu „Fehlende Artikel“ und „Ablaufende Artikel“ (Attribut `artikel` mit Name, Datum, `in_tagen`). Die MHD-Warnschwelle (Standard 3 Tage) stellst du unter *Geräte & Dienste → Nachschub → Konfigurieren* ein.

<details>
<summary><b>Actions</b> (<code>nachschub.*</code>)</summary>

| Action | Wirkung |
|---|---|
| `consume` | Bestand verringern (Standard 1). Artikel per `item_id` **oder** `entity_id` (Sensor des Artikels) – gilt für alle Artikel-Actions |
| `restock` | Auffüllen: Bestand auf Soll (Mehrfachpackung: +1 Packung) oder auf `menge`; optional `mhd` für die neue Charge |
| `set_stock` | Bestand setzen |
| `check_stock` | Zählung: Bestand stimmt, als geprüft markieren |
| `get_stock` | Bestand und Fehlliste zurückgeben |
| `add_item` / `update_item` | Artikel anlegen / ändern (auch Status, `einheit`, `favorit`, `nachkauf`, `einmal`, `chargen`) |
| `add_ean` | Einem Artikel einen weiteren Barcode zuordnen |
| `merge_items` | Gleichwertige Artikel zusammenführen (rückgängig machbar) |
| `put_in_basket` / `take_from_basket` | In den Korb / aus dem Korb (optional `person`, `mhd`) |
| `finish_shopping` | Eigenen (und gemeinsamen) Korb in den Bestand buchen |
| `add_wish` / `remove_wish` | Wunsch auf den Einkaufszettel / erledigen – z. B. per Sprachassistent |
| `add_to_list` / `remove_from_list` | Vorhandenen Artikel auf den Zettel (Menge, `person`; Bestand bleibt) / herunternehmen (knappe Artikel: „diesmal nicht“) |
| `get_expiring` | Artikel, deren MHD bald abläuft (optional `tage`) |
| `undo` | Eine Aktion zurücknehmen (ohne ID: die letzte) |
</details>

<details>
<summary><b>Beispiel: tägliche MHD-Warnung aufs Handy</b></summary>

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
</details>

<details>
<summary><b>Beispiel: Spülmaschine fertig → 1 Tab weniger</b> (Blueprint)</summary>

Artikel „Spülmaschinentabs“ mit *Stück je Packung* 80, Soll 80, Schwellwert 20 anlegen, dann den Blueprint importieren:

[![Blueprint importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FAndyKausG%2FNachschub%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fnachschub%2Fverbrauch_bei_geraet.yaml)

Bosch/Siemens (Home Connect): Gerät = Sensor *Betriebszustand*, `run` → `finished`. Geht genauso für Waschmaschine (Waschmittel + Weichspüler als zwei Artikel) oder Trockner. Ohne Blueprint:

```yaml
triggers:
  - trigger: state
    entity_id: sensor.spulmaschine_betriebszustand
    from: run
    to: finished
actions:
  - action: nachschub.consume
    data:
      entity_id: sensor.spulmaschinentabs   # Sensor des Artikels statt item_id
      quelle: Spülmaschine
```
</details>

<details>
<summary><b>Beispiel: Wunsch per Sprachassistent</b></summary>

```yaml
action: nachschub.add_wish
data:
  text: Schokolade
  menge: 3
```
</details>

## Entwicklung

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements_test.txt
pytest
```

```bash
cd frontend && npm install && npm test && npm run build
```

Der Build schreibt `custom_components/nachschub/frontend/nachschub-cards.js`; die Datei ist eingecheckt, damit HACS ohne Build installiert. Browser-Abnahme gegen eine Fake-Instanz: `python3 -I -m http.server 8765` im Repo-Root, dann `node frontend/e2e/run.cjs` (Playwright). Die Demo läuft unter `http://localhost:8765/frontend/demo/index.html` (Parameter z. B. `?card=einkaufen&dark=1`).

Änderungen je Version: [CHANGELOG.md](CHANGELOG.md). Arbeitsweise, Prüfschritte und Release-Ablauf für Entwicklungssitzungen: [CLAUDE.md](CLAUDE.md).

Weitere Unterlagen: Entwurf `docs/design/`, Pläne `docs/superpowers/plans/`, Belege `docs/belege.md`, Abnahme `docs/abnahme.md`, Ideen `docs/ideen.md`.

---

<sub>Produktdaten: <a href="https://world.openfoodfacts.org">Open Food Facts</a> (ODbL). Lizenz: MIT.</sub>
