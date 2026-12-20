import { describe, expect, it, vi } from "vitest";
import { extractGtin, getLastScan, parseGs1, scanBarcode, scanEnv } from "../src/scan";

function appHass(flag?: number) {
  const handlers: Array<(m: any) => boolean | void> = [];
  const external = {
    config: flag === undefined ? {} : { hasBarCodeScanner: flag },
    sendMessage: vi.fn(),
    addCommandHandler: vi.fn((h) => handlers.push(h)),
  };
  return { hass: { auth: { external } } as any, external, emit: (m: any) => handlers.forEach((h) => h(m)) };
}
const opts = { title: "Scan", description: "Barcode", alternativeLabel: "Manuell" };

describe("scanBarcode", () => {
  it("uses the companion app external bus and returns the raw value", async () => {
    const { hass, external, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    expect(external.sendMessage).toHaveBeenCalledWith({
      type: "bar_code/scan",
      payload: { title: "Scan", description: "Barcode", alternative_option_label: "Manuell" },
    });
    emit({ command: "bar_code/scan_result", payload: { rawValue: " 4012345678901 ", format: "ean_13" } });
    expect(await p).toEqual({ status: "ok", code: "4012345678901" });
    expect(external.sendMessage).toHaveBeenLastCalledWith({ type: "bar_code/close" });
  });

  it("remembers the raw scanner message for the diagnosis", async () => {
    const { hass, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    emit({ command: "bar_code/scan_result", payload: { rawValue: "2244448007407", format: "ean_13" } });
    await p;
    const last = getLastScan()!;
    expect(last.via).toBe("app");
    expect(JSON.parse(last.raw).payload.format).toBe("ean_13");
    expect(scanEnv(hass)).toMatchObject({ externalBus: true, hasBarCodeScanner: 1 });
  });

  it("unwraps a GS1 Digital Link QR code (Kaufland meat label) to the EAN", async () => {
    const { hass, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    const url = "https://kauf.land/t1?01=4306528140072&10=0057642242#f";
    emit({ command: "bar_code/scan_result", payload: { rawValue: url, format: "qr_code" } });
    expect(await p).toMatchObject({ status: "ok", code: "4306528140072", raw: url });
  });

  it("parseGs1: Kaufland PDF417 element string (EAN, best-before, weight, price)", async () => {
    const raw = "010430652814007217261229310300033239220696";
    expect(parseGs1(raw)).toEqual({ gtin: "4306528140072", mhd: "2026-12-29", kg: 0.332, preis: 6.96 });
    const { hass, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    emit({ command: "bar_code/scan_result", payload: { rawValue: raw, format: "pdf417" } });
    const res: any = await p;
    expect(res.code).toBe("4306528140072");
    expect(res.gs1.mhd).toBe("2026-12-29");
  });

  it("parseGs1: day 00 = last day of month, link with best-before", () => {
    expect(parseGs1("(01)04306528140072(15)270200")?.mhd).toBe("2027-02-28");
    expect(parseGs1("https://x.example/?01=4306528140072&15=261231&10=A1")).toMatchObject({ mhd: "2026-12-31", charge: "A1" });
  });

  it("parseGs1: batch before best-before with FNC1 separator, symbology identifier", () => {
    const gs = "\x1d";
    expect(parseGs1(`010430652814007210L123${gs}17270115`)).toEqual({
      gtin: "4306528140072", charge: "L123", mhd: "2027-01-15",
    });
    expect(parseGs1(`]C1010430652814007217270115`)?.mhd).toBe("2027-01-15");
    expect(parseGs1(`${gs}01043065281400723922600${gs}17270115`)).toMatchObject({ preis: 6, mhd: "2027-01-15" });
  });

  it("parseGs1: best-before in a Digital Link path", () => {
    expect(parseGs1("https://id.gs1.org/01/04306528140072/10/AB/17/270301")).toMatchObject({
      gtin: "4306528140072", charge: "AB", mhd: "2027-03-01",
    });
  });

  it("extractGtin: link forms, element strings, GTIN-14, rejects garbage", () => {
    expect(extractGtin("https://kauf.land/t1?01=4306528140072&10=0057642242#f")).toBe("4306528140072");
    expect(extractGtin("https://id.gs1.org/01/04306528140072/10/ABC")).toBe("4306528140072");
    expect(extractGtin("(01)04306528140072(10)X1")).toBe("4306528140072");
    expect(extractGtin("0104306528140072")).toBe("4306528140072");
    expect(extractGtin("4306528140072")).toBeNull(); // plain digits stay as they are
    expect(extractGtin("https://example.com/?01=4306528140079")).toBeNull(); // bad check digit
    expect(extractGtin("hello")).toBeNull();
  });

  it("does not send close when the user cancelled (app already closed)", async () => {
    const { hass, external, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    emit({ command: "bar_code/aborted", payload: { reason: "canceled" } });
    await p;
    expect(external.sendMessage).toHaveBeenCalledTimes(1);
  });

  it("canceled -> cancelled, alternative_options -> unavailable (manual entry)", async () => {
    const a = appHass(1);
    const pa = scanBarcode(a.hass, opts);
    a.emit({ command: "bar_code/aborted", payload: { reason: "canceled" } });
    expect(await pa).toEqual({ status: "cancelled" });
    const b = appHass(1);
    const pb = scanBarcode(b.hass, opts);
    b.emit({ command: "bar_code/aborted", payload: { reason: "alternative_options" } });
    expect(await pb).toEqual({ status: "unavailable" });
  });

  it("ignores unrelated app messages", async () => {
    const { hass, emit } = appHass(1);
    const p = scanBarcode(hass, opts);
    emit({ command: "other", payload: {} });
    emit({ command: "bar_code/scan_result", payload: { rawValue: "96385074", format: "ean_8" } });
    expect(await p).toEqual({ status: "ok", code: "96385074" });
  });

  it("app without scanner flag -> unavailable without sending", async () => {
    const { hass, external } = appHass(0);
    expect(await scanBarcode(hass, opts)).toEqual({ status: "unavailable" });
    expect(external.sendMessage).not.toHaveBeenCalled();
  });

  it("no app and no BarcodeDetector -> unavailable", async () => {
    expect(await scanBarcode({} as any, opts)).toEqual({ status: "unavailable" });
  });
});
