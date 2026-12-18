// Flares: the courier's one trick against the patrols. A flare is thrown in an
// arc, lands on whatever roof is under it and burns red for a few seconds.
// Drones near it swing their searchlights onto it and forget the courier, and a
// flare that lands beside the rival dazzles her. Lured drones are jumpy: they
// stun anything that runs through their beam, the rival included.
//
// Spare flares sit in red canisters on the roofs; one comes with every delivery.
import * as THREE from 'three';
import type { Particles } from './particles';
import type { City, Roof } from './world';

const THROWN = 3;
const CACHES = 5;
const BURN = 7;
const GRAVITY = 18;

interface Thrown {
  mesh: THREE.Group;
  light: THREE.PointLight;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  flying: boolean;
  /** Seconds of burn left; 0 is out. */
  burn: number;
  active: boolean;
}

interface Cache {
  group: THREE.Group;
  ring: THREE.Mesh;
  x: number; y: number; z: number;
  active: boolean;
  respawn: number;
}

export interface FlareEvents {
  landed(x: number, y: number, z: number): void;
}

export class Flares {
  private thrown: Thrown[] = [];
  private caches: Cache[] = [];
  private city: City;

  constructor(scene: THREE.Scene, city: City) {
    this.city = city;
    const stickMat = new THREE.MeshStandardMaterial({ color: 0x3a0d0d, emissive: 0xff2a14, emissiveIntensity: 2.5, roughness: 0.5 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1f, roughness: 0.6 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff5a3a, toneMapped: false });
    for (let i = 0; i < THROWN; i += 1) {
      const mesh = new THREE.Group();
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 8), stickMat);
      stick.rotation.z = Math.PI / 2;
      mesh.add(stick);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), glowMat);
      tip.position.x = 0.22;
      mesh.add(tip);
      mesh.visible = false;
      scene.add(mesh);
      const light = new THREE.PointLight(0xff3a1c, 0, 16, 1.6);
      scene.add(light);
      this.thrown.push({ mesh, light, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, flying: false, burn: 0, active: false });
    }
    const caseMat = new THREE.MeshStandardMaterial({ color: 0x8a1712, roughness: 0.35, metalness: 0.3 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff4a2a, emissiveIntensity: 2.2 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5a3a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    for (let i = 0; i < CACHES; i += 1) {
      const group = new THREE.Group();
      const box = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.6, 12), caseMat);
      box.position.y = 0.3;
      box.castShadow = true;
      group.add(box);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.1, 12), bandMat);
      band.position.y = 0.42;
      group.add(band);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 32).rotateX(-Math.PI / 2), ringMat);
      ring.position.y = 0.05;
      group.add(ring);
      group.visible = false;
      scene.add(group);
      this.caches.push({ group, ring, x: 0, y: 0, z: 0, active: false, respawn: 0 });
    }
  }

  /** Put the canisters out for a new run: one close to the start, the rest spread over the city. */
  reset(fromX: number, fromZ: number, avoid: Roof): void {
    for (const t of this.thrown) { t.active = false; t.mesh.visible = false; t.light.intensity = 0; }
    for (let i = 0; i < this.caches.length; i += 1) this.placeCache(this.caches[i], fromX, fromZ, avoid, i === 0 ? 8 : 20, i === 0 ? 26 : 90);
  }

  private placeCache(c: Cache, fromX: number, fromZ: number, avoid: Roof | null, min: number, max: number): void {
    const roofs = this.city.roofs;
    let pick = roofs[0];
    for (let tries = 0; tries < 60; tries += 1) {
      pick = roofs[Math.floor(Math.random() * roofs.length)];
      const d = Math.hypot(pick.x - fromX, pick.z - fromZ);
      if (pick === avoid || d < min || d > max) continue;
      if (this.caches.some((o) => o !== c && o.active && Math.hypot(o.x - pick.x, o.z - pick.z) < 6)) continue;
      break;
    }
    // A skylight roof keeps its middle for the glass; use its solid ring.
    const x = pick.skylight ? pick.siteX : pick.x - pick.hw * 0.45;
    const z = pick.skylight ? pick.siteZ : pick.z + pick.hd * 0.45;
    c.x = x; c.z = z;
    c.y = this.city.ground(x, z, 0.2, 999, 0);
    c.active = true;
    c.respawn = 0;
    c.group.position.set(x, c.y, z);
    c.group.visible = true;
  }

  /** The canisters still on the roofs, for the HUD markers. */
  cachesNear(px: number, pz: number, within: number, out: Array<{ x: number; y: number; z: number }>): void {
    for (const c of this.caches) if (c.active && Math.hypot(c.x - px, c.z - pz) < within) out.push({ x: c.x, y: c.y, z: c.z });
  }

  /** True when the courier picked a canister up. */
  collect(px: number, py: number, pz: number): boolean {
    for (const c of this.caches) {
      if (!c.active || Math.hypot(c.x - px, c.z - pz) > 1.3 || Math.abs(c.y - py) > 1.6) continue;
      c.active = false;
      c.group.visible = false;
      c.respawn = 35;
      return true;
    }
    return false;
  }

  /** Throw a flare from the courier's hands toward (dx, dz). False when all are still burning. */
  throw(px: number, py: number, pz: number, dx: number, dz: number, carryX: number, carryZ: number): boolean {
    const t = this.thrown.find((f) => !f.active) ?? this.thrown.reduce((a, b) => (a.burn < b.burn ? a : b));
    const l = Math.hypot(dx, dz) || 1;
    t.active = true; t.flying = true; t.burn = BURN;
    t.x = px; t.y = py + 1.5; t.z = pz;
    t.vx = (dx / l) * 13 + carryX * 0.4;
    t.vz = (dz / l) * 13 + carryZ * 0.4;
    t.vy = 6.5;
    t.mesh.visible = true;
    t.light.intensity = 25;
    return true;
  }

  update(dt: number, time: number, px: number, pz: number, particles: Particles, events: FlareEvents | null): void {
    for (const t of this.thrown) {
      if (!t.active) continue;
      if (t.flying) {
        t.vy -= GRAVITY * dt;
        const nx = t.x + t.vx * dt;
        const nz = t.z + t.vz * dt;
        // Into a wall: knock back.
        const wall = this.city.ground(nx, nz, 0.05, 999, 0);
        if (wall > t.y + 0.2) { t.vx *= -0.3; t.vz *= -0.3; } else { t.x = nx; t.z = nz; }
        t.y += t.vy * dt;
        t.mesh.rotation.z += dt * 12;
        t.mesh.rotation.y += dt * 5;
        const floor = this.city.ground(t.x, t.z, 0.05, t.y + 0.3, 0);
        if (t.y <= floor + 0.05) {
          t.y = floor + 0.05;
          t.flying = false;
          t.mesh.rotation.set(0, Math.random() * 6, 0);
          particles.burst(t.x, t.y + 0.1, t.z, 40, 5, 0.5, 0.12, 2.6, 0.6, 0.3, -3);
          if (events && floor > 1) events.landed(t.x, t.y, t.z);
        }
        if (t.y < -2) { t.active = false; t.mesh.visible = false; t.light.intensity = 0; continue; }
        if (Math.random() < dt * 50) particles.emit({ x: t.x, y: t.y, z: t.z, vx: 0, vy: 0.5, vz: 0, life: 0.4, size: 0.1, r: 2.6, g: 0.7, b: 0.3, lift: 1 });
      } else {
        t.burn -= dt;
        if (Math.random() < dt * 30) particles.emit({ x: t.x + (Math.random() - 0.5) * 0.2, y: t.y + 0.15, z: t.z + (Math.random() - 0.5) * 0.2, vx: (Math.random() - 0.5) * 0.6, vy: 1.5 + Math.random() * 1.5, vz: (Math.random() - 0.5) * 0.6, life: 0.6, size: 0.12, r: 2.6, g: 0.8, b: 0.4, lift: 1 });
        if (t.burn <= 0) { t.active = false; t.mesh.visible = false; t.light.intensity = 0; continue; }
      }
      t.mesh.position.set(t.x, t.y, t.z);
      t.light.position.set(t.x, t.y + 0.6, t.z);
      const fade = Math.min(1, t.burn / 1.2);
      t.light.intensity = (22 + Math.sin(time * 37) * 5 + Math.sin(time * 13) * 4) * fade;
    }
    for (const c of this.caches) {
      if (!c.active) {
        c.respawn -= dt;
        if (c.respawn <= 0 && events) this.placeCache(c, px, pz, null, 18, 70);
        continue;
      }
      c.ring.rotation.y = time;
      c.ring.scale.setScalar(1 + Math.sin(time * 3 + c.x) * 0.15);
      c.group.position.y = c.y + Math.max(0, Math.sin(time * 2 + c.z)) * 0.08;
    }
  }
}
