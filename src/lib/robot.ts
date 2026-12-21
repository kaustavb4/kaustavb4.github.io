import * as THREE from 'three';
import { add, ball, box, cyl, mat, Sweep } from './kit';
import { blend, N, spokes, SPOKES, type Mode, type Pt } from './morph';

const R = 0.62;
const AXLE = 1.08;
const TRACK = 0.78;
const STEP = (Math.PI * 2) / SPOKES;

export const RUBBLE: [number, number] = [8, 15.5];
export const SNOW: [number, number] = [18.5, 27];
export const LANE = 1.8; // z of the driving lane

const smooth = (a: number, b: number, x: number) => THREE.MathUtils.smoothstep(x, a, b);
const zone = ([a, b]: [number, number], x: number, e: number) => smooth(a - e, a, x) * (1 - smooth(b, b + e, x));

export const rubble = Array.from({ length: 8 }, (_, i) => ({
  x: RUBBLE[0] + 0.45 + i * 0.94,
  h: [0.14, 0.34, 0.2, 0.46, 0.28, 0.4, 0.18, 0.12][i],
}));
export const snowHeight = (x: number) => zone(SNOW, x, 1.2) * (0.3 + 0.1 * Math.sin(x * 1.3));

function ground(x: number) {
  let h = snowHeight(x);
  for (const r of rubble) h = Math.max(h, r.h * (1 - smooth(0.4, 0.85, Math.abs(x - r.x))));
  return h;
}

