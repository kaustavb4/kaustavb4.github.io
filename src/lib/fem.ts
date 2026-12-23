// Parts solved by the FEM Visualizer app, drawn as solid pieces that bend under their load.
// Movement and stress are the app's own results (src/data/fem.json), each scaled so the
// largest value is 1. Both grow in step with the load, so one number animates everything.
import * as THREE from 'three';
import parts from '../data/fem.json';
import { add, box, cyl, mat, setDark } from './kit';

const DEEP = 0.16; // thickness of the part
const BEND = 0.13; // largest movement shown, as a share of the part's size

// The app's color scale
const RAMP = ['#1a237e', '#1565c0', '#0288d1', '#00bcd4', '#26a69a', '#66bb6a', '#d4e157', '#ffca28', '#ffa726', '#ef5350', '#b71c1c'];

const moving = /* glsl */ `
  attribute vec2 move;
  attribute float stress;
  attribute float shade;
  uniform float load;
  uniform float bend;
  varying float vStress;
  varying float vShade;
  void main() {
    vStress = stress * load;
    vShade = shade;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(move * bend * load, 0.0), 1.0);
  }`;

/** How hard the part is loaded at time t, from 0 to 1 and back. */
export const pulse = (t: number) => 0.5 - 0.5 * Math.cos(t * 1.5);

export function build(part: (typeof parts)[number] = parts[0]) {
  const g = new THREE.Group();
  const xs = part.nodes.map((n) => n[0]);
  const ys = part.nodes.map((n) => n[1]);
  const w = Math.max(...xs);
  const h = Math.max(...ys);
  const bend = Math.max(w, h) * BEND;

  const pos: number[] = [];
  const move: number[] = [];
  const stress: number[] = [];
  const shade: number[] = [];
  const put = (n: number, z: number, light: number, into = { pos, move, stress, shade }) => {
    into.pos.push(part.nodes[n][0], part.nodes[n][1], z);
    into.move.push(...part.move[n]);
    into.stress.push(part.stress[n]);
    into.shade.push(light);
  };
  // An edge used by one triangle is on the outside, or around a hole.
  const seen = new Map<string, { a: number; b: number; inside: number; count: number }>();
  for (const e of part.elements) {
    for (const n of e) put(n, DEEP / 2, 1);
    e.forEach((a, i) => {
      const b = e[(i + 1) % 3];
      const key = a < b ? `${a} ${b}` : `${b} ${a}`;
      const old = seen.get(key);
      if (old) old.count++;
      else seen.set(key, { a, b, inside: e[(i + 2) % 3], count: 1 });
    });
  }
  const line = { pos: [] as number[], move: [] as number[], stress: [] as number[], shade: [] as number[] };
  for (const { a, b, inside, count } of seen.values()) {
    for (const n of [a, b]) put(n, DEEP / 2 + 0.002, count > 1 ? 0.22 : 0.9, line);
    if (count > 1) continue;
    const [ax, ay] = part.nodes[a];
    let nx = part.nodes[b][1] - ay;
    let ny = ax - part.nodes[b][0];
    if (nx * (part.nodes[inside][0] - ax) + ny * (part.nodes[inside][1] - ay) > 0) [nx, ny] = [-nx, -ny];
    const light = 0.62 + (0.24 * ny + 0.1 * nx) / Math.hypot(nx, ny); // lit from above
    for (const [n, z] of [[a, 1], [b, 1], [b, -1], [a, 1], [b, -1], [a, -1]]) put(n, (z * DEEP) / 2, light);
  }
  const geo = (d: typeof line) => {
    const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute(d.pos, 3));
    q.setAttribute('move', new THREE.Float32BufferAttribute(d.move, 2));
    q.setAttribute('stress', new THREE.Float32BufferAttribute(d.stress, 1));
    q.setAttribute('shade', new THREE.Float32BufferAttribute(d.shade, 1));
    return q;
  };
  const uniforms = { load: { value: 0 }, bend: { value: bend }, ramp: { value: RAMP.map((c) => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace)) } };
  const skin = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.DoubleSide,
    vertexShader: moving,
    fragmentShader: /* glsl */ `
      uniform vec3 ramp[${RAMP.length}];
      varying float vStress;
      varying float vShade;
      void main() {
        float at = clamp(vStress, 0.0, 1.0) * ${(RAMP.length - 1).toFixed(1)};
        vec3 c = ramp[${RAMP.length - 1}];
        for (int i = ${RAMP.length - 2}; i >= 0; i--) if (at < float(i + 1)) c = mix(ramp[i], ramp[i + 1], at - float(i));
        gl_FragColor = vec4(c * vShade, 1.0);
      }`,
  });
  const ink = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: moving,
    fragmentShader: 'varying float vShade; void main() { gl_FragColor = vec4(0.04, 0.05, 0.09, vShade); }',
  });
  const solid = new THREE.Mesh(geo({ pos, move, stress, shade }), skin);
  const mesh = new THREE.LineSegments(geo(line), ink);
  solid.frustumCulled = mesh.frustumCulled = false; // they move in the shader
  // Its shadow has to bend too.
  const shadow = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  shadow.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { load: uniforms.load, bend: uniforms.bend });
    s.vertexShader = s.vertexShader
      .replace('void main() {', 'attribute vec2 move;\nuniform float load;\nuniform float bend;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xy += move * bend * load;');
  };
  solid.customDepthMaterial = shadow;
  solid.castShadow = true;
  g.add(solid, mesh);

  // The wall it is held by
  const held = part.fixed.map((n) => part.nodes[n]);
  const mid = [0, 1].map((k) => (Math.min(...held.map((p) => p[k])) + Math.max(...held.map((p) => p[k]))) / 2);
  const long = Math.max(...[0, 1].map((k) => Math.max(...held.map((p) => p[k])) - Math.min(...held.map((p) => p[k])))) + 0.16;
  const side = part.outward[0] !== 0;
  add(g, box(side ? 0.1 : long, side ? long : 0.1, DEEP + 0.16, 0.02), mat.black, [mid[0] + part.outward[0] * 0.05, mid[1] + part.outward[1] * 0.05, 0]);

  // The load
  const arrow = new THREE.Group();
  add(arrow, cyl(0.02, 0.2), mat.violet, [0, 0.1, 0]);
  add(arrow, new THREE.ConeGeometry(0.055, 0.12, 24), mat.violet, [0, 0.25, 0]);
  arrow.rotation.z = Math.atan2(-part.load.dir[0], part.load.dir[1]);
  g.add(arrow);
  const [lx, ly] = part.nodes[part.load.node];
  const [mx, my] = part.move[part.load.node];

  // Frame the whole movement: the part at rest, fully bent, its wall and its arrow.
  const tip = [0, 1].map((k) => part.nodes[part.load.node][k] + part.load.out[k] * 0.08 + part.move[part.load.node][k] * bend + part.load.dir[k] * 0.31);
  const [left, right, low, high] = [0, 1].flatMap((k) => {
    const all = part.nodes.flatMap((n, i) => [n[k], n[k] + part.move[i][k] * bend]).concat(tip[k], mid[k] + part.outward[k] * 0.1);
    return [Math.min(...all), Math.max(...all)];
  });
  g.position.set(-(left + right) / 2, -(low + high) / 2, 0);
  const holder = new THREE.Group();
  holder.add(g);
  return {
    id: part.id,
    holder,
    w: right - left,
    h: high - low,
    set(load: number) {
      uniforms.load.value = load;
      arrow.position.set(lx + part.load.out[0] * 0.08 + mx * bend * load, ly + part.load.out[1] * 0.08 + my * bend * load, 0);
      arrow.scale.setScalar(0.55 + 0.45 * load);
    },
  };
}

