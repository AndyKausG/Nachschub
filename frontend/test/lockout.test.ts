import { describe, expect, it } from "vitest";
import { Lockout } from "../src/lockout";

describe("Lockout", () => {
  it("blocks the same key for 1.5 s, other keys are independent", () => {
    let t = 0;
    const l = new Lockout(1500, () => t);
    expect(l.tryAcquire("a")).toBe(true);
    t = 1400;
    expect(l.tryAcquire("a")).toBe(false);
    expect(l.tryAcquire("b")).toBe(true);
    t = 1500;
    expect(l.tryAcquire("a")).toBe(true);
  });

  it("a blocked attempt does not extend the lock", () => {
    let t = 0;
    const l = new Lockout(1500, () => t);
    l.tryAcquire("a");
    t = 1000;
    l.tryAcquire("a");
    t = 1500;
    expect(l.tryAcquire("a")).toBe(true);
  });

  it("isLocked reports remaining state without acquiring", () => {
    let t = 0;
    const l = new Lockout(1500, () => t);
    l.tryAcquire("a");
    expect(l.isLocked("a")).toBe(true);
    t = 1600;
    expect(l.isLocked("a")).toBe(false);
  });
});
