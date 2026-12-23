import * as THREE from 'three';
import { add, box, mat, setDark } from './kit';
import { models } from './models';
import { createRobot, LANE, rubble, SNOW, snowHeight } from './robot';
import type { Mode } from './morph';

export interface Stop {
  id: string;
  x: number; // where the robot parks
  model?: string;
  zoom?: number; // camera distance, 1 = normal
}
export interface View {
  /** Where the robot's stop sits on screen, as fractions of the canvas. */
  shiftX: number;
  shiftY: number;
}

function studio(renderer: THREE.WebGLRenderer, dark: boolean) {
  const scene = new THREE.Scene();
  const panel = (c: number, power: number, w: number, h: number, pos: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(20), new THREE.MeshBasicMaterial({ color: dark ? 0x150b34 : 0x8f9499, side: THREE.BackSide })));
  panel(dark ? 0x7a5cff : 0xffffff, dark ? 5 : 7, 12, 5, [0, 12, 5]);
  panel(dark ? 0x4a2dff : 0xeaf2ff, 3, 3, 12, [-12, 3, 7]);
  panel(dark ? 0xff5a1f : 0xffb22e, 1.4, 8, 4, [12, 1, 8]);
  panel(dark ? 0xff5a1f : 0x24272c, dark ? 2 : 1, 30, 4, [0, -3, 14]);
  panel(dark ? 0x6a4dff : 0xffffff, dark ? 0.6 : 2.2, 16, 7, [2, 5, 17]);
  panel(dark ? 0x05020f : 0xb87a1c, 1, 30, 30, [0, -10, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(scene, 0.03).texture;
  pm.dispose();
  return tex;
}

export function createWorld(canvas: HTMLCanvasElement, stops: Stop[], view: () => View, start: number) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 80);
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -15, right: 17, top: 10, bottom: -8, near: 1, far: 40 });
  const sky = new THREE.HemisphereLight(0xffffff, 0xffb84d, 0.9);
  scene.add(sun, sun.target, sky);

  const shade = new THREE.ShadowMaterial({ opacity: 0.25 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 60), shade);
  floor.rotation.x = -Math.PI / 2;
  floor.position.x = 70;
  floor.receiveShadow = true;
  scene.add(floor);

  // Scale markings along the lane
  const ticks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat.ink, 565);
  const o = new THREE.Object3D();
  o.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 565; i++) {
    const len = i % 10 === 0 ? 0.7 : i % 5 === 0 ? 0.45 : 0.22;
    o.position.set(-25 + i * 0.4, 0.004, LANE + 1.7 + len / 2);
    o.scale.set(i % 10 === 0 ? 0.05 : 0.025, len, 1);
    o.updateMatrix();
    ticks.setMatrixAt(i, o.matrix);
  }
  scene.add(ticks);
  ticks.frustumCulled = false;
  const rail = new THREE.Mesh(new THREE.PlaneGeometry(400, 0.035), mat.ink);
  rail.rotation.x = -Math.PI / 2;
  rail.position.set(70, 0.004, LANE + 1.7);
  scene.add(rail);

  for (const r of rubble) add(scene, box(0.9, r.h, 2.7, 0.05), mat.black, [r.x, r.h / 2, LANE]);
  const drift = new THREE.Shape();
  drift.moveTo(SNOW[0] - 1.3, 0);
  for (let x = SNOW[0] - 1.2; x <= SNOW[1] + 1.2; x += 0.2) drift.lineTo(x, snowHeight(x));
  drift.lineTo(SNOW[1] + 1.3, 0);
  add(scene, new THREE.ExtrudeGeometry(drift, { depth: 2.6, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.25, bevelSegments: 4 }).translate(0, 0, LANE - 1.3), mat.pvc);

  const built = stops.flatMap((s) => {
    if (!s.model) return [];
    const g = new THREE.Group();
    g.position.set(s.x + 4.5, 0, 0);
    const inner = new THREE.Group();
    inner.position.z = -1.6;
    g.add(inner);
    scene.add(g);
    return [{ g, x: s.x, tick: models[s.model](inner) }];
  });

  const robot = createRobot(scene);
  const envs: Record<string, THREE.Texture> = {};
  const relight = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    const key = dark ? 'dark' : 'light';
    envs[key] ??= studio(renderer, dark);
    scene.environment = envs[key];
    scene.environmentIntensity = dark ? 0.8 : 0.75;
    sun.intensity = dark ? 0.7 : 2;
    sun.color.set(dark ? 0x8d78ff : 0xffffff);
    sky.intensity = dark ? 0.35 : 0.5;
    sky.groundColor.set(dark ? 0x2a1470 : 0xffb84d);
    shade.opacity = dark ? 0.6 : 0.25;
    setDark(dark);
  };
  relight();
  addEventListener('themechange', relight);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const look = { x: 0, y: 0 };
  const ray = new THREE.Raycaster();
  const hit = (e: PointerEvent | MouseEvent) => {
    const r = canvas.getBoundingClientRect();
    const p = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    ray.setFromCamera(p, camera);
    return ray.intersectObject(robot.root, true).length > 0;
  };
  addEventListener('pointermove', (e) => {
    look.x = (e.clientX / innerWidth) * 2 - 1;
    look.y = 1 - (e.clientY / innerHeight) * 2;
  }, { passive: true });
  canvas.addEventListener('pointermove', (e) => (canvas.style.cursor = hit(e) ? 'pointer' : ''));
  canvas.addEventListener('click', (e) => hit(e) && robot.jump());

  let x = start;
  let target = start;
  let t = 1;
  let last = 0;
  let onscreen = true;
  let frame = 0;

  // The framing depends only on where the robot is, so it eases from one stop's
  // view to the next over the whole drive and can never cut.
  const aim = () => {
    const next = stops.findIndex((s) => s.x > x);
    const b = stops[next < 0 ? stops.length - 1 : next];
    const a = stops[next < 0 ? stops.length - 1 : Math.max(0, next - 1)];
    const k = a === b ? 0 : THREE.MathUtils.smootherstep(x, a.x, b.x);
    const mix = (of: (s: Stop) => number) => THREE.MathUtils.lerp(of(a), of(b), k);
    // Narrow screens need more distance to fit a model next to the robot.
    const dist = 19 * mix((s) => s.zoom ?? 1) * Math.max(1, 1.02 / camera.aspect);
    const cx = x + mix((s) => (s.model ? 2.5 : 0.2));
    camera.position.set(cx + 1.2, 1.6 + dist * 0.2, dist);
    camera.lookAt(cx, 1.6, 0);
    sun.position.set(x - 5, 13, 9);
    sun.target.position.set(x + 1, 0, 0);
  };

  const size = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); // changes when the window moves to another screen
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const { shiftX, shiftY } = view();
    camera.setViewOffset(w, h, -shiftX * w, -shiftY * h, w, h);
    camera.updateProjectionMatrix();
    aim();
  };
  size();

  // Draw everything once now, so nothing has to be prepared mid-drive.
  robot.update(x, t, 0, look);
  built.forEach((b) => b.tick(t, 0, 0));
  scene.traverse((o) => (o.frustumCulled = false));
  renderer.render(scene, camera);
  scene.traverse((o) => (o.frustumCulled = !(o instanceof THREE.InstancedMesh)));
  new ResizeObserver(() => {
    size();
    renderer.render(scene, camera); // resizing wipes the canvas, so redraw before it is shown
  }).observe(canvas);

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    if (!still.matches) t += dt;
    const before = x;
    x = still.matches ? target : THREE.MathUtils.damp(x, target, 4.5, dt);
    const speed = Math.min(14, Math.abs(x - before) / dt);
    robot.update(x, t, dt, look);
    for (const b of built) {
      b.g.visible = Math.abs(b.x - x) < 21;
      if (b.g.visible) b.tick(t, still.matches ? 0 : dt, speed);
    }
    aim();
    renderer.render(scene, camera);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (onscreen) frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => {
    onscreen = e.isIntersecting;
    run();
  }).observe(canvas);

  // Resolves once the graphics card has finished the first real frames.
  const ready = new Promise<void>((done) => {
    const gl = renderer.getContext();
    let frames = 0;
    const check = () => {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); // waits for the card
      if (++frames < 4) requestAnimationFrame(check);
      else done();
    };
    requestAnimationFrame(check);
  });

  return {
    ready,
    drive: (to: number) => (target = to),
    setMode: (m: Mode | null) => robot.setMode(m),
    jump: () => robot.jump(),
  };
}
