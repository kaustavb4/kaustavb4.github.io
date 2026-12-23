// One small working model per stop on the track. Each builder returns a function
// that animates it: t = seconds, wind = how fast the robot is moving.
import * as THREE from 'three';
import { add, ball, box, cyl, mat, Rods, Sweep } from './kit';
import { build as solved, pulse } from './fem';
import { heading, REST, solveLeg, type Joint } from './leg';
import { blend, N, spokes, SPOKES, type Pt } from './morph';

type Tick = (t: number, dt: number, wind: number) => void;
export type Builder = (g: THREE.Group) => Tick;
const TAU = Math.PI * 2;

const printer: Builder = (g) => {
  const LEVEL = 1.75;
  add(g, box(3, 0.6, 2.2, 0.12), mat.black, [0, 0.3, 0]);
  for (const x of [-1.3, 1.3]) add(g, cyl(0.09, 4.4), mat.metal, [x, 2.6, -0.7]);
  add(g, box(3, 0.2, 0.6), mat.black, [0, 4.8, -0.7]);
  add(g, box(1.2, 0.8, 1.5, 0.14), mat.violet, [0, 4.5, 0]);
  add(g, cyl(0.28, 0.3), mat.metal, [0, 4.02, 0.15]);
  add(g, box(2.2, 1.5, 1.6, 0.05), mat.glass, [0, 1.35, 0.1]);
  add(g, box(2.1, 1.1, 1.5, 0.04), mat.liquid, [0, 1.2, 0.1]);

  const frustum = new THREE.CylinderGeometry(0.12, 1.1, 2.15, 4, 1, true);
  frustum.rotateY(Math.PI / 4);
  const beam = add(g, frustum, mat.beam, [0, LEVEL + 1.07, 0.15]);
  beam.scale.z = 0.7;

  // Top-down printing: the stage sinks and each new layer cures at the surface.
  const stage = new THREE.Group();
  g.add(stage);
  add(stage, box(1.5, 0.07, 1.1, 0.03), mat.metal);
  for (const x of [-0.95, 0.95]) add(stage, box(0.07, 2.2, 0.07, 0.02), mat.metal, [x, 1.1, -0.45]);
  add(stage, box(0.5, 0.07, 0.1, 0.02), mat.metal, [-0.85, 0, -0.45]);
  add(stage, box(0.5, 0.07, 0.1, 0.02), mat.metal, [0.85, 0, -0.45]);
  const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
  mat.curing.clippingPlanes = [clip];
  const pts = blend(0, 0);
  const rim = new Sweep(1, N, true, 0.13, 0.34);
  rim.update([pts]);
  const arms = new Sweep(SPOKES, 9, false, 0.07, 0.2, 8);
  arms.update(spokes(pts));
  const part = new THREE.Group();
  part.scale.setScalar(0.44);
  part.position.y = 0.53;
  stage.add(part);
  add(part, rim.geo, mat.curing);
  add(part, arms.geo, mat.curing);

  return (t) => {
    const c = (t % 14) / 14;
    const printing = c < 0.68;
    const depth = printing ? c / 0.68 : 1 - THREE.MathUtils.smoothstep(c, 0.7, 0.8);
    const lift = THREE.MathUtils.smoothstep(c, 0.7, 0.8) * (1 - THREE.MathUtils.smoothstep(c, 0.95, 1));
    stage.position.y = LEVEL - 0.04 - depth * 1.02 + lift * 0.35;
    clip.constant = printing ? LEVEL : 100;
    const kept = printing ? 1 : 1 - THREE.MathUtils.smoothstep(c, 0.88, 0.95); // the finished part shrinks away
    part.visible = kept > 0;
    part.scale.setScalar(0.44 * Math.max(kept, 0.001));
    beam.visible = printing && (t * 1.6) % 1 < 0.65;
  };
};

