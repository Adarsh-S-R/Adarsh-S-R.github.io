import { GRID_H, type Drawing } from "./drawing";
import { clamp, distance, noise, toSegment, wrap, type Point } from "./geometry";
import { isLand } from "./land";

const TURN = Math.PI * 2;
const DEGREES = 180 / Math.PI;

/** Search cost growing with the length of the query. */
const growth: Drawing = {
  rest: 3,
  plot(x, y, t) {
    const bar = Math.floor((x - 3) / 6);
    if (bar < 0 || bar > 12 || x - 3 - bar * 6 > 4) return 0;
    const k = clamp(Math.min(1, 0.82 + (t % 7) / 14) * 15 - bar);
    const height = (2 + 44 * ((bar + 1) / 13) ** 2) * (1 - (1 - k) * (1 - k));
    if (GRID_H - 1 - y >= height) return 0;
    return bar > 8 ? -0.95 : 0.8;
  },
};

/** A signed letter with a seal. */
const letter: Drawing = {
  rest: 3,
  plot(x, y, t) {
    const seal = distance(x, y, 37.5, 37.5);
    if (seal < 9.4) {
      if (seal > 7.4) return -1;
      if (seal < 4.6) return -0.95;
      return seal < 6 ? 0 : -0.35;
    }
    if (seal < 11 || x < 1 || x > 44 || y < 2 || y > 48) return 0;
    if (x < 3 || x > 42 || y < 4 || y > 46) return 0.85;
    if (x < 8) return 0;
    if (x < 22 && y >= 8 && y < 11) return 0.95;
    const lineEnd = { 16: 37, 20: 35, 24: 38, 28: 27 }[y];
    if (lineEnd && x < lineEnd) return 0.5;
    const signed = 8 + 17 * clamp((t % 8) / 2.4);
    const stroke = 38.5 + Math.sin((x + 19) * 0.95) * (3 - (x - 8) * 0.13);
    return x < signed && Math.abs(y - stroke) < 1 ? 0.95 : 0;
  },
};

type Node = { at: Point; size: number; hot?: boolean };

const TREE: Node[] = [
  { at: [42, 8], size: 5.2, hot: true },
  { at: [16, 24], size: 3, hot: true },
  { at: [42, 24], size: 3, hot: true },
  { at: [68, 24], size: 3 },
  { at: [7, 42], size: 2.2 },
  { at: [23, 42], size: 2.2, hot: true },
  { at: [36, 42], size: 2.2 },
  { at: [50, 42], size: 2.2 },
  { at: [61, 42], size: 2.2 },
  { at: [77, 42], size: 2.2 },
];
const TREE_LINKS: [Point, Point][] = [
  [[42, 8], [16, 24]],
  [[42, 8], [42, 24]],
  [[42, 8], [68, 24]],
  [[16, 24], [7, 42]],
  [[16, 24], [23, 42]],
  [[42, 24], [36, 42]],
  [[42, 24], [50, 42]],
  [[68, 24], [61, 42]],
  [[68, 24], [77, 42]],
];
const ATTACK_PATH: [Point, Point][] = [
  [[23, 42], [16, 24]],
  [[16, 24], [42, 24]],
  [[42, 24], [42, 8]],
];

/** One path through a directory, climbing to the top. */
const directory: Drawing = {
  rest: 0,
  plot(x, y, t) {
    const node = TREE.find(({ at, size }) => distance(x, y, at[0], at[1]) <= size + 0.3);
    if (node) return node.hot ? -1 : 0.9;
    const along = ((t * 0.22) % 1) * ATTACK_PATH.length;
    const [from, to] = ATTACK_PATH[Math.floor(along)]!;
    const k = along % 1;
    if (distance(x, y, from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k) < 2.3) return -1;
    if (ATTACK_PATH.some(([a, b]) => toSegment(x, y, a, b) < 0.8)) return -0.6;
    return TREE_LINKS.some(([a, b]) => toSegment(x, y, a, b) < 0.55) ? 0.32 : 0;
  },
};

const SIGNALS: Point[] = [
  [258, 39],
  [190, 51],
  [133, -15],
  [259, 22],
  [320, 36],
];

