// The two places every job is about: the parcel waiting on a roof (an amber
// crate under a pillar of light) and the drop (a green beacon and a ring).
import * as THREE from 'three';

export interface Mark {
  group: THREE.Group;
  light: THREE.PointLight;
  place(x: number, y: number, z: number): void;
  update(time: number): void;
}

function pillar(color: number): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 60, 20, 1, true), mat);
  mesh.position.y = 30;
  return mesh;
}

export function buildParcel(): Mark {
  const group = new THREE.Group();
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.55), new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.8 }));
  crate.castShadow = true;
  const tape = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.57), new THREE.MeshStandardMaterial({ color: 0xffa640, emissive: 0xff8a20, emissiveIntensity: 2 }));
  const holder = new THREE.Group();
  holder.add(crate, tape);
  holder.position.y = 0.6;
  group.add(holder);
  group.add(pillar(0xffa640));
  const light = new THREE.PointLight(0xffa640, 20, 10, 2);
  light.position.y = 1.4;
  group.add(light);
  return {
    group,
    light,
    place(x, y, z) { group.position.set(x, y, z); },
    update(time) {
      holder.rotation.y = time * 1.2;
      holder.position.y = 0.6 + Math.sin(time * 2.5) * 0.1;
    },
  };
}

export function buildBeacon(): Mark {
  const group = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x5dff8f, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.4, 48).rotateX(-Math.PI / 2), ringMat);
  ring.position.y = 0.06;
  group.add(ring);
  const inner = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 40).rotateX(-Math.PI / 2), ringMat);
  inner.position.y = 0.07;
  group.add(inner);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0x30343c, metalness: 0.8, roughness: 0.3 }));
  post.position.y = 1.1;
  post.castShadow = true;
  group.add(post);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5dff8f, toneMapped: false }));
  lamp.position.y = 2.3;
  group.add(lamp);
  group.add(pillar(0x5dff8f));
  const light = new THREE.PointLight(0x5dff8f, 18, 10, 2);
  light.position.y = 2.2;
  group.add(light);
  return {
    group,
    light,
    place(x, y, z) { group.position.set(x, y, z); },
    update(time) {
      const s = 1 + (time * 0.8) % 1 * 0.25;
      inner.scale.setScalar(1 + ((time * 0.9) % 1) * 1.8);
      ring.scale.setScalar(s);
      ringMat.opacity = 0.6 + Math.sin(time * 4) * 0.2;
    },
  };
}
