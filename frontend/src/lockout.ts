/** Per-key lock: after an accepted attempt the key is blocked for `ms`. */
export class Lockout {
  private last = new Map<string, number>();

  constructor(
    private ms = 1500,
    private now: () => number = () => performance.now(),
  ) {}

  isLocked(key: string): boolean {
    const t = this.last.get(key);
    return t !== undefined && this.now() - t < this.ms;
  }

  tryAcquire(key: string): boolean {
    if (this.isLocked(key)) return false;
    this.last.set(key, this.now());
    return true;
  }
}
