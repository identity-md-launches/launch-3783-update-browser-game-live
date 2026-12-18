// The city: a district of rooftops split by an avenue each way, the street far
// below, the skyline around it, the rain, neon, traffic and lightning. It also
// answers the physics questions the courier asks: what is underfoot, what is in
// the way, and where a camera ray first meets a wall.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Kit } from '../platform/kit/types';
import { facadeTexture, glassTexture, roofTexture, signTexture, streetTexture, type Facade } from './citytex';
import { makeRng } from './textures';

/** A solid box of the city: a building, a roof slab, a vent, a tank, a skylight. */
export interface Solid {
  minX: number; maxX: number; minZ: number; maxZ: number;
  bottom: number; top: number;
  /** Index into `glass`, or -1. */
  glass: number;
  /** The roof this belongs to, or -1. */
  roof: number;
}

export interface Glass {
  solid: Solid;
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  /** 0 whole, 1 about to give. */
  crack: number;
  /** Seconds until it is replaced, 0 while whole. */
  broken: number;
  x: number; z: number; top: number;
}

export interface Zip {
  /** Top of the high mast, where the rider hooks on. */
  a: THREE.Vector3;
  /** The low end. */
  b: THREE.Vector3;
  dir: THREE.Vector3;
  length: number;
  /** The roof the high mast stands on: where the rider clips on. */
  base: number;
}

export interface Roof {
  x: number; z: number; top: number;
  hw: number; hd: number;
  col: number; row: number;
  /** A clear spot on the roof for a parcel or a beacon. */
  siteX: number; siteZ: number;
  skylight: boolean;
}

export interface City {
  solids: Solid[];
  roofs: Roof[];
  glass: Glass[];
  zips: Zip[];
  startRoof: number;
  /** Support under a circle at feet height `feetY`: the highest top no more than `step` above the feet. 0 is the street. */
  ground(x: number, z: number, r: number, feetY: number, step: number): number;
  /** The solid `ground` last stood on, or null for the street. */
  support: Solid | null;
  /** Push a body out of anything taller than `step` above its feet. Returns the highest thing it was pushed from, or null. */
  push(p: THREE.Vector3, r: number, height: number, step: number): Solid | null;
  /** First hit along from → to as a fraction 0..1 (1 if nothing). */
  ray(from: THREE.Vector3, to: THREE.Vector3): number;
  /** Lightning, rain, traffic, glass. `focus` is where the rain is centred. */
  update(dt: number, time: number, focus: THREE.Vector3, quality: number): void;
  /** Lightning brightness 0..1 this frame, for sound and the HUD. */
  flash: number;
  /** True on the frame a lightning strike starts. */
  struck: boolean;
  reset(): void;
  sun: THREE.DirectionalLight;
}

export const COLS = [-56, -42, -28, -14, 10, 24, 38, 52];
const STREET = 0;

function boxSolid(x: number, z: number, hw: number, hd: number, bottom: number, top: number, roof: number, glass = -1): Solid {
  return { minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, bottom, top, glass, roof };
}

/** Scale a box's uvs so a texture tile covers `tile` metres on every face. */
function tiledBox(w: number, h: number, d: number, tile: number, roofTile: number): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.getAttribute('uv');
  for (let face = 0; face < 6; face += 1) {
    let su = 1;
    let sv = 1;
    if (face < 2) { su = d / tile; sv = h / tile; } else if (face < 4) { su = w / roofTile; sv = d / roofTile; } else { su = w / tile; sv = h / tile; }
    for (let i = 0; i < 4; i += 1) {
      const k = face * 4 + i;
      uv.setXY(k, uv.getX(k) * su, uv.getY(k) * sv);
    }
  }
  return geo;
}