/** A turning globe with signals spreading from five places. */
const globe: Drawing = {
  rest: 1,
  plot(x, y, t) {
    const dx = (x - 41.5) / 23.5;
    const dy = (y - 24.5) / 23.5;
    const q = dx * dx + dy * dy;
    if (q > 1) return 0;
    const tilt = 0.32;
    const z = Math.sqrt(1 - q);
    const depth = dy * Math.sin(tilt) + z * Math.cos(tilt);
    const latitude = -Math.asin(dy * Math.cos(tilt) - z * Math.sin(tilt)) * DEGREES;
    const longitude = wrap(Math.atan2(dx, depth) * DEGREES + 258 - t * 9, 360);

    for (const [i, [lon, lat]] of SIGNALS.entries()) {
      const across = (wrap(longitude - lon + 180, 360) - 180) * Math.cos(latitude / DEGREES);
      const away = Math.hypot(across, latitude - lat);
      if (away < 4) return -1;
      const wave = (t * 0.5 + i * 0.37) % 1;
      if (Math.abs(away - 4 - wave * 13) < 1.7) return -0.75 * (1 - wave);
    }
    const row = Math.min(89, Math.floor((90 - latitude) / 2));
    const column = Math.min(179, Math.floor(longitude / 2));
    return isLand(row, column) ? 0.62 + 0.33 * z : 0.2;
  },
};

/** Headlines moving past, one in five flagged. */
const headlines: Drawing = {
  rest: 0,
  scroll: 3.2,
  plot(x, y) {
    const row = Math.floor(y / 10);
    const u = y - row * 10;
    if (u < 1 || u > 7) return 0;
    const flagged = wrap(row, 5) === 2;
    if (x >= 4 && x < 11) return flagged ? -0.95 : 0.5;
    if (x < 15) return 0;
    const title = noise(row * 91.7);
    if (u < 3 && x < 42 + title * 36) return flagged ? -0.95 : 0.9;
    if (u >= 4 && u < 5 && x < 50 + noise(row * 37.1, 24634.6) * 29) return 0.4;
    return u >= 6 && u < 7 && x < 30 + title * 30 ? 0.4 : 0;
  },
};

/** A countdown beside four answers. */
const quiz: Drawing = {
  rest: 1,
  plot(x, y, t) {
    const dx = x - 20.5;
    const dy = y - 24.5;
    const d = Math.hypot(dx, dy);
    const left = 1 - ((t * 0.06 + 0.28) % 1);
    if (d > 14 && d < 18.4) return wrap(Math.atan2(dx, -dy) / TURN, 1) < left ? 0.92 : 0.2;
    const hand: Point = [20.5 + Math.sin(left * TURN) * 11, 24.5 - Math.cos(left * TURN) * 11];
    if (d < 1.8 || toSegment(x, y, [20.5, 24.5], hand) < 0.8) return 0.92;

    const row = Math.floor((y - 3) / 12);
    if (row < 0 || row > 3) return 0;
    const u = y - 3 - row * 12;
    const chosen = row === [1, 3, 0, 2][Math.floor(t / 2.4) % 4];
    const mark = distance(x, u, 50.5, 4.5);
    if (mark < 4.2 && (chosen || mark > 2.9)) return chosen ? -1 : 0.7;
    if (x >= 58 && x < 58 + [23, 17, 25, 14][row]! && u >= 3 && u < 6) return chosen ? -0.95 : 0.45;
    return 0;
  },
};

/** A flag in the wind. */
const flag: Drawing = {
  rest: 0,
  plot(x, y, t) {
    if ((x >= 16 && x < 18 && y >= 3) || distance(x, y, 16.5, 2) < 2.4) return 0.95;
    if (x < 18 || x > 72) return 0;
    const phase = x * 0.14 - t * 2.1;
    const lift = Math.sin(phase) * 3.4 * Math.min(1, ((x - 18) / 54) * 1.8);
    return y >= 6 + lift && y <= 31 + lift ? -(0.62 + 0.38 * Math.cos(phase)) : 0;
  },
};

/** Moves a drawing left so its edge lines up with the text below it. */
const flushLeft = (drawing: Drawing, columns: number): Drawing => ({
  ...drawing,
  plot: (x, y, seconds) => drawing.plot(x + columns, y, seconds),
});

export const workDrawings = {
  growth: flushLeft(growth, 3),
  letter: flushLeft(letter, 1),
  directory,
  globe: flushLeft(globe, 18),
  headlines: flushLeft(headlines, 4),
  quiz: flushLeft(quiz, 2),
  flag: flushLeft(flag, 14),
} satisfies Record<string, Drawing>;

export type WorkDrawing = keyof typeof workDrawings;
