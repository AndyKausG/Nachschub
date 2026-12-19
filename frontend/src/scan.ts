import { isValidEan } from "./format";

export type ScanResult =
  | { status: "ok"; code: string; raw?: string; gs1?: Gs1 }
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

export interface Gs1 {
  gtin: string;
  /** best-before / use-by date, ISO yyyy-mm-dd (AI 15 or 17) */
  mhd?: string;
  /** net weight in kg (AI 310n) */
  kg?: number;
  /** price payable (AI 392n) */
  preis?: number;
  charge?: string;
}

/** YYMMDD → ISO date; day 00 means the last day of the month. */
function gs1Date(v: string): string | undefined {
  if (!/^\d{6}$/.test(v)) return undefined;
  const y = 2000 + Number(v.slice(0, 2));
  const m = Number(v.slice(2, 4));
  let d = Number(v.slice(4, 6));
  if (m < 1 || m > 12) return undefined;
  if (d === 0) d = new Date(y, m, 0).getDate();
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

const dec = (digits: string, n: number) => Number(digits) / 10 ** n;

/** Element string without separators: fixed-length AIs, then price (AI 392n) as the tail. */
function parseElements(s: string): Partial<Gs1> & { gtin?: string } {
  const out: Partial<Gs1> & { gtin?: string } = {};
  let p = 0;
  while (p < s.length) {
    const ai2 = s.slice(p, p + 2);
    const ai4 = s.slice(p, p + 4);
    if (ai2 === "01" || ai2 === "02") {
      out.gtin ??= s.slice(p + 2, p + 16);
      p += 16;
    } else if (ai2 === "15" || ai2 === "17" || ai2 === "11" || ai2 === "13") {
      const d = gs1Date(s.slice(p + 2, p + 8));
      if (ai2 === "15" || ai2 === "17") out.mhd = d ?? out.mhd;
      p += 8;
    } else if (/^310\d$/.test(ai4)) {
      out.kg = dec(s.slice(p + 4, p + 10), Number(ai4[3]));
      p += 10;
    } else if (/^392\d$/.test(ai4)) {
      out.preis = dec(s.slice(p + 4), Number(ai4[3]));
      break;
    } else if (ai2 === "10") {
      out.charge = s.slice(p + 2);
      break;
    } else {
      break;
    }
  }
  return out;
}

/** GS1 data in a scan (Digital Link URL or element string); null if there is none. */
export function parseGs1(raw: string): Gs1 | null {
  const s = raw.trim();
  // plain digits are an EAN as they are; only a 16+ digit string starting with AI 01 is unwrapped
  if (!s || (/^\d+$/.test(s) && !(s.length >= 16 && s.startsWith("01")))) return null;
  let found: Partial<Gs1> & { gtin?: string } = {};
  try {
    const u = new URL(s);
    const q = u.searchParams;
    const path = u.pathname.match(/\/01\/(\d{8,14})(?:\/|$)/)?.[1];
    found = {
      gtin: q.get("01") ?? path ?? undefined,
      mhd: gs1Date(q.get("15") ?? q.get("17") ?? ""),
      charge: q.get("10") ?? undefined,
    };
  } catch {
    const plain = s.replace(/\((\d{2,4})\)/g, "$1");
    if (/^01\d{14}/.test(plain)) found = parseElements(plain);
  }
  const gtin = found.gtin;
  if (!gtin || !/^\d{8,14}$/.test(gtin)) return null;
  const ean = gtin.length === 14 && gtin[0] === "0" ? gtin.slice(1) : gtin;
  if (!isValidEan(ean)) return null;
  return { ...found, gtin: ean } as Gs1;
}

/** The EAN inside a GS1 scan, else null. */
export const extractGtin = (raw: string): string | null => parseGs1(raw)?.gtin ?? null;

/** The code to use plus raw text and GS1 data when it was unwrapped. */
function resolveCode(raw: string): { code: string; raw?: string; gs1?: Gs1 } {
  const code = raw.trim();
  const gs1 = parseGs1(code);
  return gs1 ? { code: gs1.gtin, raw: code, gs1 } : { code };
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
        resolve({ status: "ok", ...resolveCode(String(msg.payload?.rawValue ?? "")) });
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
          return finish({ status: "ok", ...resolveCode(String(found[0].rawValue)) });
        }
      } catch {
        /* keep trying */
      }
      setTimeout(tick, 300);
    };
    void tick();
  });
}
