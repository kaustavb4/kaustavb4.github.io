// Shared materials and building blocks for the 3D world.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Pt } from './morph';

export const mat = {
  metal: new THREE.MeshStandardMaterial({ color: 0xf2f4f7, metalness: 1, roughness: 0.14 }),
  resin: new THREE.MeshPhysicalMaterial({ color: 0xe62a00, roughness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25 }),
  curing: new THREE.MeshPhysicalMaterial({ color: 0xe62a00, roughness: 0.35, clearcoat: 0.5 }), // the part in the printer
  pvc: new THREE.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.55, side: THREE.DoubleSide }),
  black: new THREE.MeshStandardMaterial({ color: 0x17151a, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x5f8ba8, roughness: 0.45, metalness: 0.15 }),
  slate: new THREE.MeshStandardMaterial({ color: 0x595d64, roughness: 0.5, metalness: 0.15 }),
  violet: new THREE.MeshStandardMaterial({ color: 0x3b1fd6, roughness: 0.4, metalness: 0.1 }),
  glow: new THREE.MeshStandardMaterial({ color: 0x8f7bff, emissive: 0x6a4dff, emissiveIntensity: 2.2 }),
  lamp: new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xffe9a8, emissiveIntensity: 1.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, roughness: 0.05, depthWrite: false }),
  liquid: new THREE.MeshPhysicalMaterial({ color: 0xf03a0c, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }),
  beam: new THREE.MeshBasicMaterial({ color: 0x5a3dff, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }),
  ink: new THREE.MeshBasicMaterial({ color: 0x17130a }),
};

export function setDark(on: boolean) {
  for (const m of [mat.resin, mat.curing]) {
    m.emissive.set(on ? 0xff4310 : 0x000000);
    m.emissiveIntensity = on ? 0.75 : 0;
  }
  mat.pvc.emissive.set(on ? 0x5b6cff : 0x000000); // white plastics fluoresce blue
  mat.pvc.emissiveIntensity = on ? 0.45 : 0;
  mat.violet.emissive.set(on ? 0x3b1fd6 : 0x000000);
  mat.black.color.set(on ? 0x2a2440 : 0x17151a);
  mat.ink.color.set(on ? 0x8a7cc8 : 0x17130a);
}

type Parent = THREE.Object3D;
type V3 = [number, number, number];

export function add(parent: Parent, geo: THREE.BufferGeometry, m: THREE.Material, pos: V3 = [0, 0, 0], rot: V3 = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(...pos);
  mesh.rotation.set(...rot);
  mesh.castShadow = !m.transparent;
  mesh.receiveShadow = !m.transparent;
  parent.add(mesh);
  return mesh;
}
export const box = (w: number, h: number, d: number, r = 0.06) =>
  new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2));
export const cyl = (r: number, h: number, r2 = r) => new THREE.CylinderGeometry(r2, r, h, 32);
export const ball = (r: number) => new THREE.SphereGeometry(r, 28, 20);

/** A set of straight bars, moved every frame by their end points. */
export class Rods {
  mesh: THREE.InstancedMesh;
  private o = new THREE.Object3D();
  constructor(parent: Parent, count: number, m: THREE.Material, private w = 0.07, private d = 0.07) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, count);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    parent.add(this.mesh);
  }
  set(i: number, a: Pt, b: Pt, z: number) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    this.o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z);
    this.o.rotation.z = Math.atan2(dy, dx);
    this.o.scale.set(Math.hypot(dx, dy) + this.w, this.w, this.d);
    this.o.updateMatrix();
    this.mesh.setMatrixAt(i, this.o.matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Sweeps an oval section along flat paths; used for the parts that change shape. */
export class Sweep {
  geo = new THREE.BufferGeometry();
  private pos: Float32Array;
  constructor(paths: number, private len: number, private closed: boolean, private u: number, private v: number, private sides = 10) {
    this.pos = new Float32Array(paths * len * sides * 3);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const idx: number[] = [];
    for (let p = 0; p < paths; p++)
      for (let i = 0; i < (closed ? len : len - 1); i++)
        for (let j = 0; j < sides; j++) {
          const at = (a: number, b: number) => (p * len + (a % len)) * sides + (b % sides);
          idx.push(at(i, j), at(i, j + 1), at(i + 1, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1));
        }
    this.geo.setIndex(idx);
  }
  update(paths: Pt[][]) {
    let n = 0;
    for (const path of paths)
      for (let i = 0; i < this.len; i++) {
        const prev = path[this.closed ? (i - 1 + this.len) % this.len : Math.max(0, i - 1)];
        const next = path[this.closed ? (i + 1) % this.len : Math.min(this.len - 1, i + 1)];
        const tx = next[0] - prev[0];
        const ty = next[1] - prev[1];
        const l = Math.hypot(tx, ty) || 1;
        for (let j = 0; j < this.sides; j++) {
          const a = (j / this.sides) * Math.PI * 2;
          const c = Math.cos(a) * this.u;
          this.pos[n++] = path[i][0] + (ty / l) * c;
          this.pos[n++] = path[i][1] - (tx / l) * c;
          this.pos[n++] = Math.sin(a) * this.v;
        }
      }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.geo.computeBoundingSphere();
  }
}