const tunnel: Builder = (g) => {
  add(g, box(3.6, 1.9, 1.5, 0.04), mat.glass, [0, 2.2, 0]);
  for (const y of [1.2, 3.2]) add(g, box(3.7, 0.1, 1.6, 0.04), mat.black, [0, y, 0]);
  for (const x of [-1.7, 1.7]) add(g, box(0.14, 1.2, 1.4, 0.04), mat.metal, [x, 0.6, 0]);
  const cone = (r1: number, r2: number) => {
    const c = new THREE.CylinderGeometry(r1, r2, 1.1, 4, 1, true);
    c.rotateY(Math.PI / 4);
    c.rotateZ(Math.PI / 2);
    return c;
  };
  add(g, cone(1.9, 1.38), mat.pvc, [-2.35, 2.2, 0]).scale.z = 0.78;
  add(g, cone(1.38, 1.7), mat.pvc, [2.35, 2.2, 0]).scale.z = 0.78;
  const fan = new THREE.Group();
  fan.position.set(2.9, 2.2, 0);
  g.add(fan);
  add(fan, ball(0.2), mat.metal);
  for (let i = 0; i < 5; i++) {
    const b = add(fan, box(0.06, 0.95, 0.3, 0.03), mat.violet);
    b.rotation.set((i / 5) * TAU, 0, 0);
    b.translateY(0.5);
    b.rotateY(0.6);
  }

  // NACA 0018 section
  const s = new THREE.Shape();
  const half = (x: number) => 0.9 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
  const chord = 1.5;
  for (let i = 0; i <= 30; i++) s.lineTo((i / 30) ** 2 * chord, half((i / 30) ** 2) * chord);
  for (let i = 29; i >= 0; i--) s.lineTo((i / 30) ** 2 * chord, -half((i / 30) ** 2) * chord);
  const foil = new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false });
  foil.translate(-0.5, 0, -0.6);
  const wing = add(g, foil, mat.resin, [-0.45, 2.2, 0]);
  add(g, cyl(0.025, 0.95), mat.metal, [1.35, 2.75, 0.2]); // hot-wire probe
  add(g, box(0.2, 0.05, 0.05, 0.02), mat.metal, [1.25, 2.28, 0.2]);

  const ROWS = 9;
  const PER = 24;
  const smoke = new THREE.InstancedMesh(new THREE.SphereGeometry(0.032, 8, 6), mat.pvc, ROWS * PER);
  smoke.frustumCulled = false;
  g.add(smoke);
  const o = new THREE.Object3D();
  let flow = 0;
  return (t, dt, wind) => {
    flow += dt * (0.16 + wind * 0.02);
    fan.rotation.x += dt * 9;
    wing.rotation.z = -0.12 + Math.sin(t * 0.6) * 0.1;
    for (let r = 0; r < ROWS; r++)
      for (let i = 0; i < PER; i++) {
        const u = (i / PER + flow + r * 0.013) % 1;
        const x = -1.7 + u * 3.4;
        const lane = (r - (ROWS - 1) / 2) / ((ROWS - 1) / 2);
        const push = Math.exp(-((x + 0.35) ** 2) / 0.5) * 0.24 * Math.sign(lane || 1) * (1 - Math.abs(lane) * 0.8);
        const wake = Math.max(0, x - 0.5) * (1 - Math.min(1, Math.abs(lane) * 1.6)) * 0.22;
        o.position.set(x, 2.2 + lane * 0.8 + push + Math.sin(x * 9 - t * 7 + r * 2) * wake, 0.35 + Math.cos(x * 7 - t * 6 + r) * wake);
        const size = 1 - Math.abs(u - 0.5) * 0.6;
        o.scale.set(size * 1.9, size, size);
        o.updateMatrix();
        smoke.setMatrixAt(r * PER + i, o.matrix);
      }
    smoke.instanceMatrix.needsUpdate = true;
  };
};

