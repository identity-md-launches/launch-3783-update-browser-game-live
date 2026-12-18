// Patrol drones. Each one flies between rooftops near the courier with a
// searchlight sweeping the roofs below it. Stay in a pool of light too long and
// it locks on, follows, and fires a stun bolt when it has a clean fix. Every
// delivery raises the patrol level: more drones, faster, wider beams.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { beamTexture, spotTexture } from './citytex';
import type { City } from './world';

export interface Patrol {
  count: number;
  speed: number;
  radius: number;
  /** Seconds in a beam before a drone locks on. */
  detect: number;
  /** Speed the beam chases a locked target at. */
  chase: number;
  /** Seconds a locked beam must hold the courier to fire. */
  aim: number;
}

export interface DroneEvents {
  spotted(): void;
  lost(): void;
  zap(fromX: number, fromY: number, fromZ: number): void;
  /** A beam nearly had the courier and lost them without locking on. */
  slipped(): void;
  /** A drone lured by a flare stunned the rival. */
  zapRival(fromX: number, fromY: number, fromZ: number): void;
}

interface Drone {
  group: THREE.Group;
  rotors: THREE.Mesh[];
  eye: THREE.MeshBasicMaterial;
  beam: THREE.Mesh;
  beamMat: THREE.MeshBasicMaterial;
  pool: THREE.Mesh;
  poolMat: THREE.MeshBasicMaterial;
  x: number; y: number; z: number;
  tx: number; tz: number;
  sx: number; sz: number; sy: number;
  sweep: number;
  mode: 'patrol' | 'track';
  charge: number;
  aim: number;
  lost: number;
  cool: number;
  active: boolean;
  bolt: number;
  /** Seconds left circling a flare. */
  lure: number;
  lx: number; lz: number;
  /** Seconds left on a hunt order: a hunting drone does not give up on the courier. */
  hunt: number;
  /** Highest detection charge since the beam last emptied, for near misses. */
  peak: number;
  rivalCool: number;
}

const MAX = 10;
const ALT = 10;

export class Drones {
  readonly list: Drone[] = [];
  /** 0..1, how close the nearest drone is to locking on or firing. For sound and the HUD. */
  threat = 0;
  /** The nearest active drone's distance to the courier. */
  nearest = 99;
  locked = 0;
  private lights: THREE.SpotLight[] = [];
  private bolt: THREE.Line;
  private boltMat: THREE.LineBasicMaterial;
  private boltPos: Float32Array;
  private city: City;
  private boltAge = 1;

