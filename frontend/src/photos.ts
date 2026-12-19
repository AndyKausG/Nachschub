import type { NachschubApi } from "./api";
import type { Item } from "./types";

/** In-memory cache of item photos (data URLs), refreshed when `foto_v` changes. */
export class PhotoCache {
  private data = new Map<string, { v: number; url: string }>();
  private pending = new Set<string>();

  get(item: Item): string | undefined {
    if (!item.foto_v) return undefined;
    const hit = this.data.get(item.id);
    return hit && hit.v === item.foto_v ? hit.url : undefined;
  }

  async sync(items: Item[], api: NachschubApi, onChange: () => void): Promise<void> {
    const need = items.filter(
      (i) => i.foto_v > 0 && this.data.get(i.id)?.v !== i.foto_v && !this.pending.has(i.id + ":" + i.foto_v),
    );
    if (!need.length) return;
    need.forEach((i) => this.pending.add(i.id + ":" + i.foto_v));
    try {
      const photos = await api.getPhotos(need.map((i) => i.id));
      for (const i of need) {
        if (photos[i.id]) this.data.set(i.id, { v: i.foto_v, url: photos[i.id] });
      }
      onChange();
    } catch {
      /* photos are optional; keep the emoji */
    } finally {
      need.forEach((i) => this.pending.delete(i.id + ":" + i.foto_v));
    }
  }
}

/** Scale an image file down to a small JPEG data URL. */
export async function resizeImage(file: Blob, max = 256, quality = 0.8): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}