const turbine: Builder = (g) => {
  add(g, cyl(0.8, 0.12, 0.6), mat.metal, [0, 0.06, 0]);
  add(g, cyl(0.1, 2), mat.metal, [0, 1, 0]);
  add(g, cyl(0.28, 0.8), mat.pvc, [0, 1.9, 0]);
  const rotor = new THREE.Group();
  rotor.position.y = 2.6;
  g.add(rotor);
  add(rotor, cyl(0.42, 0.14), mat.pvc);
  add(rotor, ball(0.09), mat.metal, [0, 0.1, 0]);
  const blade = new THREE.CylinderGeometry(0.36, 0.36, 3, 24, 1, true, 0, 3.5);
  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i / 3) * TAU;
    rotor.add(arm);
    add(arm, box(1, 0.07, 0.1, 0.02), mat.metal, [0.8, 0, 0]);
    add(arm, blade, mat.pvc, [1.35, 0.1, 0], [0, 0.5, 0]);
  }
  // Battery and the lights it runs
  add(g, box(0.8, 0.5, 0.5, 0.08), mat.violet, [2.1, 0.25, 0.4]);
  add(g, cyl(0.05, 2.4), mat.black, [2.6, 1.2, -0.6]);
  const bulb = add(g, ball(0.24), mat.lamp.clone(), [2.6, 2.6, -0.6]);
  const lamp = bulb.material as THREE.MeshStandardMaterial;
  let speed = 1;
  return (_t, dt, wind) => {
    speed += (1.2 + wind * 1.1 - speed) * Math.min(1, dt * 1.5);
    rotor.rotation.y += dt * speed;
    lamp.emissiveIntensity = Math.min(2.6, speed * 0.6);
  };
};

const crane: Builder = (g) => {
  add(g, box(3, 0.18, 1.5, 0.05), mat.violet, [0, 0.75, 0]);
  const wheels = [-1.1, 1.1].flatMap((x) =>
    [0.8, -0.8].map((z) => {
      const w = add(g, cyl(0.4, 0.24), mat.black, [x, 0.4, z], [Math.PI / 2, 0, 0]);
      add(w, cyl(0.24, 0.28), mat.pvc);
      add(w, box(0.36, 0.3, 0.06, 0.02), mat.metal);
      return w;
    }),
  );
  const truss = new Rods(g, 44, mat.pvc, 0.07, 0.07);
  let n = 0;
  for (const z of [-0.25, 0.25]) {
    for (const x of [-0.75, -0.25]) truss.set(n++, [x, 0.8], [x, 3.4], z);
    for (let i = 0; i < 5; i++) truss.set(n++, [i % 2 ? -0.25 : -0.75, 0.8 + i * 0.52], [i % 2 ? -0.75 : -0.25, 1.32 + i * 0.52], z);
    for (const y of [3.4, 3.85]) truss.set(n++, [-2, y], [2.2, y], z);
    for (let i = 0; i < 8; i++) truss.set(n++, [-2 + i * 0.525, i % 2 ? 3.85 : 3.4], [-1.475 + i * 0.525, i % 2 ? 3.4 : 3.85], z);
  }
  truss.mesh.count = n;
  add(g, box(0.5, 0.3, 0.7, 0.05), mat.black, [0.7, 0.98, 0]); // controller
  const weight = add(g, box(0.55, 0.6, 0.75, 0.06), mat.metal, [-1.5, 3.2, 0]);
  const trolley = add(g, box(0.4, 0.2, 0.7, 0.04), mat.black, [1, 3.3, 0]);
  const cable = add(g, cyl(0.018, 1), mat.ink);
  const load = add(g, box(0.6, 0.6, 0.6, 0.06), mat.resin);
  return (t) => {
    const reach = 0.5 - 0.5 * Math.cos(t * 0.7);
    const x = 0.85 + reach * 1.15;
    const y = 1.35 + (0.5 - 0.5 * Math.cos(t * 1.4)) * 0.9;
    const sway = Math.sin(t * 2.1) * 0.04;
    trolley.position.x = x;
    weight.position.x = -0.95 - reach * 0.85;
    load.position.set(x + sway, y, 0);
    cable.position.set(x + sway / 2, (3.3 + y) / 2, 0);
    cable.scale.y = 3.3 - y;
    g.position.z = -1.2;
    wheels.forEach((w) => (w.rotation.y = Math.sin(t * 0.35) * 0.4));
  };
};