  constructor(kit: Kit, scene: THREE.Scene, city: City) {
    this.city = city;
    const beamTex = beamTexture(kit);
    const spot = spotTexture(kit);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2b313c, metalness: 0.8, roughness: 0.3 });
    const armMat = new THREE.MeshStandardMaterial({ color: 0x15181e, metalness: 0.6, roughness: 0.5 });
    const rotorMat = new THREE.MeshBasicMaterial({ color: 0x9aa6b8, transparent: true, opacity: 0.35, depthWrite: false });
    for (let i = 0; i < MAX; i += 1) {
      const group = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10), bodyMat);
      hull.scale.set(1, 0.42, 1.25);
      hull.castShadow = true;
      group.add(hull);
      const rotors: THREE.Mesh[] = [];
      for (let k = 0; k < 4; k += 1) {
        const a = k * Math.PI / 2 + Math.PI / 4;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.1), armMat);
        arm.position.set(Math.cos(a) * 0.55, 0.05, Math.sin(a) * 0.55);
        arm.rotation.y = -a;
        group.add(arm);
        const rotor = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18).rotateX(-Math.PI / 2), rotorMat);
        rotor.position.set(Math.cos(a) * 1.05, 0.12, Math.sin(a) * 1.05);
        group.add(rotor);
        rotors.push(rotor);
      }
      const eye = new THREE.MeshBasicMaterial({ color: 0xfff1c4, toneMapped: false });
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.2, 12), eye);
      lamp.position.y = -0.28;
      group.add(lamp);
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2030, toneMapped: false }));
      tail.position.set(0, 0.1, -0.7);
      group.add(tail);
      const beamMat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xfff1c4, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 1, 1, 24, 1, true), beamMat);
      scene.add(beam);
      const poolMat = new THREE.MeshBasicMaterial({ map: spot, color: 0xfff1c4, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), poolMat);
      scene.add(pool);
      scene.add(group);
      this.list.push({ group, rotors, eye, beam, beamMat, pool, poolMat, x: 0, y: 30, z: 0, tx: 0, tz: 0, sx: 0, sz: 0, sy: 0, sweep: i * 1.3, mode: 'patrol', charge: 0, aim: 0, lost: 0, cool: 0, active: false, bolt: 0, lure: 0, lx: 0, lz: 0, hunt: 0, peak: 0, rivalCool: 0 });
    }
    const lightCount = kit.quality === 'low' ? 2 : 3;
    for (let i = 0; i < lightCount; i += 1) {
      const light = new THREE.SpotLight(0xfff1c4, 900, 40, 0.3, 0.5, 2);
      scene.add(light);
      scene.add(light.target);
      this.lights.push(light);
    }
    this.boltPos = new Float32Array(3 * 12);
    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setAttribute('position', new THREE.BufferAttribute(this.boltPos, 3));
    this.boltMat = new THREE.LineBasicMaterial({ color: 0x8fe8ff, transparent: true, opacity: 0, toneMapped: false });
    this.bolt = new THREE.Line(boltGeo, this.boltMat);
    this.bolt.frustumCulled = false;
    scene.add(this.bolt);
    this.clear();
  }

  clear(): void {
    for (const d of this.list) {
      d.active = false;
      d.group.visible = false; d.beam.visible = false; d.pool.visible = false;
    }
    this.threat = 0;
    this.locked = 0;
  }

  /** Bring the patrol up to `count`, launching new drones far from the courier. */
  ensure(count: number, px: number, pz: number): void {
    let active = this.list.filter((d) => d.active).length;
    for (const d of this.list) {
      if (active >= Math.min(count, MAX)) break;
      if (d.active) continue;
      const roofs = this.city.roofs;
      let pick = roofs[Math.floor(Math.random() * roofs.length)];
      for (let tries = 0; tries < 10 && Math.hypot(pick.x - px, pick.z - pz) < 30; tries += 1) pick = roofs[Math.floor(Math.random() * roofs.length)];
      d.active = true;
      d.x = pick.x; d.z = pick.z; d.y = pick.top + ALT + 6;
      d.tx = d.x; d.tz = d.z;
      d.sx = d.x; d.sz = d.z; d.sy = pick.top;
      d.mode = 'patrol'; d.charge = 0; d.aim = 0; d.lost = 0; d.cool = 0; d.lure = 0; d.hunt = 0; d.peak = 0; d.rivalCool = 0;
      d.group.visible = true; d.beam.visible = true; d.pool.visible = true;
      active += 1;
    }
  }

  /** A flare burns at (x, z): drones within range swing over to circle it. Returns how many did. */
  decoy(x: number, z: number, seconds: number, range: number): number {
    let count = 0;
    for (const d of this.list) {
      if (!d.active) continue;
      if (Math.min(Math.hypot(d.x - x, d.z - z), Math.hypot(d.sx - x, d.sz - z)) > range) continue;
      d.lure = seconds; d.lx = x; d.lz = z;
      d.mode = 'patrol'; d.aim = 0; d.charge = 0; d.hunt = 0; d.peak = 0;
      count += 1;
    }
    return count;
  }

  /** Send the nearest free drone after the courier: it locks on and keeps after them for `seconds`. */
  hunt(px: number, pz: number, seconds: number): boolean {
    let best: Drone | null = null;
    let bestD = Infinity;
    for (const d of this.list) {
      if (!d.active || d.mode === 'track' || d.lure > 0) continue;
      const dist = Math.hypot(d.x - px, d.z - pz);
      if (dist < bestD) { bestD = dist; best = d; }
    }
    if (!best) return false;
    best.mode = 'track'; best.hunt = seconds; best.aim = 0; best.lost = 0; best.charge = 1; best.peak = 0;
    return true;
  }

  /** How many drones are on a hunt order now. */
  get hunting(): number {
    let n = 0;
    for (const d of this.list) if (d.active && d.hunt > 0) n += 1;
    return n;
  }

  private retarget(d: Drone, px: number, pz: number): void {
    // Patrols favour the roofs around the courier, so a careless runner is found.
    const roofs = this.city.roofs;
    for (let tries = 0; tries < 12; tries += 1) {
      const r = roofs[Math.floor(Math.random() * roofs.length)];
      const dist = Math.hypot(r.x - px, r.z - pz);
      if (dist < 42 || tries === 11) { d.tx = r.x + (Math.random() - 0.5) * 6; d.tz = r.z + (Math.random() - 0.5) * 6; return; }
    }
  }

  update(dt: number, time: number, player: THREE.Vector3, patrol: Patrol, hidden: boolean, events: DroneEvents | null, rival: THREE.Vector3 | null = null): void {
    this.threat = 0;
    this.nearest = 99;
    this.locked = 0;
    this.boltAge = Math.min(1, this.boltAge + dt * 4);
    this.boltMat.opacity = (1 - this.boltAge) * 1;
    const order: Drone[] = [];
    for (const d of this.list) {
      if (!d.active) continue;
      d.cool = Math.max(0, d.cool - dt);
      d.rivalCool = Math.max(0, d.rivalCool - dt);
      const dist = Math.hypot(d.sx - player.x, d.sz - player.z);
      const inBeam = events !== null && !hidden && dist < patrol.radius && player.y > d.sy - 2.5 && player.y < d.sy + 4;
      let gx = d.tx;
      let gz = d.tz;
      let speed = patrol.speed;
      if (d.lure > 0) {
        // Circling a flare: the beam dances over the red light. Still a beam, but a distracted one.
        d.lure -= dt;
        d.sweep += dt * 2.2;
        gx = d.lx + Math.cos(d.sweep) * 2.5;
        gz = d.lz + Math.sin(d.sweep) * 2.5;
        speed = patrol.speed * 1.7;
        d.sx += (d.lx + Math.cos(d.sweep * 1.7) * 1.4 - d.sx) * Math.min(1, dt * 4);
        d.sz += (d.lz + Math.sin(d.sweep * 1.3) * 1.4 - d.sz) * Math.min(1, dt * 4);
        if (inBeam) {
          d.charge += dt / (patrol.detect * 1.6);
          if (d.charge >= 1 && events) { d.lure = 0; d.mode = 'track'; d.lost = 0; d.aim = 0; events.spotted(); }
        } else {
          d.charge = Math.max(0, d.charge - dt * 0.6);
        }
        if (d.lure <= 0 && d.mode === 'patrol') { d.lure = 0; this.retarget(d, player.x, player.z); }
      } else if (d.mode === 'patrol') {
        d.sweep += dt * 0.9;
        const want = 3.2;
        d.sx += (d.x + Math.cos(d.sweep) * want - d.sx) * Math.min(1, dt * 3);
        d.sz += (d.z + Math.sin(d.sweep * 1.3) * want - d.sz) * Math.min(1, dt * 3);
        if (Math.hypot(d.tx - d.x, d.tz - d.z) < 2) this.retarget(d, player.x, player.z);
        if (inBeam) {
          d.charge += dt / patrol.detect;
          d.peak = Math.max(d.peak, d.charge);
          if (d.charge >= 1 && events) { d.mode = 'track'; d.lost = 0; d.aim = 0; d.peak = 0; events.spotted(); }
        } else {
          d.charge = Math.max(0, d.charge - dt * 0.6);
          if (d.charge < 0.05 && d.peak > 0.55 && events) { d.peak = 0; events.slipped(); }
          if (d.charge <= 0) d.peak = 0;
        }
      } else {
        // Locked: the beam chases the courier, and the drone follows its beam.
        const ddx = player.x - d.sx;
        const ddz = player.z - d.sz;
        const dd = Math.hypot(ddx, ddz);
        if (dd > 0.01) {
          const step = Math.min(dd, patrol.chase * dt);
          d.sx += (ddx / dd) * step;
          d.sz += (ddz / dd) * step;
        }
        gx = d.sx; gz = d.sz; speed = patrol.chase * 1.1;
        if (d.hunt > 0) { d.hunt = Math.max(0, d.hunt - dt); d.lost = 0; }
        if (inBeam) {
          d.lost = 0;
          if (d.cool <= 0) d.aim += dt / patrol.aim;
          if (d.aim >= 1 && events) {
            d.aim = 0;
            d.cool = 2.4;
            d.bolt = 1;
            this.fire(d, player);
            events.zap(d.x, d.y, d.z);
          }
        } else {
          d.aim = Math.max(0, d.aim - dt);
          d.lost += dt;
          if (d.lost > 2.6 || events === null) { d.mode = 'patrol'; d.charge = 0.3; this.retarget(d, player.x, player.z); if (events) events.lost(); }
        }
        this.locked += 1;
      }
      // Fly.
      const fx = gx - d.x;
      const fz = gz - d.z;
      const fd = Math.hypot(fx, fz);
      if (fd > 0.05) {
        const step = Math.min(fd, speed * dt);
        d.x += (fx / fd) * step;
        d.z += (fz / fd) * step;
        const yaw = Math.atan2(fx, fz);
        let turn = yaw - d.group.rotation.y;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        d.group.rotation.y += turn * Math.min(1, dt * 3);
        d.group.rotation.x = Math.min(0.3, step / Math.max(dt, 1e-4) / 40);
      }
      const below = this.city.ground(d.x, d.z, 1, 999, 0);
      d.y += (below + ALT - d.y) * Math.min(1, dt * 1.2);
      d.sy = this.city.ground(d.sx, d.sz, 0.1, 999, 0);
      const bob = Math.sin(time * 2 + d.sweep) * 0.15;
      d.group.position.set(d.x, d.y + bob, d.z);
      for (let k = 0; k < 4; k += 1) d.rotors[k].rotation.y += dt * 40;
      // Beam and pool.
      const radius = patrol.radius;
      const top = new THREE.Vector3(d.x, d.y - 0.35 + bob, d.z);
      const foot = new THREE.Vector3(d.sx, d.sy + 0.04, d.sz);
      const len = top.distanceTo(foot);
      d.beam.position.copy(top).lerp(foot, 0.5);
      d.beam.scale.set(radius, len, radius);
      d.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), foot.clone().sub(top).normalize());
      d.pool.position.copy(foot);
      d.pool.scale.setScalar(radius);
      // A lured drone is jumpy: it stuns anything that runs through its beam, the rival included.
      if (rival && events && d.lure > 0 && d.rivalCool <= 0 && Math.hypot(d.sx - rival.x, d.sz - rival.z) < radius + 0.4 && Math.abs(rival.y - d.sy) < 3) {
        d.rivalCool = 3.5;
        this.fire(d, rival);
        events.zapRival(d.x, d.y, d.z);
      }
      const alarm = d.mode === 'track';
      const col = alarm ? 0xff4a3a : d.lure > 0 ? 0xc070ff : d.charge > 0.05 ? 0xffb347 : 0xfff1c4;
      d.beamMat.color.setHex(col);
      d.poolMat.color.setHex(col);
      d.eye.color.setHex(col);
      d.poolMat.opacity = 0.45 + (inBeam ? 0.25 : 0) + (alarm ? Math.sin(time * 14) * 0.1 : 0);
      const near = Math.hypot(d.x - player.x, d.z - player.z);
      this.nearest = Math.min(this.nearest, near);
      this.threat = Math.max(this.threat, alarm ? 0.6 + d.aim * 0.4 : d.charge * 0.6);
      order.push(d);
    }
    // The real lights go to the drones nearest the courier.
    order.sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z));
    for (let i = 0; i < this.lights.length; i += 1) {
      const light = this.lights[i];
      const d = order[i];
      if (!d) { light.visible = false; continue; }
      light.visible = true;
      light.position.set(d.x, d.y - 0.4, d.z);
      light.target.position.set(d.sx, d.sy, d.sz);
      light.color.copy(d.beamMat.color);
      const len = Math.hypot(d.x - d.sx, d.y - d.sy, d.z - d.sz);
      light.angle = Math.min(0.9, Math.atan2(patrol.radius, len) * 1.05);
      light.distance = len + 12;
    }
  }

  /** Pose the drones on the title screen. */
  hover(time: number): void {
    for (const d of this.list) {
      if (!d.active) continue;
      d.group.position.y = d.y + Math.sin(time * 2 + d.sweep) * 0.15;
      for (const r of d.rotors) r.rotation.y += 0.6;
    }
  }

  private fire(d: Drone, p: THREE.Vector3): void {
    this.boltAge = 0;
    for (let i = 0; i < 12; i += 1) {
      const t = i / 11;
      const j = i === 0 || i === 11 ? 0 : 0.35;
      this.boltPos[i * 3] = d.x + (p.x - d.x) * t + (Math.random() - 0.5) * j;
      this.boltPos[i * 3 + 1] = d.y - 0.3 + (p.y + 1.1 - d.y + 0.3) * t + (Math.random() - 0.5) * j;
      this.boltPos[i * 3 + 2] = d.z + (p.z - d.z) * t + (Math.random() - 0.5) * j;
    }
    const attr = this.bolt.geometry.getAttribute('position');
    attr.needsUpdate = true;
  }
}