export function createRobot(parent: THREE.Object3D) {
  const root = new THREE.Group();
  parent.add(root);

  const axles = [-AXLE, AXLE].map((ax) => {
    const rim = new Sweep(1, N, true, 0.1, 0.3);
    const vein = new Sweep(1, N, true, 0.045, 0.345);
    const arms = new Sweep(SPOKES, 9, false, 0.055, 0.17, 8);
    const wheels = [1, -1].map((side) => {
      const g = new THREE.Group();
      g.scale.setScalar(R);
      add(g, rim.geo, mat.resin);
      add(g, vein.geo, mat.metal);
      add(g, arms.geo, mat.resin);
      add(g, cyl(0.2, 0.6), mat.metal, [0, 0, 0], [Math.PI / 2, 0, 0]);
      add(g, cyl(0.09, 0.64), mat.black, [0, 0, 0], [Math.PI / 2, 0, 0]);
      root.add(g);
      const strut = add(root, cyl(0.07, 1), mat.metal);
      return { g, strut, side };
    });
    return { ax, rim, vein, arms, wheels, pts: [] as Pt[], leg: -1, ski: -1, turns: 0 };
  });

  const body = new THREE.Group();
  root.add(body);
  add(body, box(2.5, 0.5, 1.0, 0.2), mat.metal);
  add(body, box(1.5, 0.16, 0.8), mat.black, [-0.15, 0.3, 0]);
  add(body, box(0.5, 0.14, 0.5), mat.violet, [-0.45, 0.42, 0]);
  for (const x of [-AXLE, AXLE]) add(body, cyl(0.17, 1.12), mat.black, [x * 0.82, 0, 0], [Math.PI / 2, 0, 0]);
  const aerial = add(body, cyl(0.018, 0.8), mat.black, [-0.95, 0.6, -0.25]);
  add(aerial, ball(0.07), mat.resin, [0, 0.42, 0]);

  // Initials on the flank
  const tag = document.createElement('canvas');
  tag.width = 256;
  tag.height = 128;
  const ctx = tag.getContext('2d')!;
  ctx.font = '800 104px "Tektur Variable", Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fbf8f0';
  ctx.beginPath();
  ctx.roundRect(0, 0, 256, 128, 28);
  ctx.fill();
  ctx.fillStyle = '#17130a';
  ctx.fillText('KB', 128, 70);
  const decal = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(tag), transparent: true });
  add(body, new THREE.PlaneGeometry(0.62, 0.31), decal, [0.05, 0, 0.505]);

  const neck = add(body, cyl(0.11, 0.5), mat.metal, [1.12, 0.35, 0], [0, 0, -0.35]);
  neck.castShadow = true;
  const head = new THREE.Group();
  head.position.set(1.3, 0.78, 0);
  body.add(head);
  add(head, box(0.72, 0.56, 0.86, 0.2), mat.pvc);
  add(head, box(0.1, 0.4, 0.7, 0.05), mat.black, [0.34, 0, 0]);
  const eyes = [0.17, -0.17].map((z) => add(head, box(0.06, 0.2, 0.13, 0.03), mat.glow, [0.39, 0.02, z]));
  for (const z of [0.45, -0.45]) add(head, cyl(0.12, 0.1), mat.resin, [-0.04, 0, z], [Math.PI / 2, 0, 0]);

  let hop = 0;
  let forced: Mode | null = null;
  const force = { leg: 0, ski: 0, amount: 0 };

  return {
    root,
    body,
    jump: () => (hop = hop > 0 ? hop : 1),
    setMode: (m: Mode | null) => (forced = m),
    update(x: number, t: number, dt: number, look: { x: number; y: number }) {
      const k = 1 - Math.exp(-dt * 5);
      force.amount += ((forced ? 1 : 0) - force.amount) * k;
      if (forced) {
        force.leg += ((forced === 'leg' ? 1 : 0) - force.leg) * k;
        force.ski += ((forced === 'ski' ? 1 : 0) - force.ski) * k;
      }
      hop = Math.max(0, hop - dt * 1.6);
      const air = Math.sin(hop * Math.PI) * 0.9;

      const hubs = axles.map((a, ai) => {
        const wx = x + a.ax;
        const leg = THREE.MathUtils.lerp(zone(RUBBLE, wx, 1.1), force.leg, force.amount);
        const ski = THREE.MathUtils.lerp(zone(SNOW, wx, 1.1), force.ski, force.amount);
        if (Math.abs(leg - a.leg) + Math.abs(ski - a.ski) > 0.0005) {
          a.leg = leg;
          a.ski = ski;
          a.pts = blend(leg, ski);
          a.rim.update([a.pts]);
          a.vein.update([a.pts]);
          a.arms.update(spokes(a.pts));
        }
        // The wheel looks the same every 60 degrees, so whole steps can be dropped and
        // the rest fades out as the wheel turns into something else. Steps are only
        // dropped while that can't be seen: when fully round, or not turning at all.
        const round = Math.max(0, 1 - (leg + ski) * 3);
        if (round === 0 || round > 0.999) a.turns = Math.round(-x / R / STEP);
        const roll = -x / R - a.turns * STEP;

        const contact = a.wheels.map((w, wi) => {
          const swing = 0.42 * Math.sin(x * 2.4 + (wi === ai ? 0 : Math.PI)) * leg;
          w.g.rotation.z = roll * round + swing;
          const s = Math.sin(w.g.rotation.z);
          const c = Math.cos(w.g.rotation.z);
          let low = 0;
          for (const [px, py] of a.pts) low = Math.min(low, px * s + py * c);
          return (0.1 - low) * R;
        });
        const hub = Math.max(...contact) + ground(wx) + air;
        for (const w of a.wheels) w.g.position.set(a.ax, hub, w.side * TRACK);
        return hub;
      });

      body.position.y = (hubs[0] + hubs[1]) / 2 + 0.34 + Math.sin(t * 2.2) * 0.012;
      body.rotation.z = Math.atan2(hubs[1] - hubs[0], AXLE * 2);
      aerial.rotation.z = Math.sin(t * 3) * 0.06 + body.rotation.z * 0.6;

      axles.forEach((a, i) =>
        a.wheels.forEach((w) => {
          const top = new THREE.Vector3(a.ax * 0.82, body.position.y, w.side * 0.52);
          const end = new THREE.Vector3(a.ax, hubs[i], w.side * (TRACK - 0.18));
          const d = end.clone().sub(top);
          w.strut.position.copy(top).addScaledVector(d, 0.5);
          w.strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
          w.strut.scale.y = d.length();
        }),
      );

      head.rotation.y += (-0.75 - look.x * 0.7 - head.rotation.y) * k;
      head.rotation.z += (look.y * 0.35 - body.rotation.z * 0.7 - head.rotation.z) * k;
      const blink = t % 4.1 < 0.12 ? 0.1 : 1;
      eyes.forEach((e) => (e.scale.y = blink));
      root.position.set(x, 0, LANE);
    },
  };
}