/** A flat plate or link: rounded around its pin holes, with a window if it has three. */
function plate(pins: { at: Pt; r: number }[], depth: number) {
  const [a, b, c] = pins.map((p) => p.at);
  if (c && (b[0] - a[0]) * (c[1] - a[1]) < (b[1] - a[1]) * (c[0] - a[0])) pins = [...pins].reverse();
  const n = pins.length;
  // Outward direction of the straight edge that leaves pin i.
  const out = (i: number) => {
    const p = pins[i % n];
    const q = pins[(i + 1) % n];
    return heading(p.at, q.at) - Math.acos((p.r - q.r) / Math.hypot(q.at[0] - p.at[0], q.at[1] - p.at[1]));
  };
  const shape = new THREE.Shape();
  pins.forEach((p, i) => shape.absarc(p.at[0], p.at[1], p.r, out(i + n - 1), out(i), false));
  if (c) {
    const side = [0, 1, 2].map((i) => Math.hypot(pins[(i + 1) % 3].at[0] - pins[(i + 2) % 3].at[0], pins[(i + 1) % 3].at[1] - pins[(i + 2) % 3].at[1]));
    const round = side[0] + side[1] + side[2];
    const mid = [0, 1].map((k) => pins.reduce((sum, p, i) => sum + (p.at[k] * side[i]) / round, 0));
    const [p, q, r] = pins.map(({ at }) => new THREE.Vector2(mid[0] + (at[0] - mid[0]) * 0.52, mid[1] + (at[1] - mid[1]) * 0.52));
    shape.holes.push(new THREE.Path([p, r, q]));
  }
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -depth / 2);
}

const table: Builder = (g) => {
  const S = 0.0024;
  const TOP = 1.72; // table top above the crank
  const hip: Pt = [REST.C[0] * S, REST.C[1] * S];
  const bot = new THREE.Group();
  g.add(bot);
  add(bot, box(4.4, 0.16, 2.3, 0.07), mat.pvc, [0, TOP, 0]);
  add(bot, box(2.1, 0.16, 1.1, 0.05), mat.black, [0, 0, 0]);
  for (const x of [hip[0], -hip[0]]) {
    for (const z of [-0.45, 0.45]) add(bot, cyl(0.05, TOP), mat.metal, [x, TOP / 2, z]);
    add(bot, cyl(0.035, 2.12), mat.metal, [x, hip[1], 0], [Math.PI / 2, 0, 0]);
  }
  add(bot, cyl(0.045, 2.12), mat.metal, [0, 0, 0], [Math.PI / 2, 0, 0]);
  add(bot, cyl(0.22, 0.3), mat.violet, [-1.2, TOP + 0.23, 0.4]); // a mug, since it is a table
  add(bot, new THREE.TorusGeometry(0.12, 0.035, 10, 20), mat.violet, [-0.97, TOP + 0.23, 0.4]);
  const eye = add(bot, box(0.5, 0.22, 0.3, 0.06), mat.black, [1.9, TOP - 0.17, 0.7]);
  add(eye, ball(0.07), mat.glow, [0.1, 0, 0.15]);

  // Two mirrored legs share each crank; four cranks make eight legs.
  const legs = [-0.96, -0.7, 0.7, 0.96].flatMap((z) =>
    [0, Math.PI].map((flip) => ({ z, flip, phase: (Math.abs(z) > 0.8 ? 0 : Math.PI) + (z > 0 ? Math.PI / 2 : 0) })),
  );
  // Each part turns about its first joint. Layers and colors follow the CAD model.
  const part = (from: Joint, pins: Joint[], m: THREE.Material, layer: number, big = 20) => {
    const geo = plate(pins.map((j) => ({ at: [(REST[j][0] - REST[from][0]) * S, (REST[j][1] - REST[from][1]) * S], r: (j === 'H' ? 40 : big) * S })), 0.04);
    const mesh = new THREE.InstancedMesh(geo, m, legs.length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    bot.add(mesh);
    return { mesh, from, to: pins.find((j) => j !== from)!, layer };
  };
  const parts = [
    part('C', ['C', 'A', 'B'], mat.steel, 1),
    part('M', ['F', 'G', 'H'], mat.slate, 1, 22),
    part('O', ['O', 'D'], mat.steel, 2),
    part('D', ['D', 'A'], mat.pvc, 0),
    part('B', ['B', 'G'], mat.violet, 0),
    part('C', ['C', 'M'], mat.violet, 0),
    part('D', ['D', 'F'], mat.resin, -1),
  ];
  const held: Joint[] = ['A', 'B', 'D', 'F', 'G', 'M', 'H'];
  const pins = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.02, 0.02, 0.15, 12).rotateX(Math.PI / 2), mat.metal, legs.length * held.length);
  pins.frustumCulled = false;
  bot.add(pins);

  const side = new THREE.Object3D(); // a leg's own frame; mirrored legs are turned around
  const o = new THREE.Object3D();
  side.add(o);
  return (t) => {
    let low = 0;
    legs.forEach(({ z, flip, phase }, n) => {
      const a = phase - t * 1.9;
      const { joints } = solveLeg(flip ? Math.PI - a : a);
      side.position.z = z;
      side.rotation.y = flip;
      side.updateMatrix();
      const put = (mesh: THREE.InstancedMesh, i: number, [x, y]: Pt, layer: number, spin: number) => {
        o.position.set(x * S, y * S, layer * 0.045);
        o.rotation.z = spin;
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix.premultiply(side.matrix));
      };
      for (const p of parts) put(p.mesh, n, joints[p.from], p.layer, heading(joints[p.from], joints[p.to]) - heading(REST[p.from], REST[p.to]));
      held.forEach((j, k) => put(pins, n * held.length + k, joints[j], 0, 0));
      low = Math.min(low, joints.H[1] * S);
    });
    for (const p of parts) p.mesh.instanceMatrix.needsUpdate = true;
    pins.instanceMatrix.needsUpdate = true;
    bot.position.y = 40 * S - low;
    bot.position.x = Math.sin(t * 0.3) * 0.5;
  };
};

