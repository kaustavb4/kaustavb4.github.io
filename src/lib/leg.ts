// The walking table's leg, from the CAD model.
type Pt = [number, number];

const turn = (p: Pt, a: number): Pt => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];

// Joints measured from the CAD picture (so approximate), crank center at 0,0 and y up.
const CAD = {
  O: [0, 0], // crank center, fixed to the frame
  C: [-364, 289], // top plate's pivot, fixed to the frame
  A: [-223, 604],
  B: [-513, 269],
  D: [97, 193], // crank pin
  F: [-59, -154],
  G: [-358, -194],
  M: [-209, -174],
  H: [-82, -464], // foot
} satisfies Record<string, Pt>;
export type Joint = keyof typeof CAD;

/** The whole leg is tilted this much, which makes the foot travel level with the ground. */
const TILT = (6 * Math.PI) / 180;
/** Joints at rest. */
export const REST = Object.fromEntries(Object.entries(CAD).map(([j, p]) => [j, turn(p as Pt, TILT)])) as Record<Joint, Pt>;

const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]];
const plus = (p: Pt, q: Pt): Pt => [p[0] + q[0], p[1] + q[1]];
const dist = (a: Joint, b: Joint) => Math.hypot(...sub(REST[a], REST[b]));
/** Direction from one joint to another. */
export const heading = (p: Pt, q: Pt) => Math.atan2(q[1] - p[1], q[0] - p[0]);

const CRANK = dist('O', 'D');
const CA = dist('C', 'A');
const DA = dist('D', 'A');
const DF = dist('D', 'F');
const CM = dist('C', 'M');

/** Where two bars meet, on the left of the line from p to q. */
const meet = (p: Pt, rp: number, q: Pt, rq: number): Pt => {
  const [dx, dy] = sub(q, p);
  const d = Math.hypot(dx, dy);
  const m = (rp * rp - rq * rq + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, rp * rp - m * m));
  return [p[0] + (m * dx - h * dy) / d, p[1] + (m * dy + h * dx) / d];
};

/** Joint positions for a crank angle, and how far both plates have turned. */
export function solveLeg(angle: number) {
  const { O, C } = REST;
  const D: Pt = [CRANK * Math.cos(angle), CRANK * Math.sin(angle)];
  const A = meet(C, CA, D, DA);
  const tilt = heading(C, A) - heading(C, REST.A);
  // The two equal blue links keep the foot plate parallel to the top plate.
  const at = (from: Pt, j: Joint, k: Joint) => plus(from, turn(sub(REST[k], REST[j]), tilt));
  const reach = at(C, 'M', 'F');
  const M = sub(meet(D, DF, reach, CM), sub(reach, C));
  return { joints: { O, C, D, A, B: at(C, 'C', 'B'), M, F: at(M, 'M', 'F'), G: at(M, 'M', 'G'), H: at(M, 'M', 'H') } as Record<Joint, Pt>, tilt };
}

/** An SVG path through some joints; three joints make a closed plate. */
export const legPath = (joints: Record<Joint, Pt>, names: string) =>
  'M' + [...names].map((j) => joints[j as Joint].map((v, k) => (k ? -v : v).toFixed(1)).join(' ')).join('L') + (names.length > 2 ? 'Z' : '');
