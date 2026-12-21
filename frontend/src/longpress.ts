export interface LongPressOptions {
  ms?: number;
  moveTolerancePx?: number;
  /** pointer went down (e.g. start a "hold" animation) */
  onStart?: () => void;
  /** press is over: released, moved, cancelled or the long press fired */
  onEnd?: () => void;
}

/** Tap on short release, long press after `ms`; moving or cancel fires nothing. */
export function attachLongPress(
  el: HTMLElement,
  onTap: () => void,
  onLong: () => void,
  { ms = 600, moveTolerancePx = 10, onStart, onEnd }: LongPressOptions = {},
): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let active = false;
  let fired = false;
  let startX = 0;
  let startY = 0;

  const clear = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };
  const down = (e: Event) => {
    const p = e as PointerEvent;
    active = true;
    fired = false;
    startX = p.clientX;
    startY = p.clientY;
    clear();
    onStart?.();
    timer = setTimeout(() => {
      if (!active) return;
      fired = true;
      onEnd?.();
      onLong();
    }, ms);
  };
  const move = (e: Event) => {
    if (!active) return;
    const p = e as PointerEvent;
    if (Math.hypot(p.clientX - startX, p.clientY - startY) > moveTolerancePx) {
      active = false;
      clear();
      onEnd?.();
    }
  };
  const up = () => {
    if (!active) return;
    active = false;
    clear();
    onEnd?.();
    if (!fired) onTap();
  };
  const cancel = () => {
    active = false;
    clear();
    onEnd?.();
  };

  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", cancel);
  el.addEventListener("pointerleave", cancel);
  return () => {
    cancel();
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", cancel);
    el.removeEventListener("pointerleave", cancel);
  };
}

/** Is a finger (or mouse button) down anywhere right now? */
let pointerDown = false;
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", () => (pointerDown = true), true);
  for (const type of ["pointerup", "pointercancel"]) window.addEventListener(type, () => (pointerDown = false), true);
}

/**
 * Calls `done` once a freshly opened dialog may take touches: `ms` after the
 * finger that opened it has been lifted. A long press opens dialogs while the
 * finger is still down; without this the release would tap whatever row is now
 * under it (e.g. "Archivieren").
 */
export function afterRelease(done: () => void, ms = 400): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const start = () => {
    window.removeEventListener("pointerup", start, true);
    window.removeEventListener("pointercancel", start, true);
    timer = setTimeout(done, ms);
  };
  if (pointerDown) {
    window.addEventListener("pointerup", start, true);
    window.addEventListener("pointercancel", start, true);
  } else start();
  return () => {
    clearTimeout(timer);
    window.removeEventListener("pointerup", start, true);
    window.removeEventListener("pointercancel", start, true);
  };
}