export function buildCity(kit: Kit, scene: THREE.Scene): City {
  const rng = makeRng(20261218);
  const high = kit.quality === 'high';
  const low = kit.quality === 'low';

  // ---- sky, fog and light ----------------------------------------------------
  scene.background = new THREE.Color(0x0b1020);
  scene.fog = new THREE.FogExp2(0x101a2c, low ? 0.016 : 0.012);
  const pmrem = new THREE.PMREMGenerator(kit.renderer);
  const envScene = new RoomEnvironment();
  const envMap = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.12;

  const hemi = new THREE.HemisphereLight(0x4a5f8a, 0x120c10, 0.55);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0x8fa6d6, 0.7);
  sun.position.set(30, 60, 20);
  sun.castShadow = true;
  const sm = low ? 1024 : high ? 2048 : 1536;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -30; sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30; sun.shadow.camera.bottom = -30;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 140;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = high ? 2.5 : 1.5;
  scene.add(sun);
  scene.add(sun.target);

  // ---- materials -------------------------------------------------------------
  const facades: Facade[] = [
    facadeTexture(kit, 11, [64, 66, 74], ['#ffcf8a', '#ffb066', '#fff0c8']),
    facadeTexture(kit, 23, [70, 58, 56], ['#ffd59a', '#9fd3ff', '#ffe4b0']),
    facadeTexture(kit, 37, [48, 56, 66], ['#8fd8ff', '#c9f2ff', '#ffc4f0']),
  ];
  const roofTex = roofTexture(kit, 5);
  const roofMat = new THREE.MeshStandardMaterial({ map: roofTex.map, roughnessMap: roofTex.rough, roughness: 1, metalness: 0.15, envMapIntensity: 1.4 });
  const facadeMats = facades.map((f) => new THREE.MeshStandardMaterial({ map: f.map, emissiveMap: f.glow, emissive: 0xffffff, emissiveIntensity: 1.1, roughness: 0.55, metalness: 0.2 }));
  const hidden = new THREE.MeshBasicMaterial({ visible: false });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.6, metalness: 0.5 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x59606b, roughness: 0.35, metalness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x2b2f38, roughness: 0.4, metalness: 0.3 });
  const glassTex = glassTexture(kit, 3);

  const solids: Solid[] = [];
  const roofs: Roof[] = [];
  const glass: Glass[] = [];
  const zips: Zip[] = [];

  // ---- the rooftops ----------------------------------------------------------
  const n = COLS.length;
  const heights: number[] = [];
  for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) heights.push(15 + rng() * 15 + Math.sin(c * 0.9) * 3 + Math.cos(r * 0.7) * 3);
  // Neighbours on the same side of the avenues never differ by more than a mantle can climb.
  const side = (i: number) => (i < 4 ? 0 : 1);
  for (let pass = 0; pass < 12; pass += 1) {
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        const i = r * n + c;
        const near = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
        for (const [rr, cc] of near) {
          if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue;
          if (side(rr) !== side(r) || side(cc) !== side(c)) continue;
          const j = rr * n + cc;
          if (heights[i] > heights[j] + 2.3) heights[i] = heights[j] + 2.3;
        }
      }
    }
  }
  const startCol = 1;
  const startRow = 6;
  let startRoof = 0;
  const buildings = new THREE.Group();
  scene.add(buildings);
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      const x = COLS[c] + (rng() - 0.5) * 1.2;
      const z = COLS[r] + (rng() - 0.5) * 1.2;
      const hw = 5 + rng() * 1.4;
      const hd = 5 + rng() * 1.4;
      const top = Math.round(heights[r * n + c] * 2) / 2;
      const index = roofs.length;
      const isStart = c === startCol && r === startRow;
      if (isStart) startRoof = index;
      const skylight = !isStart && rng() < 0.3;
      const fm = facadeMats[Math.floor(rng() * facadeMats.length)];
      const geo = tiledBox(hw * 2, top, hd * 2, 4, 8);
      const mesh = new THREE.Mesh(geo, [fm, fm, skylight ? hidden : roofMat, darkMat, fm, fm]);
      mesh.position.set(x, top / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      buildings.add(mesh);
      const roof: Roof = { x, z, top, hw, hd, col: c, row: r, siteX: x, siteZ: z, skylight };
      roofs.push(roof);
      if (skylight) {
        // A glass atrium: a ring of roof around a skylight that will not hold a running courier for long.
        const gw = hw * 0.48;
        const gd = hd * 0.48;
        const slabs: Array<[number, number, number, number]> = [
          [x, z - (hd + gd) / 2, hw, (hd - gd) / 2], [x, z + (hd + gd) / 2, hw, (hd - gd) / 2],
          [x - (hw + gw) / 2, z, (hw - gw) / 2, gd], [x + (hw + gw) / 2, z, (hw - gw) / 2, gd],
        ];
        for (const [sx, sz, shw, shd] of slabs) {
          solids.push(boxSolid(sx, sz, shw, shd, top - 0.6, top, index));
          const slab = new THREE.Mesh(tiledBox(shw * 2, 0.6, shd * 2, 4, 8), roofMat);
          slab.position.set(sx, top - 0.3, sz);
          slab.receiveShadow = true;
          slab.castShadow = true;
          buildings.add(slab);
        }
        // Everything below the roof ring, so the building still stops a runner from the side.
        solids.push(boxSolid(x, z, hw, hd, 0, top - 7, index));
        solids.push(boxSolid(x, z - (hd + gd) / 2, hw, (hd - gd) / 2, 0, top - 0.6, index));
        solids.push(boxSolid(x, z + (hd + gd) / 2, hw, (hd - gd) / 2, 0, top - 0.6, index));
        solids.push(boxSolid(x - (hw + gw) / 2, z, (hw - gw) / 2, gd, 0, top - 0.6, index));
        solids.push(boxSolid(x + (hw + gw) / 2, z, (hw - gw) / 2, gd, 0, top - 0.6, index));
        // The atrium below: a warm floor seen through the glass.
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(gw * 2, gd * 2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x3a2a1c, emissive: 0xffa860, emissiveIntensity: 0.35, roughness: 0.4 }));
        floor.position.set(x, top - 6.98, z);
        buildings.add(floor);
        const well = new THREE.Mesh(new THREE.BoxGeometry(gw * 2, 7, gd * 2), new THREE.MeshStandardMaterial({ color: 0x2a2420, emissive: 0x5a3a20, emissiveIntensity: 0.4, side: THREE.BackSide }));
        well.position.set(x, top - 3.5, z);
        buildings.add(well);
        const material = new THREE.MeshStandardMaterial({ map: glassTex, color: 0x9fc4ea, transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0.4, emissive: 0xffffff, emissiveIntensity: 0, depthWrite: false, envMapIntensity: 3 });
        const pane = new THREE.Mesh(new THREE.BoxGeometry(gw * 2, 0.12, gd * 2), material);
        pane.position.set(x, top - 0.06, z);
        buildings.add(pane);
        const solid = boxSolid(x, z, gw, gd, top - 0.2, top, index, glass.length);
        solids.push(solid);
        glass.push({ solid, mesh: pane, material, crack: 0, broken: 0, x, z, top });
        roof.siteX = x;
        roof.siteZ = z + (hd + gd) / 2;
      } else {
        solids.push(boxSolid(x, z, hw, hd, 0, top, index));
        // Roof clutter: air handlers, a stair hut, a water tank. Kept off the middle where parcels land.
        const props = 2 + Math.floor(rng() * 3);
        for (let p = 0; p < props; p += 1) {
          const kind = rng();
          const ang = rng() * Math.PI * 2;
          // Out from the middle, where parcels and beacons stand, and in from the edge.
          const reach = 3.4 + rng() * 1.2;
          const px = Math.max(x - hw + 1.7, Math.min(x + hw - 1.7, x + Math.cos(ang) * reach));
          const pz = Math.max(z - hd + 1.7, Math.min(z + hd - 1.7, z + Math.sin(ang) * reach));
          if (kind < 0.55) {
            const w = 0.8 + rng() * 0.6;
            const h = 0.8 + rng() * 0.6;
            const d = 0.8 + rng() * 0.6;
            const unit = new THREE.Mesh(new THREE.BoxGeometry(w * 2, h, d * 2), metalMat);
            unit.position.set(px, top + h / 2, pz);
            unit.castShadow = true; unit.receiveShadow = true;
            buildings.add(unit);
            const fan = new THREE.Mesh(new THREE.CylinderGeometry(Math.min(w, d) * 0.6, Math.min(w, d) * 0.6, 0.06, 16), darkMat);
            fan.position.set(px, top + h + 0.03, pz);
            buildings.add(fan);
            solids.push(boxSolid(px, pz, w, d, top, top + h, index));
          } else if (kind < 0.8) {
            const hut = new THREE.Mesh(tiledBox(3, 2.6, 3, 4, 8), [facadeMats[0], facadeMats[0], roofMat, darkMat, facadeMats[0], facadeMats[0]]);
            hut.position.set(px, top + 1.3, pz);
            hut.castShadow = true; hut.receiveShadow = true;
            buildings.add(hut);
            const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
            lamp.position.set(px, top + 2.2, pz + 1.55);
            buildings.add(lamp);
            solids.push(boxSolid(px, pz, 1.5, 1.5, top, top + 2.6, index));
          } else {
            const tank = new THREE.Group();
            const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.2, 18), new THREE.MeshStandardMaterial({ color: 0x5b4636, roughness: 0.8 }));
            barrel.position.y = 2.6;
            barrel.castShadow = true;
            const cap = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.8, 18), darkMat);
            cap.position.y = 4.1;
            tank.add(barrel, cap);
            for (let l = 0; l < 4; l += 1) {
              const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.5, 6), metalMat);
              leg.position.set(Math.cos(l * 1.57 + 0.78) * 0.9, 0.75, Math.sin(l * 1.57 + 0.78) * 0.9);
              tank.add(leg);
            }
            tank.position.set(px, top, pz);
            buildings.add(tank);
            solids.push(boxSolid(px, pz, 1.2, 1.2, top + 1.4, top + 3.8, index));
          }
        }
      }
      // A low rim around the roof edge, and an antenna with a red light on the taller ones.
      const rimH = 0.25;
      for (const [rx, rz, rw, rd] of [[x, z - hd, hw, 0.12], [x, z + hd, hw, 0.12], [x - hw, z, 0.12, hd], [x + hw, z, 0.12, hd]]) {
        const rim = new THREE.Mesh(new THREE.BoxGeometry(rw * 2, rimH, rd * 2), rimMat);
        rim.position.set(rx, top + rimH / 2, rz);
        buildings.add(rim);
      }
      if (top > 24 && rng() < 0.6) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 6, 6), metalMat);
        mast.position.set(x + hw - 0.8, top + 3, z - hd + 0.8);
        buildings.add(mast);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2a2a }));
        bulb.position.set(x + hw - 0.8, top + 6.1, z - hd + 0.8);
        bulb.name = 'blink';
        buildings.add(bulb);
      }
    }
  }

  // Nothing in the district moves on its own: work its matrices out once.
  buildings.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); });

  // ---- neon signs on the facades along the avenues -----------------------------
  const neonColors = ['#ff3fa4', '#3ff0ff', '#ffb43f', '#9a6bff', '#5dff8f'];
  const neonLights: THREE.PointLight[] = [];
  let signIndex = 0;
  for (const roof of roofs) {
    if (rng() > 0.45) continue;
    const color = neonColors[signIndex % neonColors.length];
    const tex = signTexture(kit, signIndex, color);
    signIndex += 1;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.05), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0xd8d8d8 }));
    const face = Math.floor(rng() * 4);
    const y = 4 + rng() * Math.max(2, roof.top - 8);
    if (face === 0) { sign.position.set(roof.x, y, roof.z + roof.hd + 0.05); }
    else if (face === 1) { sign.position.set(roof.x, y, roof.z - roof.hd - 0.05); sign.rotation.y = Math.PI; }
    else if (face === 2) { sign.position.set(roof.x + roof.hw + 0.05, y, roof.z); sign.rotation.y = Math.PI / 2; }
    else { sign.position.set(roof.x - roof.hw - 0.05, y, roof.z); sign.rotation.y = -Math.PI / 2; }
    sign.name = 'sign';
    buildings.add(sign);
    // Each lit sign costs every lit pixel a light, so the count follows the quality setting.
    if (neonLights.length < (low ? 3 : high ? 7 : 5) && rng() < 0.7) {
      const light = new THREE.PointLight(new THREE.Color(color), 30, 16, 2);
      const out = new THREE.Vector3(0, 0, 1.4).applyEuler(sign.rotation);
      light.position.copy(sign.position).add(out);
      scene.add(light);
      neonLights.push(light);
    }
  }

  // ---- zip-lines over the avenues --------------------------------------------
  const cableMat = new THREE.LineBasicMaterial({ color: 0x9aa3b5 });
  const roofAt = (c: number, r: number) => roofs[r * n + c];
  const addZip = (from: Roof, to: Roof) => {
    // The high end always gets the taller mast so the ride runs downhill.
    const aTop = Math.max(from.top + 4.2, to.top + 3.6);
    const ax = from.x + Math.sign(to.x - from.x) * (from.hw - 1.4) * (Math.abs(to.x - from.x) > 1 ? 1 : 0);
    const az = from.z + Math.sign(to.z - from.z) * (from.hd - 1.4) * (Math.abs(to.z - from.z) > 1 ? 1 : 0);
    const bx = to.x - Math.sign(to.x - from.x) * (to.hw - 2.5) * (Math.abs(to.x - from.x) > 1 ? 1 : 0);
    const bz = to.z - Math.sign(to.z - from.z) * (to.hd - 2.5) * (Math.abs(to.z - from.z) > 1 ? 1 : 0);
    const a = new THREE.Vector3(ax, aTop, az);
    const b = new THREE.Vector3(bx, to.top + 2.2, bz);
    const dir = b.clone().sub(a);
    const length = dir.length();
    dir.normalize();
    zips.push({ a, b, dir, length, base: from.top });
    const mastA = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, aTop - from.top, 8), metalMat);
    mastA.position.set(ax, (aTop + from.top) / 2, az);
    mastA.castShadow = true;
    const mastB = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 2.4, 8), metalMat);
    mastB.position.set(bx, to.top + 1.2, bz);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0x46e0ff }));
    beacon.position.set(ax, aTop + 0.3, az);
    beacon.name = 'zipBeacon';
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i += 1) {
      const t = i / 16;
      pts.push(new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3(0, -Math.sin(t * Math.PI) * length * 0.015, 0)));
    }
    const cable = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat);
    buildings.add(mastA, mastB, beacon, cable);
  };
  // Across the north–south avenue and the east–west avenue, both ways.
  for (const r of [1, 4, 6]) { addZip(roofAt(3, r), roofAt(4, r)); addZip(roofAt(4, r === 6 ? 5 : r + 1), roofAt(3, r === 6 ? 5 : r + 1)); }
  for (const c of [0, 2, 5, 7]) { addZip(roofAt(c, 3), roofAt(c, 4)); addZip(roofAt(c === 7 ? 6 : c + 1, 4), roofAt(c === 7 ? 6 : c + 1, 3)); }

  // ---- the street, the skyline and the traffic ---------------------------------
  const st = streetTexture(kit, 9);
  st.map.repeat.set(30, 30);
  st.rough.repeat.set(30, 30);
  const street = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: st.map, roughnessMap: st.rough, metalness: 0.3, envMapIntensity: 2 }));
  street.position.y = STREET;
  street.receiveShadow = true;
  scene.add(street);

  const skyCount = low ? 90 : 160;
  const skyGeo = new THREE.BoxGeometry(1, 1, 1);
  const skyTex = facadeTexture(kit, 51, [40, 44, 52], ['#ffcf8a', '#8fd8ff', '#ffe4b0']);
  skyTex.map.repeat.set(3, 10);
  skyTex.glow.repeat.set(3, 10);
  const skyline = new THREE.InstancedMesh(skyGeo, new THREE.MeshStandardMaterial({ map: skyTex.map, emissiveMap: skyTex.glow, emissive: 0xffffff, emissiveIntensity: 1.2, roughness: 0.7 }), skyCount);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < skyCount; i += 1) {
    const ang = (i / skyCount) * Math.PI * 2 + rng() * 0.05;
    const rad = 90 + rng() * 110;
    const h = 30 + rng() * 80;
    const w = 10 + rng() * 14;
    m4.compose(new THREE.Vector3(Math.cos(ang) * rad, h / 2, Math.sin(ang) * rad), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rng() * Math.PI, 0)), new THREE.Vector3(w, h, w));
    skyline.setMatrixAt(i, m4);
  }
  scene.add(skyline);
  // A few landmark towers with lit crowns.
  for (let i = 0; i < 5; i += 1) {
    const ang = i * 1.3 + 0.4;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(6, 8, 150, 6), new THREE.MeshStandardMaterial({ map: skyTex.map, emissiveMap: skyTex.glow, emissive: 0xffffff, emissiveIntensity: 1, roughness: 0.6 }));
    tower.position.set(Math.cos(ang) * 150, 75, Math.sin(ang) * 150);
    scene.add(tower);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(4, 6, 6, 6, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(neonColors[i % neonColors.length]), toneMapped: false, side: THREE.DoubleSide }));
    crown.position.set(tower.position.x, 153, tower.position.z);
    scene.add(crown);
  }

  // Traffic down both avenues: pairs of headlights one way, tail lights the other.
  const cars = low ? 24 : 48;
  const carGeo = new THREE.BoxGeometry(1.9, 0.5, 0.25);
  const carMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const traffic = new THREE.InstancedMesh(carGeo, carMat, cars);
  const carState: Array<{ lane: number; along: number; speed: number; axis: number }> = [];
  for (let i = 0; i < cars; i += 1) {
    const axis = i % 2;
    const dirSign = i % 4 < 2 ? 1 : -1;
    carState.push({ lane: (dirSign > 0 ? 2.5 : -2.5) + (rng() - 0.5), along: rng() * 240 - 120, speed: dirSign * (9 + rng() * 7), axis });
    traffic.setColorAt(i, dirSign > 0 ? new THREE.Color(3, 2.8, 2.2) : new THREE.Color(3, 0.2, 0.15));
  }
  scene.add(traffic);
  const avenue = (COLS[3] + COLS[4]) / 2;

  // Street lamps along the avenues: little suns far below.
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffc98a, toneMapped: false });
  const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.35, 8, 6), lampMat, 40);
  for (let i = 0; i < 40; i += 1) {
    const t = (i % 20) * 12 - 114;
    const sideOff = i % 2 === 0 ? 5.2 : -5.2;
    m4.makeTranslation(i < 20 ? avenue + sideOff : t, 6, i < 20 ? t : avenue + sideOff);
    lamps.setMatrixAt(i, m4);
  }
  scene.add(lamps);

  // ---- rain: streaks that wrap around the focus, drawn by the GPU ----------------
  const drops = low ? 2500 : high ? 9000 : 5500;
  const rainPos = new Float32Array(drops * 2 * 3);
  const rainEnd = new Float32Array(drops * 2);
  for (let i = 0; i < drops; i += 1) {
    const x = rng() * 60;
    const y = rng() * 40;
    const z = rng() * 60;
    for (let k = 0; k < 2; k += 1) {
      rainPos[(i * 2 + k) * 3] = x; rainPos[(i * 2 + k) * 3 + 1] = y; rainPos[(i * 2 + k) * 3 + 2] = z;
      rainEnd[i * 2 + k] = k;
    }
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  rainGeo.setAttribute('aEnd', new THREE.BufferAttribute(rainEnd, 1));
  const rainUniforms = { uTime: { value: 0 }, uFocus: { value: new THREE.Vector3() }, uFlash: { value: 0 } };
  const rainMat = new THREE.ShaderMaterial({
    uniforms: rainUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uFocus;
      varying float vA;
      void main() {
        vec3 box = vec3(60.0, 40.0, 60.0);
        vec3 fall = vec3(2.0, -26.0, 1.0) * uTime;
        vec3 p = mod(position + fall - uFocus + box * 0.5, box) - box * 0.5 + uFocus;
        p += vec3(0.05, -0.9, 0.025) * aEnd;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = (1.0 - aEnd * 0.8) * clamp(1.0 - length(mv.xyz) / 34.0, 0.0, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uFlash;
      varying float vA;
      void main() { gl_FragColor = vec4(vec3(0.55, 0.65, 0.8) * (0.4 + uFlash * 2.0), vA * 0.5); }`,
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  scene.add(rain);

  // Low cloud lit from below by the city.
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0x2a2440, transparent: true, opacity: 0.55, depthWrite: false, fog: false, side: THREE.BackSide });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(320, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), cloudMat);
  scene.add(clouds);

  // Blinking lights and the beacons on the zip-line masts.
  const blinkers: THREE.Object3D[] = [];
  buildings.traverse((o) => { if (o.name === 'blink' || o.name === 'zipBeacon') blinkers.push(o); });

  // ---- queries ------------------------------------------------------------------
  const city: City = {
    solids, roofs, glass, zips, startRoof, sun, flash: 0, struck: false,
    support: null,
    ground(x, z, r, feetY, step) {
      let best = STREET;
      let on: Solid | null = null;
      const rr = r * 0.7;
      for (const s of solids) {
        if (s.glass >= 0 && glass[s.glass].broken > 0) continue;
        if (x + rr < s.minX || x - rr > s.maxX || z + rr < s.minZ || z - rr > s.maxZ) continue;
        if (s.top > feetY + step) continue;
        if (s.top > best) { best = s.top; on = s; }
      }
      city.support = on;
      return best;
    },
    push(p, r, height, step) {
      let ledge: Solid | null = null;
      for (const s of solids) {
        if (s.glass >= 0 && glass[s.glass].broken > 0) continue;
        if (s.top <= p.y + step || s.bottom >= p.y + height) continue;
        const cx = Math.max(s.minX, Math.min(s.maxX, p.x));
        const cz = Math.max(s.minZ, Math.min(s.maxZ, p.z));
        const dx = p.x - cx;
        const dz = p.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          p.x += (dx / d) * (r - d);
          p.z += (dz / d) * (r - d);
        } else {
          const left = p.x - s.minX; const right = s.maxX - p.x; const back = p.z - s.minZ; const front = s.maxZ - p.z;
          const m = Math.min(left, right, back, front);
          if (m === left) p.x = s.minX - r; else if (m === right) p.x = s.maxX + r; else if (m === back) p.z = s.minZ - r; else p.z = s.maxZ + r;
        }
        if (!ledge || s.top > ledge.top) ledge = s;
      }
      return ledge;
    },
    ray(from, to) {
      let best = 1;
      const dx = to.x - from.x; const dy = to.y - from.y; const dz = to.z - from.z;
      for (const s of solids) {
        if (s.glass >= 0) continue;
        let t0 = 0; let t1 = best;
        const axes: Array<[number, number, number, number]> = [[from.x, dx, s.minX, s.maxX], [from.y, dy, s.bottom, s.top], [from.z, dz, s.minZ, s.maxZ]];
        let miss = false;
        for (const [o, d, lo, hi] of axes) {
          if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) { miss = true; break; } continue; }
          let a = (lo - o) / d; let b = (hi - o) / d;
          if (a > b) { const t = a; a = b; b = t; }
          t0 = Math.max(t0, a); t1 = Math.min(t1, b);
          if (t0 > t1) { miss = true; break; }
        }
        if (!miss && t0 < best) best = t0;
      }
      return best;
    },
    update(dt, time, focus, quality) {
      rainUniforms.uTime.value = time;
      (rainUniforms.uFocus.value as THREE.Vector3).copy(focus);
      // Shadows follow the courier.
      sun.position.set(focus.x + 30, focus.y + 50, focus.z + 20);
      sun.target.position.copy(focus);
      // Lightning: a double flicker every so often.
      city.struck = false;
      if (Math.random() < dt / 14) { city.flash = 1; city.struck = true; }
      city.flash = Math.max(0, city.flash - dt * 2.2);
      const flick = city.flash > 0 ? city.flash * (0.6 + 0.4 * Math.sin(time * 60)) : 0;
      hemi.intensity = 0.55 + flick * quality * 2.5;
      rainUniforms.uFlash.value = flick * quality;
      cloudMat.color.setRGB(0.16 + flick * quality * 0.5, 0.14 + flick * quality * 0.5, 0.25 + flick * quality * 0.6);
      for (let i = 0; i < blinkers.length; i += 1) blinkers[i].visible = Math.sin(time * 2.4 + i * 1.7) > -0.2;
      // Traffic.
      for (let i = 0; i < carState.length; i += 1) {
        const c = carState[i];
        c.along += c.speed * dt;
        if (c.along > 130) c.along -= 260;
        if (c.along < -130) c.along += 260;
        if (c.axis === 0) m4.makeTranslation(avenue + c.lane, 0.6, c.along); else m4.makeTranslation(c.along, 0.6, avenue + c.lane);
        if (c.axis === 0) m4.multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2));
        traffic.setMatrixAt(i, m4);
      }
      traffic.instanceMatrix.needsUpdate = true;
      // Glass mends after a while; a cracking pane glows and shivers.
      for (const g of glass) {
        if (g.broken > 0) {
          g.broken -= dt;
          if (g.broken <= 0) { g.broken = 0; g.crack = 0; g.mesh.visible = true; }
        } else {
          g.crack = Math.max(0, g.crack - dt * 0.25);
          g.material.emissiveIntensity = g.crack * 0.8;
          g.material.emissive.setRGB(1, 0.6 + (1 - g.crack) * 0.4, 0.5 + (1 - g.crack) * 0.5);
          g.mesh.position.y = g.top - 0.06 - (g.crack > 0.3 ? Math.random() * 0.03 * g.crack : 0);
        }
      }
      for (const l of neonLights) l.intensity = 30 * (0.85 + 0.15 * Math.sin(time * 17 + l.position.x));
    },
    reset() {
      for (const g of glass) { g.broken = 0; g.crack = 0; g.mesh.visible = true; }
    },
  };
  return city;
}

/** Break a pane: it drops away and is gone until it is replaced. */
export function shatter(g: Glass): void {
  g.broken = 14;
  g.crack = 1;
  g.mesh.visible = false;
}
