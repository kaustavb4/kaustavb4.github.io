// Outlines for the robot's wheel / leg / ski. They illustrate the idea only and
// are not the real part geometry. Units: wheel radius = 1, hub at the origin, y up.
export type Mode = 'wheel' | 'leg' | 'ski';
export type Pt = [number, number];

export const N = 96; // points on the outline; must stay a multiple of SPOKES
export const SPOKES = 6;

const shapes: Record<Mode, (a: number) => Pt> = {
  wheel: (a) => [Math.cos(a), -Math.sin(a)],
  leg: (a) => {
    const t = (Math.sin(a) + 1) / 2;
    return [Math.cos(a) * (0.42 - 0.2 * t) - 0.34 * Math.sin(Math.PI * t), 0.42 - t * 2.1];
  },
  ski: (a) => {
    const x = 1.6 * Math.cos(a);
    const tip = Math.max(0, (x - 0.8) / 0.8);
    return [x, -0.95 - 0.14 * Math.sin(a) + 0.42 * tip * tip];
  },
};

const outline = (mode: Mode): Pt[] =>
  Array.from({ length: N }, (_, i) => shapes[mode]((i / N) * Math.PI * 2));

const base = { wheel: outline('wheel'), leg: outline('leg'), ski: outline('ski') };

/** Blend the three outlines. Weights should add up to 1. */
export const blend = (leg: number, ski: number): Pt[] =>
  base.wheel.map(([x, y], i) => {
    const w = 1 - leg - ski;
    return [
      x * w + base.leg[i][0] * leg + base.ski[i][0] * ski,
      y * w + base.leg[i][1] * leg + base.ski[i][1] * ski,
    ];
  });

/** Curved spokes from the hub to evenly spaced points on the outline. */
export const spokes = (rim: Pt[], steps = 8): Pt[][] =>
  Array.from({ length: SPOKES }, (_, k) => {
    const [x, y] = rim[(k * N) / SPOKES + N / SPOKES / 2];
    const cx = x / 2 + y * 0.22;
    const cy = y / 2 - x * 0.22;
    return Array.from({ length: steps + 1 }, (_, i): Pt => {
      const t = i / steps;
      const a = 2 * t * (1 - t);
      return [a * cx + t * t * x, a * cy + t * t * y];
    });
  });
