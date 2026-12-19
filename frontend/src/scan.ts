export type ScanResult =
  | { status: "ok"; code: string }
  | { status: "cancelled" }
  | { status: "unavailable" };

export interface ScanOptions {
  title: string;
  description: string;
  alternativeLabel?: string;
}

interface ExternalBus {
  config?: { hasBarCodeScanner?: number | boolean };
  sendMessage(msg: Record<string, unknown>): void;
  addCommandHandler(handler: (msg: any) => boolean | void): void;
}

export interface LastScan {
  at: string;
  via: "app" | "camera";
  raw: string;
}
let last: LastScan | undefined;
const remember = (via: LastScan["via"], raw: unknown) => {
  last = { at: new Date().toISOString(), via, raw: typeof raw === "string" ? raw : JSON.stringify(raw) };
};
/** Raw result of the latest scan (for the diagnosis view). */
export const getLastScan = (): LastScan | undefined => last;

/** What this device offers for scanning (diagnosis). */
export function scanEnv(hass: any) {
  const ext = hass?.auth?.external;
  return {
    externalBus: !!ext && typeof ext.sendMessage === "function",
    hasBarCodeScanner: ext?.config?.hasBarCodeScanner ?? null,
    barcodeDetector: !!(globalThis as any).BarcodeDetector,
  };
}

/** Scan through the Companion App (External Bus), else the camera, else unavailable. */
export async function scanBarcode(hass: any, opts: ScanOptions): Promise<ScanResult> {
  const ext: ExternalBus | undefined = hass?.auth?.external;
  if (ext && typeof ext.sendMessage === "function" && typeof ext.addCommandHandler === "function") {
    const flag = ext.config?.hasBarCodeScanner;
    if (flag !== 0 && flag !== false) return scanViaApp(ext, opts);
  }
  return scanViaCamera();
}

function scanViaApp(ext: ExternalBus, opts: ScanOptions): Promise<ScanResult> {
  return new Promise((resolve) => {
    let done = false;
    ext.addCommandHandler((msg) => {
      if (done) return false;
      if (msg?.command === "bar_code/scan_result" || msg?.command === "bar_code/aborted") remember("app", msg);
      if (msg?.command === "bar_code/scan_result") {
        done = true;
        // The app keeps its scanner open until the frontend closes it.
        ext.sendMessage({ type: "bar_code/close" });
        resolve({ status: "ok", code: String(msg.payload?.rawValue ?? "").trim() });
        return true;
      }
      if (msg?.command === "bar_code/aborted") {
        done = true;
        resolve(
          msg.payload?.reason === "alternative_options"
            ? { status: "unavailable" }
            : { status: "cancelled" },
        );
        return true;
      }
      return false;
    });
    ext.sendMessage({
      type: "bar_code/scan",
      payload: {
        title: opts.title,
        description: opts.description,
        ...(opts.alternativeLabel ? { alternative_option_label: opts.alternativeLabel } : {}),
      },
    });
  });
}

/** Camera scan with the native BarcodeDetector (HTTPS only). No fallback library. */
async function scanViaCamera(): Promise<ScanResult> {
  const Detector = (globalThis as any).BarcodeDetector;
  if (!Detector || !navigator?.mediaDevices?.getUserMedia) return { status: "unavailable" };
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const detector = new Detector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] });
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const video = document.createElement("video");
  video.style.cssText = "flex:1;min-height:0;object-fit:cover";
  video.setAttribute("playsinline", "");
  video.srcObject = stream;
  const cancel = document.createElement("button");
  cancel.textContent = "✕";
  cancel.style.cssText = "padding:18px;font-size:20px";
  overlay.append(video, cancel);
  document.body.appendChild(overlay);
  await video.play().catch(() => undefined);
  return new Promise<ScanResult>((resolve) => {
    let stopped = false;
    const finish = (r: ScanResult) => {
      if (stopped) return;
      stopped = true;
      stream.getTracks().forEach((t) => t.stop());
      overlay.remove();
      resolve(r);
    };
    cancel.onclick = () => finish({ status: "cancelled" });
    const tick = async () => {
      if (stopped) return;
      try {
        const found = await detector.detect(video);
        if (found.length) {
          remember("camera", { rawValue: found[0].rawValue, format: found[0].format });
          return finish({ status: "ok", code: String(found[0].rawValue).trim() });
        }
      } catch {
        /* keep trying */
      }
      setTimeout(tick, 300);
    };
    void tick();
  });
}
