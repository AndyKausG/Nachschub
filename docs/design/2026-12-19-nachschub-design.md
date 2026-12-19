# Nachschub – Entwurf erste Version

Stand: 2026-12-19. Status: zur Freigabe.

## Zweck

Home-Assistant-Integration für Dauerartikel, die sich beim Benutzen selbst pflegt und die geteilte Einkaufsliste ersetzt: **Tippen = 1 entnommen, Haken = gekauft.** Der Bestand ist absichtlich nur ungefähr; der nächste Einkauf korrigiert ihn. Das Normale liegt auf der Oberfläche, Seltenes hinter dem Lang-Tipp. Rückgängig statt Rückfragen.

Größtes Risiko ist die Nutzungsdisziplin. Deshalb geht die erste Ausbaustufe früh in den Alltagstest.

## Ziele, Nicht-Ziele

Ziele: Tablet in der Küche (Vorrat) und Handy beim Einkauf (Einkaufen), Pflege vollständig in der Oberfläche, später öffentlich über HACS.

Nicht-Ziele: exakte Bestandsführung, Chargen, Preise, Offline-Betrieb, Rollenverwaltung, Sprachsteuerung.

Gescheitert, wenn: die Pflege Arbeit macht, oder ein versehentlicher Tipp unbemerkt bleibt.

## Ansätze

| Ansatz | Dafür | Dagegen |
|---|---|---|
| **A: eigene Karten (gewählt)** | Bedienung wie in den Mockups, mit anderen Karten kombinierbar | eigenes Frontend |
| B: eigene Seite in der Seitenleiste | volle Layout-Kontrolle | nicht kombinierbar, eigene Navigation |
| C: nur Standard-Entitäten und To-do-Liste | kaum Frontend | Sperrzeit, Lang-Tipp-Menü, Verlauf nicht wie entworfen |

Ein vorgeschalteter Prototyp mit HA-Bordmitteln wurde verworfen.

## Ausbaustufen

**Stufe 1 (Alltagstest):** Katalog-Pflege in der Oberfläche, Artikel anlegen per Barcode-Scan (Companion-App-Scanner, Daten von Open Food Facts, EAN als optionales Feld; Läden/MHD/Packungsgröße bleiben später), Karten Vorrat und Einkaufen, Lang-Tipp-Menü, Rückgängig und Verlauf, Tipp-Log, Gruppen, DE und EN.

**Stufe 2:** Einmalartikel mit Siri-Kurzbefehl (erst danach kann die alte Liste weg), Foto je Artikel, Zählmodus, FR.

**Später:** Läden, MHD, Laden-Reihenfolge, Vorschläge aus dem Log, Tandoor, „Display sperren“.

## Aufbau

Domain `nachschub`, ein Konfigurationseintrag über Config Flow, Mindestversion Home Assistant 2026.3 (wegen `brand/`-Ordner).

```
custom_components/nachschub/   Python: Katalog, Actions, Websocket, Sensoren, translations/, brand/
  frontend/                    gebautes Karten-JS
frontend/                      TypeScript + Lit, Tests
tests/                         pytest
hacs.json, README.md
```

### Daten

Zwei Speicher im HA-Storage:

- **Katalog:** je Artikel `id`, `name`, `symbol` (Emoji oder `mdi:`-Icon), `gruppe` (freier Text, optional), `ean` (optional), `soll` (≥ 1), `bestand` (≥ 0), `schwelle` (Standard 0), `status` (`aktiv`, `pausiert`, `archiviert`).
- **Log:** je Aktion `id`, Zeit, Artikel, Art, Bestand vorher und nachher, Quelle (Gerät oder Benutzer), `rueckgaengig`. Wird nicht gekürzt, er ist die Basis für spätere Vorschläge.

Nachkaufen = `status == aktiv` und `bestand <= schwelle`. Die Einkaufsliste wird daraus abgeleitet und nie gespeichert.

### Actions

| Action | Wirkung |
|---|---|
| `nachschub.consume` | Bestand − `menge` (Standard 1), nie unter 0 |
| `nachschub.restock` | Bestand = Soll, oder eine abweichende `menge` (Soll bleibt) |
| `nachschub.set_stock` | Bestand setzen |
| `nachschub.undo` | eine Log-Aktion zurücknehmen (Standard: letzte) |
| `nachschub.get_stock` | Antwort mit Bestand und Fehlliste |
| `nachschub.add_item`, `nachschub.update_item` | Katalog pflegen, auch Status |
| `nachschub.finish_shopping` | „Im Korb“ leeren (Zeitpunkt wird gespeichert) |

