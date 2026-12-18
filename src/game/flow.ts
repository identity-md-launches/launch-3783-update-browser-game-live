// Flow: the courier's rhythm. Vaults, gap jumps, zip-lines, slipping out of a
// searchlight at the last moment and leaving cracked glass just before it goes
// all build it. Flow multiplies every point scored, adds a little speed, makes
// the drones slower to lock on, and buys extra curfew time at each drop. It
// drains when the courier stands still, halves under a stun bolt and is lost in
// a fall, so it rewards the risky line and punishes the careless one.

export interface Pop { text: string; x: number; y: number; z: number; age: number }

export class Flow {
  value = 0;
  /** The best value reached this run. */
  peak = 0;
  /** Moves that built flow this run. */
  moves = 0;
  readonly pops: Pop[] = [];
  /** Seconds since flow last grew, for the courier's glow. */
  fresh = 9;

  reset(): void {
    this.value = 0; this.peak = 0; this.moves = 0; this.pops.length = 0; this.fresh = 9;
  }

  /** Score multiplier: x1 empty, x3 full. */
  get mult(): number { return 1 + this.value * 2; }

  /** Extra top speed, as a fraction. */
  get speed(): number { return this.value * 0.12; }

  add(amount: number, text: string, x: number, y: number, z: number): void {
    this.value = Math.min(1, this.value + amount);
    this.peak = Math.max(this.peak, this.value);
    this.moves += 1;
    this.fresh = 0;
    if (this.pops.length > 5) this.pops.shift();
    this.pops.push({ text, x, y, z, age: 0 });
  }

  /** Lose part of it (a stun) or all of it (a fall). */
  lose(fraction: number): void {
    this.value *= 1 - fraction;
  }

  update(dt: number, moving: boolean): void {
    this.fresh += dt;
    // A short grace after each move, then it drains, faster when standing still.
    if (this.fresh > 2.5) this.value = Math.max(0, this.value - dt * (moving ? 0.035 : 0.09));
    for (let i = this.pops.length - 1; i >= 0; i -= 1) {
      this.pops[i].age += dt;
      if (this.pops[i].age > 1.4) this.pops.splice(i, 1);
    }
  }
}