export function createFem(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-2, 4, 5);
  scene.add(sun, new THREE.HemisphereLight(0xffffff, 0xffb84d, 1.6));
  const built = parts.map(build);
  for (const b of built) scene.add(b.holder);
  let current = built[0];

  const relight = () => setDark(document.documentElement.dataset.theme === 'dark');
  relight();
  addEventListener('themechange', relight);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const look = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    look.x = (e.clientX / innerWidth) * 2 - 1;
    look.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const turn = { x: 0.16, y: -0.42 };
  const draw = (load: number) => {
    for (const b of built) b.holder.visible = b === current;
    current.set(load);
    current.holder.rotation.set(turn.x, turn.y, 0);
    renderer.render(scene, camera);
  };
  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0, Math.max(current.h * 1.6, (current.w * 1.2) / camera.aspect) / 2 / Math.tan((camera.fov * Math.PI) / 360));
    camera.updateProjectionMatrix();
  };
  let t = 0;
  let last = 0;
  let frame = 0;
  const load = () => (still.matches ? 1 : pulse(t));
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    t += dt;
    if (!still.matches) {
      turn.x = THREE.MathUtils.damp(turn.x, 0.16 + look.y * 0.12, 4, dt);
      turn.y = THREE.MathUtils.damp(turn.y, -0.42 + look.x * 0.3, 4, dt);
    }
    draw(load());
  };
  size();
  draw(load());
  new ResizeObserver(() => {
    size();
    draw(load());
  }).observe(canvas);
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(tick);
  }).observe(canvas);

  return {
    draw,
    show(id: string) {
      current = built.find((b) => b.id === id) ?? current;
      t = 0; // a new part starts unloaded
      size();
      draw(load());
    },
  };
}
