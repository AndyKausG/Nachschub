import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { attachLongPress } from "../src/longpress";

const ev = (type: string, x = 0, y = 0) =>
  Object.assign(new Event(type, { bubbles: true }), { clientX: x, clientY: y });

describe("attachLongPress", () => {
  let el: HTMLElement;
  let onTap: ReturnType<typeof vi.fn>;
  let onLong: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    el = document.createElement("div");
    onTap = vi.fn();
    onLong = vi.fn();
    attachLongPress(el, onTap, onLong);
  });
  afterEach(() => vi.useRealTimers());

  it("short press is a tap", () => {
    el.dispatchEvent(ev("pointerdown"));
    vi.advanceTimersByTime(100);
    el.dispatchEvent(ev("pointerup"));
    expect(onTap).toHaveBeenCalledTimes(1);
    expect(onLong).not.toHaveBeenCalled();
  });

  it("600 ms fires only the long press, once", () => {
    el.dispatchEvent(ev("pointerdown"));
    vi.advanceTimersByTime(650);
    el.dispatchEvent(ev("pointerup"));
    expect(onLong).toHaveBeenCalledTimes(1);
    expect(onTap).not.toHaveBeenCalled();
  });

  it("599 ms is still a tap", () => {
    el.dispatchEvent(ev("pointerdown"));
    vi.advanceTimersByTime(599);
    el.dispatchEvent(ev("pointerup"));
    expect(onTap).toHaveBeenCalledTimes(1);
    expect(onLong).not.toHaveBeenCalled();
  });

  it("moving more than the tolerance (swipe) fires nothing", () => {
    el.dispatchEvent(ev("pointerdown", 0, 0));
    el.dispatchEvent(ev("pointermove", 30, 0));
    vi.advanceTimersByTime(700);
    el.dispatchEvent(ev("pointerup", 30, 0));
    expect(onTap).not.toHaveBeenCalled();
    expect(onLong).not.toHaveBeenCalled();
  });

  it("small movement within tolerance still taps", () => {
    el.dispatchEvent(ev("pointerdown", 0, 0));
    el.dispatchEvent(ev("pointermove", 4, 3));
    el.dispatchEvent(ev("pointerup", 4, 3));
    expect(onTap).toHaveBeenCalledTimes(1);
  });

  it("pointercancel fires nothing", () => {
    el.dispatchEvent(ev("pointerdown"));
    el.dispatchEvent(ev("pointercancel"));
    vi.advanceTimersByTime(700);
    el.dispatchEvent(ev("pointerup"));
    expect(onTap).not.toHaveBeenCalled();
    expect(onLong).not.toHaveBeenCalled();
  });

  it("detach removes the handlers", () => {
    const el2 = document.createElement("div");
    const tap = vi.fn();
    const detach = attachLongPress(el2, tap, vi.fn());
    detach();
    el2.dispatchEvent(ev("pointerdown"));
    el2.dispatchEvent(ev("pointerup"));
    expect(tap).not.toHaveBeenCalled();
  });
});
