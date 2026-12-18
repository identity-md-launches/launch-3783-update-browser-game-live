// A courier, built from primitives: hooded jacket, helmet with a visor strip,
// a messenger bag that glows when a parcel is inside, and limbs that swing
// through a run cycle, tuck in a jump, reach up on a zip-line and hoist on a vault.
import * as THREE from 'three';

export interface Pose {
  time: number;
  /** 0 standing, 1 full run, more while sprinting. */
  speed: number;
  air: boolean;
  hang: boolean;
  vault: number;
  carrying: boolean;
  hurt: number;
}

export interface Figure {
  group: THREE.Group;
  /** The parcel glow colour. */
  bag: THREE.MeshStandardMaterial;
  update(dt: number, pose: Pose): void;
}

function limb(length: number, radius: number, material: THREE.Material): { pivot: THREE.Group; lower: THREE.Group } {
  const pivot = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length * 0.5 - radius, 4, 8), material);
  upper.position.y = -length * 0.25;
  upper.castShadow = true;
  pivot.add(upper);
  const lower = new THREE.Group();
  lower.position.y = -length * 0.5;
  const fore = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.9, length * 0.5 - radius, 4, 8), material);
  fore.position.y = -length * 0.25;
  fore.castShadow = true;
  lower.add(fore);
  pivot.add(lower);
  return { pivot, lower };
}

export function buildCourier(jacket: number, trim: number, visor: number): Figure {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const jacketMat = new THREE.MeshStandardMaterial({ color: jacket, roughness: 0.35, metalness: 0.1, envMapIntensity: 2 });
  const trimMat = new THREE.MeshStandardMaterial({ color: trim, emissive: trim, emissiveIntensity: 1.6, roughness: 0.4 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.7 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: visor, emissiveIntensity: 2.2 });
  const bag = new THREE.MeshStandardMaterial({ color: 0x2a2a30, emissive: 0x000000, emissiveIntensity: 1, roughness: 0.6 });

  const hips = new THREE.Group();
  hips.position.y = 0.95;
  body.add(hips);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.42, 4, 10), jacketMat);
  torso.position.y = 0.33;
  torso.castShadow = true;
  hips.add(torso);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.3), trimMat);
  stripe.position.y = 0.2;
  hips.add(stripe);
  const head = new THREE.Group();
  head.position.y = 0.78;
  hips.add(head);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), darkMat);
  helmet.castShadow = true;
  head.add(helmet);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.08), visorMat);
  strip.position.set(0, 0.0, 0.14);
  head.add(strip);
  const satchel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.18), bag);
  satchel.position.set(0, 0.28, -0.26);
  satchel.castShadow = true;
  hips.add(satchel);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.025, 6, 16), darkMat);
  strap.position.set(0, 0.35, 0);
  strap.rotation.set(0, Math.PI / 2, 0.7);
  hips.add(strap);

  const armL = limb(0.62, 0.065, jacketMat);
  const armR = limb(0.62, 0.065, jacketMat);
  armL.pivot.position.set(0.28, 0.55, 0);
  armR.pivot.position.set(-0.28, 0.55, 0);
  hips.add(armL.pivot, armR.pivot);
  const legL = limb(0.9, 0.085, darkMat);
  const legR = limb(0.9, 0.085, darkMat);
  legL.pivot.position.set(0.12, 0, 0);
  legR.pivot.position.set(-0.12, 0, 0);
  hips.add(legL.pivot, legR.pivot);
  for (const leg of [legL, legR]) {
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.26), trimMat);
    shoe.position.set(0, -0.47, 0.05);
    leg.lower.add(shoe);
  }

  let phase = 0;
  let lean = 0;
  return {
    group,
    bag,
    update(dt, pose) {
      const run = Math.min(1.4, pose.speed);
      phase += dt * (4 + run * 8);
      const s = Math.sin(phase);
      const c = Math.cos(phase);
      lean += ((pose.hang ? 0 : run * 0.22) - lean) * Math.min(1, dt * 8);
      body.rotation.x = lean;
      if (pose.hang) {
        armL.pivot.rotation.set(Math.PI, 0, -0.15);
        armR.pivot.rotation.set(Math.PI, 0, 0.15);
        armL.lower.rotation.x = 0; armR.lower.rotation.x = 0;
        legL.pivot.rotation.x = 0.5 + s * 0.1; legR.pivot.rotation.x = 0.3 - s * 0.1;
        legL.lower.rotation.x = 0.6; legR.lower.rotation.x = 0.5;
        hips.position.y = 0.95;
      } else if (pose.vault > 0) {
        const v = pose.vault;
        armL.pivot.rotation.set(-2.4 + v * 1.6, 0, 0); armR.pivot.rotation.set(-2.4 + v * 1.6, 0, 0);
        armL.lower.rotation.x = -0.3; armR.lower.rotation.x = -0.3;
        legL.pivot.rotation.x = -1.2 * (1 - v); legR.pivot.rotation.x = -0.6 * (1 - v);
        legL.lower.rotation.x = 1.4 * (1 - v); legR.lower.rotation.x = 1.0;
        hips.position.y = 0.85;
      } else if (pose.air) {
        armL.pivot.rotation.set(-1.0, 0, 0.3); armR.pivot.rotation.set(0.6, 0, -0.3);
        armL.lower.rotation.x = -0.6; armR.lower.rotation.x = -0.4;
        legL.pivot.rotation.x = -0.9; legR.pivot.rotation.x = 0.4;
        legL.lower.rotation.x = 1.3; legR.lower.rotation.x = 0.6;
        hips.position.y = 0.95;
      } else {
        const swing = 0.15 + run * 0.75;
        armL.pivot.rotation.set(s * swing, 0, 0.12);
        armR.pivot.rotation.set(-s * swing, 0, -0.12);
        armL.lower.rotation.x = -0.4 - run * 0.8;
        armR.lower.rotation.x = -0.4 - run * 0.8;
        legL.pivot.rotation.x = -s * swing;
        legR.pivot.rotation.x = s * swing;
        legL.lower.rotation.x = Math.max(0, c) * run * 1.4 + 0.05;
        legR.lower.rotation.x = Math.max(0, -c) * run * 1.4 + 0.05;
        hips.position.y = 0.95 - run * 0.06 + Math.abs(c) * run * 0.07 + (run < 0.05 ? Math.sin(pose.time * 2) * 0.01 : 0);
      }
      head.rotation.x = -lean * 0.6;
      if (pose.carrying) {
        bag.emissive.setRGB(1, 0.55, 0.12);
        bag.emissiveIntensity = 1.2 + Math.sin(pose.time * 5) * 0.4;
      } else {
        bag.emissive.setRGB(0, 0, 0);
      }
      jacketMat.emissive.setRGB(pose.hurt * 0.8, 0, 0);
    },
  };
}
