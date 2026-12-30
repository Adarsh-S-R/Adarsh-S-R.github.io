import type { Drawing } from "./drawing";
import { distance, inside, onFrame, toSegment, wrap, type Point } from "./geometry";

/*
 * Five surfaces in a grid. A band of red sweeps across each in turn,
 * so the eye is led through them.
 */
const COUNT = 5;
const CROSSING = 2;
const BAND = 34;
const MIDDLE = 25;

/** Dot size inside a surface, 0 where it is hollow or outside it. */
type Shape = (x: number, y: number, seconds: number) => number;

const surface = (order: number, shape: Shape): Drawing => ({
  rest: 0.6,
  plot(x, y, t) {
    const since = wrap(t - order * CROSSING, COUNT * CROSSING);
    const head = (since / CROSSING) * (84 + BAND);
    const size = shape(x, y, t);
    return x <= head && x > head - BAND ? -size : size;
  },
});

const web = surface(0, (x, y) => {
  if (!inside(x, y, 13, 6, 70, 44)) return 0;
  if (onFrame(x, y, 13, 6, 70, 44, 1.6)) return 0.9;
  if (y < 14) return [19, 24, 29].some((cx) => distance(x, y, cx, 11) < 1.5) ? 0.8 : 0;
  if (y < 15) return 0.5;
  const strokes: [Point, Point][] = [
    [[33, 22], [25, 29]],
    [[25, 29], [33, 36]],
    [[50, 22], [58, 29]],
    [[58, 29], [50, 36]],
    [[44, 21], [39, 37]],
  ];
  return strokes.some(([a, b]) => toSegment(x, y, a, b) < 1.1) ? 0.95 : 0;
});

const mobile = surface(1, (x, y) => {
  if (!inside(x, y, 29, 2, 54, 47)) return 0;
  if (onFrame(x, y, 29, 2, 54, 47, 1.6)) return 0.9;
  if (inside(x, y, 38, 6, 45, 6)) return 0.7;
  if (inside(x, y, 37, 43, 46, 43)) return 0.7;
  const column = Math.floor((x - 34) / 6);
  const row = Math.floor((y - 12) / 7);
  const icon = column >= 0 && column < 3 && row >= 0 && row < 4;
  return icon && x - 34 - column * 6 < 4 && y - 12 - row * 7 < 4 ? 0.62 : 0;
});

const desktop = surface(3, (x, y) => {
  if (inside(x, y, 38, 38, 45, 43)) return 0.6;
  if (inside(x, y, 28, 44, 55, 45)) return 0.9;
  if (!inside(x, y, 12, 5, 71, 37)) return 0;
  if (onFrame(x, y, 12, 5, 71, 37, 1.6)) return 0.9;
  if (inside(x, y, 22, 11, 58, 14)) return 0.85;
  if (onFrame(x, y, 22, 11, 58, 32, 1)) return 0.7;
  if (inside(x, y, 27, 19, 50, 19) || inside(x, y, 27, 22, 43, 22)) return 0.45;
  return inside(x, y, 46, 26, 54, 29) ? 0.8 : 0;
});

const HUB: Point = [42, MIDDLE];
const HOSTS: Point[] = [
  [24, 9],
  [60, 9],
  [18, 25],
  [66, 25],
  [24, 41],
  [60, 41],
];

const network = surface(2, (x, y) => {
  if (distance(x, y, HUB[0], HUB[1]) < 6.4) return 0.95;
  if (HOSTS.some((host) => distance(x, y, host[0], host[1]) < 3.7)) return 0.9;
  if (HOSTS.some((host) => toSegment(x, y, HUB, host) < 0.7)) return 0.4;
  return 0;
});

const CODE_LINES = [
  [22, 40],
  [27, 53],
  [27, 45],
] as const;

const code = surface(4, (x, y, t) => {
  if (!inside(x, y, 13, 6, 70, 44)) return 0;
  if (onFrame(x, y, 13, 6, 70, 44, 1.6) || y < 11) return 0.9;
  const line = CODE_LINES.findIndex((_, i) => y === 16 + i * 5 || y === 17 + i * 5);
  if (line >= 0) return x >= CODE_LINES[line]![0] && x <= CODE_LINES[line]![1] ? 0.5 : 0;
  if (toSegment(x, y, [21, 32], [26, 35.5]) < 1 || toSegment(x, y, [26, 35.5], [21, 39]) < 1) return 0.95;
  return inside(x, y, 31, 38, 38, 39) && t % 1.2 < 0.7 ? 0.95 : 0;
});

export const surfaceDrawings = { web, mobile, desktop, network, code } satisfies Record<string, Drawing>;

export type SurfaceDrawing = keyof typeof surfaceDrawings;