/** The bracket from the FEM Visualizer, hung from a test frame. */
const stress: Builder = (g) => {
  const S = 2.9;
  const TOP = 4.1; // height the bracket hangs from
  const part = solved();
  part.holder.scale.setScalar(S);
  part.holder.position.set(0.55, TOP - (1 + part.holder.children[0].position.y) * S, 0);
  g.add(part.holder);
  const wall = part.holder.position.x + (0.175 + part.holder.children[0].position.x) * S; // middle of the held edge
  add(g, box(4, 0.2, 1.7, 0.08), mat.metal, [0.2, 0.1, 0]);
  add(g, box(0.3, TOP + 0.49, 0.5, 0.06), mat.metal, [-1.6, (TOP + 0.69) / 2, 0]);
  add(g, box(wall + 2.5, 0.3, 0.5, 0.06), mat.metal, [(wall - 1) / 2, TOP + 0.44, 0]);
  return (t) => part.set(0.35 + 0.65 * pulse(t)); // never fully unloaded, so its colors always show
};

const racer: Builder = (g) => {
  const s = new THREE.Shape();
  s.moveTo(-2, 0.3);
  s.lineTo(2.1, 0.32);
  s.quadraticCurveTo(2.9, 0.4, 2.95, 0.55);
  s.quadraticCurveTo(2.2, 0.85, 1.1, 1.05);
  s.lineTo(0.75, 0.92);
  s.lineTo(-0.35, 0.82);
  s.lineTo(-0.6, 1.25);
  s.quadraticCurveTo(-1.4, 1.1, -2, 0.8);
  const tub = new THREE.ExtrudeGeometry(s, { depth: 0.7, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.14, bevelSegments: 4, curveSegments: 20 });
  tub.translate(0, 0, -0.35);
  // Woven carbon fibre
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      x.fillStyle = (i + j) % 4 < 2 ? '#3a3a42' : '#16161a';
      x.fillRect(i * 16, j * 16, 16, 16);
    }
  const weave = new THREE.CanvasTexture(c);
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  weave.repeat.set(3, 3);
  weave.colorSpace = THREE.SRGBColorSpace;
  weave.anisotropy = 8;
  const carbon = new THREE.MeshPhysicalMaterial({ map: weave, roughness: 0.45, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
  add(g, tub, carbon, [0, 0.15, 0]);
  add(g, box(0.75, 0.07, 2.5, 0.03), mat.resin, [2.85, 0.32, 0]);
  for (const z of [-1.25, 1.25]) add(g, box(0.8, 0.4, 0.05, 0.02), mat.resin, [2.85, 0.45, z]);
  add(g, box(0.75, 0.07, 1.9, 0.03), mat.resin, [-2.15, 1.75, 0], [0, 0, 0.2]);
  for (const z of [-0.95, 0.95]) add(g, box(0.8, 0.8, 0.05, 0.02), mat.resin, [-2.15, 1.5, z]);
  add(g, new THREE.TorusGeometry(0.42, 0.05, 12, 32, Math.PI), mat.metal, [-0.6, 1.35, 0], [0, Math.PI / 2, 0]);
  add(g, ball(0.24), mat.pvc, [-0.3, 1.35, 0]);
  add(g, new THREE.TorusGeometry(0.16, 0.035, 10, 24), mat.black, [0.5, 1.2, 0], [0, Math.PI / 2, 0]);
  const arms = new Rods(g, 4, mat.metal, 0.06, 2.1);
  [[1.75, 0.4], [1.75, 0.7], [-1.55, 0.4], [-1.55, 0.7]].forEach(([px, py], i) => arms.set(i, [px, py], [px + 0.02, py], 0));
  const wheels = [1.75, -1.55].flatMap((px) =>
    [1.1, -1.1].map((z) => {
      const w = add(g, cyl(0.55, 0.42), mat.black, [px, 0.55, z], [Math.PI / 2, 0, 0]);
      add(w, cyl(0.32, 0.45), mat.metal);
      for (let i = 0; i < 3; i++) add(w, box(0.6, 0.47, 0.07, 0.02), mat.black, [0, 0, 0], [0, (i / 3) * Math.PI, 0]);
      return w;
    }),
  );
  return (_t, dt, wind) => wheels.forEach((w) => (w.rotation.y -= dt * wind * 1.2));
};

const airfield: Builder = (g) => {
  const plane = new THREE.Group();
  plane.rotation.set(0, -0.35, 0.09);
  g.add(plane);
  const hull = new THREE.LatheGeometry(
    [[0, -2.2], [0.1, -2.15], [0.2, -1.4], [0.42, 0], [0.5, 0.9], [0.46, 1.4], [0.3, 1.55], [0, 1.56]].map(([r, y]) => new THREE.Vector2(r, y)),
    32,
  );
  hull.rotateZ(-Math.PI / 2);
  add(plane, hull, mat.metal, [0, 1.3, 0]);
  add(plane, box(1, 0.1, 6, 0.05), mat.resin, [0.55, 1.95, 0]);
  add(plane, box(0.95, 0.09, 5, 0.05), mat.resin, [0.45, 1.05, 0]);
  for (const z of [-1.9, 1.9]) for (const x of [0.25, 0.8]) add(plane, cyl(0.03, 0.95), mat.black, [x, 1.5, z]);
  for (const z of [-0.35, 0.35]) add(plane, cyl(0.03, 0.4), mat.black, [0.55, 1.8, z]);
  add(plane, box(0.6, 0.07, 1.9, 0.03), mat.resin, [-1.9, 1.4, 0]);
  add(plane, box(0.6, 0.8, 0.07, 0.03), mat.resin, [-1.95, 1.75, 0]);
  add(plane, ball(0.2), mat.pvc, [-0.25, 1.82, 0]);
  for (const z of [-0.6, 0.6]) {
    add(plane, cyl(0.3, 0.16), mat.black, [0.75, 0.28, z], [Math.PI / 2, 0, 0]);
    add(plane, cyl(0.035, 0.85), mat.metal, [0.75, 0.65, z * 0.75], [z * 0.5, 0, 0]);
  }
  const prop = new THREE.Group();
  prop.position.set(1.62, 1.3, 0);
  plane.add(prop);
  add(prop, ball(0.12), mat.black);
  add(prop, box(0.05, 1.7, 0.16, 0.02), mat.black);

  // The marshaller
  const me = new THREE.Group();
  me.position.set(3.1, 0, 0.9);
  me.rotation.y = -0.9;
  g.add(me);
  for (const z of [-0.13, 0.13]) add(me, new THREE.CapsuleGeometry(0.1, 0.55, 6, 12), mat.black, [0, 0.38, z]);
  add(me, new THREE.CapsuleGeometry(0.25, 0.42, 8, 20), mat.violet, [0, 1.08, 0]);
  add(me, ball(0.22), mat.pvc, [0, 1.72, 0]);
  for (const z of [-0.23, 0.23]) add(me, cyl(0.1, 0.08), mat.resin, [0, 1.73, z], [Math.PI / 2, 0, 0]); // ear defenders
  const arms = [-1, 1].map((side) => {
    const a = new THREE.Group();
    a.position.set(0, 1.35, side * 0.28);
    me.add(a);
    add(a, new THREE.CapsuleGeometry(0.075, 0.45, 6, 12), mat.violet, [0, 0.28, 0]);
    add(a, cyl(0.05, 0.6), mat.resin, [0, 0.88, 0]);
    return { a, side };
  });
  return (t, dt) => {
    prop.rotation.x += dt * 16;
    plane.position.x = -0.5 + Math.sin(t * 0.25) * 0.35;
    const wave = 0.65 + Math.sin(t * 3.2) * 0.5;
    arms.forEach(({ a, side }) => (a.rotation.x = side * wave));
  };
};

const court: Builder = (g) => {
  add(g, cyl(0.6, 0.12), mat.black, [2.4, 0.06, -0.4]);
  add(g, cyl(0.1, 3.6), mat.metal, [2.4, 1.8, -0.4]);
  add(g, box(0.1, 1.2, 1.9, 0.04), mat.pvc, [2.2, 3.9, -0.4]);
  add(g, box(0.12, 0.5, 0.7, 0.02), mat.resin, [2.17, 3.75, -0.4]);
  add(g, new THREE.TorusGeometry(0.38, 0.035, 12, 36), mat.resin, [1.75, 3.45, -0.4], [Math.PI / 2, 0, 0]);
  const net = new THREE.CylinderGeometry(0.37, 0.24, 0.5, 12, 3, true);
  const mesh = new THREE.LineSegments(new THREE.WireframeGeometry(net), new THREE.LineBasicMaterial({ color: 0xffffff }));
  mesh.position.set(1.75, 3.2, -0.4);
  g.add(mesh);
  const bball = new THREE.Group();
  g.add(bball);
  add(bball, ball(0.25), mat.resin);
  for (const r of [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]] as [number, number, number][])
    add(bball, new THREE.TorusGeometry(0.25, 0.009, 6, 40), mat.ink, [0, 0, 0], r);

  // Speaker stack
  const cab = new THREE.Group();
  cab.position.set(-0.6, 0, -1.4);
  cab.rotation.y = 0.2;
  g.add(cab);
  add(cab, box(1.5, 2.5, 1, 0.08), mat.black, [0, 1.25, 0]);
  const cones = ([[0.78, 0.55], [1.85, 0.36]] as Pt[]).map(([y, r]) => {
    add(cab, new THREE.TorusGeometry(r, 0.05, 12, 40), mat.metal, [0, y, 0.5]);
    return add(cab, new THREE.SphereGeometry(r, 32, 12, 0, TAU, 0, 0.9), mat.violet, [0, y, 0.5 - r * 0.6], [Math.PI / 2, 0, 0]);
  });

  const foot = add(g, new THREE.IcosahedronGeometry(0.3, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 0.6 }), [0.9, 0.3, 1]);
  return (t) => {
    const c = (t % 3.4) / 3.4;
    if (c < 0.42) {
      const p = c / 0.42;
      bball.position.set(-0.4 + p * 2.15, 0.25 + p * 3.35 + Math.sin(p * Math.PI) * 1.7, 0.6 - p);
    } else {
      const p = (c - 0.42) / 0.58;
      const y = p < 0.36 ? 3.6 - (p / 0.36) ** 2 * 3.35 : 0.25 + Math.abs(Math.sin(((p - 0.36) / 0.64) * Math.PI * 2)) * (1 - p) * 1.3;
      bball.position.set(1.75 - Math.max(0, p - 0.36) * 3.36, y, -0.4 + Math.max(0, p - 0.36) * 1.56);
    }
    bball.rotation.z = -t * 4;
    const beat = Math.exp(-((t * 1.75) % 1) * 6);
    cones.forEach((k, i) => (k.position.z = 0.5 - [0.55, 0.36][i] * 0.6 + beat * 0.09));
    foot.rotation.z = Math.sin(t) * 0.4;
    foot.position.x = 0.9 - Math.sin(t) * 0.12;
  };
};

export const models: Record<string, Builder> = { printer, tunnel, turbine, crane, table, stress, racer, airfield, court };
