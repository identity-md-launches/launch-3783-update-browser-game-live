// The rival courier: a runner in magenta who races you to every pickup. She
// takes the straight line, bounds gaps in long leaps and climbs anything in the
// way: at a wall or a vent taller than her she stops at its face and scales it
// before she runs on, never through it. If she reaches a parcel first it is hers; if you are carrying one and
// she catches you, she snatches it.
import * as THREE from 'three';
import { buildCourier, type Figure } from './courier';
import type { City } from './world';

export class Rival {
  readonly figure: Figure;
  readonly pos = new THREE.Vector3();
  carrying = false;
  /** Seconds she is winded after a grab or a miss. */
  stagger = 0;
  speed = 6;
  private lastTop = 0;
  private leap = 0;
  private leapFrom = 0;
  private heading = 0;
  private moving = 0;
  private climbing = false;
  private time = 0;
  private city: City;

  constructor(scene: THREE.Scene, city: City) {
    this.city = city;
    this.figure = buildCourier(0x7a1550, 0xff3fa4, 0xff6ad0);
    scene.add(this.figure.group);
    const glow = new THREE.PointLight(0xff3fa4, 6, 6, 2);
    glow.position.y = 1.4;
    this.figure.group.add(glow);
  }

  place(x: number, z: number): void {
    this.lastTop = this.city.ground(x, z, 0.3, 999, 0);
    this.pos.set(x, this.lastTop, z);
    this.leap = 0;
    this.climbing = false;
    this.stagger = 1.5;
    this.carrying = false;
    this.figure.group.position.copy(this.pos);
  }

  /** Run toward (tx, tz), at `pace` times her speed. Returns the distance left. */
  update(dt: number, tx: number, tz: number, active: boolean, pace = 1): number {
    this.time += dt;
    this.stagger = Math.max(0, this.stagger - dt);
    const dx = tx - this.pos.x;
    const dz = tz - this.pos.z;
    const dist = Math.hypot(dx, dz);
    let step = 0;
    if (active && this.stagger <= 0 && dist > 0.3) {
      step = Math.min(dist, this.speed * pace * (this.leap > 0 ? 1.15 : 1) * dt);
      const nx = this.pos.x + (dx / dist) * step;
      const nz = this.pos.z + (dz / dist) * step;
      const ahead = this.city.ground(nx, nz, 0.3, 999, 0);
      this.climbing = ahead >= 2 && ahead > this.pos.y + 0.7;
      if (this.climbing) {
        // A facade or a ledge above her: up its face first, hand over hand.
        this.leap = 0;
        this.pos.y = Math.min(ahead, this.pos.y + this.speed * 1.6 * pace * dt);
        this.lastTop = this.pos.y;
      } else {
        this.pos.x = nx;
        this.pos.z = nz;
      }
      let turn = Math.atan2(dx, dz) - this.heading;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      this.heading += turn * Math.min(1, dt * 10);
    }
    this.moving += ((step > 0 ? 1.2 : 0) - this.moving) * Math.min(1, dt * 8);
    // Height: whatever she is over, leaping when there is nothing but street below.
    const under = this.city.ground(this.pos.x, this.pos.z, 0.3, 999, 0);
    if (this.climbing) {
      // Height was set by the climb; winded on the wall, she hangs where she is.
    } else if (under < 2) {
      if (this.leap === 0) this.leapFrom = this.lastTop;
      this.leap += step;
      this.pos.y = this.leapFrom + Math.sin(Math.min(1, this.leap / 14) * Math.PI) * 2.6;
    } else {
      if (this.leap > 0) this.leap = 0;
      this.lastTop = under;
      this.pos.y += (under - this.pos.y) * Math.min(1, dt * (under > this.pos.y ? 14 : 9));
    }
    const g = this.figure.group;
    g.position.copy(this.pos);
    g.rotation.y = this.heading;
    this.figure.update(dt, { time: this.time, speed: this.moving, air: this.leap > 0, hang: this.climbing, vault: 0, carrying: this.carrying, hurt: this.stagger > 1 ? 0.5 : 0 });
    return dist;
  }
}
