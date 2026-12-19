import { describe, expect, it, vi } from "vitest";
import { getLastScan, scanBarcode, scanEnv } from "../src/scan";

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
