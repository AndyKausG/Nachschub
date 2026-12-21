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