Die Namen sind englisch, wie in öffentlichen Integrationen üblich; in der Oberfläche sind sie übersetzt. Kacheln und Listen sind nach Gruppe, dann Name sortiert.

`undo` rechnet die Differenz der Aktion zurück (nie unter 0). Für die letzte Aktion ist das der Vorwert; bei älteren bleiben spätere Aktionen erhalten. Eine Aktion lässt sich nur einmal zurücknehmen.

Nichts wird gelöscht, nur pausiert oder archiviert.

### Entitäten

- `sensor` je aktivem Artikel: Zustand = Bestand; Attribute Soll, Schwelle, fehlt.
- `sensor` „Fehlende Artikel“: Anzahl.

Die Karten lesen nicht die Sensoren, sondern abonnieren einen Websocket-Befehl (`nachschub/subscribe`), der Katalog und die letzten 5 Aktionen liefert. So bleiben alle Geräte synchron.

### Karten

`custom:nachschub-vorrat-card`

- Raster mit Symbol, Name, `Ist / Soll`, Balken; grün vorhanden, rot leer; oben „N fehlen“ und Gruppenfilter.
- Tablet: 6 Spalten im Querformat, ohne Scrollen bei 12 Artikeln; bei mehr werden die Kacheln kleiner bis zur Mindestgröße, danach wird gescrollt.
- Tippen = 1 entnommen, Kachel pulsiert. Sperrzeit 1,5 s je Kachel in der Karte, Anzeige „gezählt“.
- Lang-Tipp (600 ms): Bestand setzen, Mehrere entnommen, Sollmenge, Schwellwert, Gruppe, Name/Symbol, Pausieren, Archivieren. Wischen löst nichts aus.
- Rückgängig-Leiste 5 s, Verlauf „Zuletzt“ mit je einem Rückgängig.

`custom:nachschub-einkaufen-card`

- Listen „Fehlt“ und „Im Korb“. Haken = `restock`, der Artikel wandert nach „Im Korb“, Tipp darauf nimmt zurück. „Einkauf beenden“ leert „Im Korb“.
- „Im Korb“ sind die nicht zurückgenommenen Käufe seit dem letzten „Einkauf beenden“, für alle Geräte gleich.
- Lang-Tipp: abweichende Kaufmenge.
- Kopfmenü: Artikel anlegen, alle Artikel (auch pausierte und archivierte).

Die Integration liefert das Karten-JS selbst aus und registriert es; keine manuelle Ressource. Die Gerätebezeichnung im Verlauf ist der HA-Benutzer, je Karte überschreibbar (`geraet:`).

### Fehlerfälle

- Keine Verbindung: Karte zeigt das deutlich und nimmt keine Tipps an (keine Warteschlange).
- Action scheitert: Meldung in der Karte, Anzeige folgt dem Stand des Servers.
- Unbekannter oder nicht aktiver Artikel: Action bricht mit übersetzter Fehlermeldung ab.

## Tests und Abnahme

pytest (`pytest-homeassistant-custom-component`) für Speicher, Actions, Undo, Websocket; Vitest für Sperrzeit, Lang-Tipp, Wischen.

1. Tipp auf Vorrat-Kachel: Bestand −1; zweiter Tipp innerhalb 1,5 s zählt nicht.
2. Rückgängig (Leiste und Verlauf) stellt den Wert wieder her.
3. „Fehlt“ enthält genau die aktiven Artikel mit Bestand ≤ Schwelle; Haken setzt Bestand = Soll.
4. Lang-Tipp ändert den Bestand und pausiert; pausiert erscheint in keiner der beiden Listen.
5. Jede Änderung steht mit Zeitstempel im Log.
6. Artikel lassen sich ohne YAML anlegen und ändern.
7. Ein Neustart von HA verliert nichts.

## Randbedingungen

- Keine Secrets und keine privaten Daten im Repo.
- Änderungen an einer produktiven HA-Instanz nur nach Rückfrage.

## Offen

- Testinstanz, HA-Version und HACS auf dem Zielsystem.
- Zugriff von unterwegs (Nabu Casa oder VPN); ohne ihn ist „Einkaufen“ im Laden nicht nutzbar.
- Lizenz (Vorschlag: MIT).
- Im Umsetzungsplan zu belegen: Speicher-Helfer und automatisches Laden des Karten-JS (in der Entwicklerdoku nicht bestätigt).
