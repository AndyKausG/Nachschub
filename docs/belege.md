# Belege (Task 0)

Geprüft gegen die installierte HA-Quelle (`homeassistant 2026.2.3`, neueste auf PyPI in dieser Umgebung).

| Punkt | Ergebnis |
|---|---|
| `helpers.storage.Store(hass, version, key, ...)` | vorhanden; `async_load`, `async_save`, `async_delay_save(data_func, delay)`. Plan: `async_save` für jede Änderung. |
| Karten-JS laden | `hass.http.async_register_static_paths` (Doku) + `homeassistant.components.frontend.add_extra_js_url(hass, url, es5=False)` vorhanden; `remove_extra_js_url` für Unload. Kein manueller Lovelace-Resource-Eintrag nötig. |
| Websocket-Schema | In 2026.2.3 `voluptuous`. Die aktuelle Entwicklerdoku zeigt `probatio`: Import mit Rückfall (`try probatio, except ImportError voluptuous`), in CI gegen latest prüfen. |
| `brand/` | Icons liegen unter `custom_components/nachschub/brand/` (`icon.png`, `icon@2x.png`, `logo.png`). Erkennung erst ab HA 2026.3: auf Testinstanz prüfen. |
| Barcode (External Bus) | Doku belegt `bar_code/scan` (title, description, alternative_option_label) und `bar_code/notify`. Antwortnachricht noch offen: in Task 12 klären. |
| Open Food Facts | In dieser Umgebung nicht erreichbar (Host nicht freigegeben); API-Details in Task 12 aus der Dokumentation ableiten, Tests mocken. |

## Barcode (Task 12)

- Companion-App-Scanner: Entwicklerdoku belegt `bar_code/scan` (Payload `title`, `description`, `alternative_option_label`), Antwort `bar_code/scan_result` (`rawValue`, `format`) und `bar_code/aborted` (`reason`: `canceled` | `alternative_options`). Umsetzung: `frontend/src/scan.ts`.
- Nicht belegt, im iPhone-Test prüfen: `hass.auth.external.sendMessage` / `addCommandHandler` (Frontend-Interna) und das Flag `config.hasBarCodeScanner`. Fehlt das Flag, wird der Scan trotzdem versucht.
- Browser-Kamera: nur native `BarcodeDetector` (nur HTTPS); iOS-Safari hat ihn nicht. Kein zxing-Fallback (Entscheidung, siehe Ledger); Rückfall ist die manuelle EAN-Eingabe.
- Open Food Facts: `GET https://world.openfoodfacts.org/api/v2/product/{ean}.json?fields=product_name,brands,quantity`; `status: 1` = gefunden, `status: 0` = unbekannt; User-Agent-Format `AppName - Plattform - Version - URL - scan` (Doku-Empfehlung). In dieser Umgebung nicht erreichbar, Tests mocken die Antwort.
