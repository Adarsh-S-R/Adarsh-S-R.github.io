import type { Drawing, Plot } from "./drawing";
import { distance, ease, inside, noise, onFrame, toSegment, wrap, type Point } from "./geometry";

const LOOP = 7.5;
/** How much faster than real time the scenes play. */
const SPEED = 1.5;
const looped = (plot: Plot): Drawing => ({ plot: (x, y, s) => plot(x, y, (s * SPEED) % LOOP), rest: 4.6 / SPEED });
const dashed = (x: number, y: number, every: number) => (x + y) % every === 0;

/** Three identity checks reach a server. Two are removed, and it opens anyway. */
const loginBypass = looped((x, y, s) => {
  const gone = ease((s - 0.8) / 0.8);
  const reach = ease((s - 1.8) / 1);
  const fill = ease((s - 2.8) / 0.9);
  for (let i = 0; i < 3; i++) {
    const cy = 9 + i * 16;
    const d = distance(x, y, 10, cy);
    if (d < 5.4) {
      if (i === 1) return -1;
      if (d > 4.2) return dashed(x, y, 3) ? 0.7 : 0.7 * (1 - gone);
      return 0.9 * (1 - gone);
    }
    if (i !== 1 && toSegment(x, y, [17, cy], [50, 25]) < 0.55) return 0.3 * (1 - gone);
  }
  if (Math.abs(y - 25) < 1 && x > 16 && x < 16 + 38 * reach) return -0.9;
  if (onFrame(x, y, 55, 7, 78, 43, 2)) return fill > 0.5 ? -1 : 0.9;
  if (inside(x, y, 59, 11, 74, 39)) {
    if (distance(x, y, 55, 25) < fill * 27) return -0.8;
    return y === 15 || y === 25 || y === 35 ? 0.4 : 0;
  }
  return 0;
});

/** A key slides from its owner's card to somebody else's. */
const accountTakeover = looped((x, y, s) => {
  const fill = ease((s - 2.4) / 1);
  const kx = 15 + ease((s - 0.7) / 1.6) * 42;
  const head = distance(x, y, kx, 25);
  if (head < 4.6 && head > 2) return -1;
  if (Math.abs(y - 25) < 1 && x > kx + 4 && x < kx + 15) return -1;
  if (inside(x, y, kx + 10, 25, kx + 11.5, 29) || inside(x, y, kx + 13, 25, kx + 14.5, 28)) return -1;
  if (head < 7 || (Math.abs(y - 25) < 4.5 && x > kx && x < kx + 17)) return 0;

  for (const left of [4, 48]) {
    const victim = left === 48;
    if (onFrame(x, y, left, 6, left + 31, 44, 1.6)) return victim && fill > 0.4 ? -1 : 0.85;
    if (victim && inside(x, y, 50, 8, 77, 42) && distance(x, y, 63, 25) < fill * 24) return -0.42;
    if (distance(x, y, left + 7.5, 13.5) < 3.2) return 0.75;
    if (
      inside(x, y, left + 14, 11, left + 25, 12) ||
      inside(x, y, left + 14, 15, left + 21, 15) ||
      inside(x, y, left + 5, 36, left + 26, 36) ||
      inside(x, y, left + 5, 39, left + 18, 39)
    )
      return 0.4;
  }
  return 0;
});

/** A payment on its way to a vendor is turned aside. */
const paymentRedirect = looped((x, y, s) => {
  const turn = ease((s - 1.2) / 0.8);
  const flow = (size: number, a: Point, b: Point) =>
    toSegment(x, y, a, b) <= 0.9 && wrap(distance(x, y, a[0], a[1]) - s * 13, 7) < 3.4 ? size : 0;

  if (distance(x, y, 11, 25) < 7.4) return 0.95;
  if (onFrame(x, y, 60, 3, 78, 19, 1.6)) return 0.85;
  if (inside(x, y, 64, 9, 74, 9) || inside(x, y, 64, 13, 71, 13)) return 0.4;
  const r = distance(x, y, 69, 39);
  if (r < 8.4 * (0.45 + 0.55 * turn)) return -1;
  if (r < 8.4) return -0.3;
  if (distance(x, y, 40, 25) < 3.2) return -1;
  const incoming = flow(0.8, [20, 25], [36, 25]);
  if (incoming) return incoming;
  if (toSegment(x, y, [44, 23], [58, 13]) < 0.7) {
    if (turn < 0.5) return 0.7;
    return dashed(x, y, 4) ? 0.4 : 0;
  }
  return turn > 0.3 ? flow(-0.95, [43, 27], [60, 36]) : 0;
});

/** Something found inside a phone app fills a cloud. */
const appToCloud = looped((x, y, s) => {
  if (onFrame(x, y, 6, 4, 26, 46, 1.7)) return 0.9;
  if (inside(x, y, 13, 42, 19, 42)) return 0.6;
  if (distance(x, y, 16, 24) < 4.4) return -1;
  if (inside(x, y, 10, 10, 22, 10) || inside(x, y, 10, 14, 18, 14) || inside(x, y, 10, 34, 22, 34)) return 0.35;

  const edge = Math.min(
    distance(x, y, 51, 27) - 8,
    distance(x, y, 61, 20) - 11,
    distance(x, y, 72, 28) - 7.4,
    inside(x, y, 51, 27, 72, 35.4) ? -3 : 9
  );
  if (edge < 0 && y <= 35.4) {
    if (y > 36 - ease((s - 1.6) / 1.8) * 28) return -0.95;
    return edge > -1.6 || y > 33.8 ? 0.85 : 0.16;
  }
  if (Math.abs(y - 24) < 1.2 && x > 27 && x < 42 && x < 27 + s * 13) {
    return wrap(Math.floor(x - s * 13), 5) < 3 ? -0.95 : 0;
  }
  return 0;
});

/** An account that is switched off still reaches the whole domain. */
const domainControl = looped((x, y, s) => {
  const account = distance(x, y, 13, 25);
  if (account < 7.4) {
    if (account > 5.9) return dashed(x, y, 2) ? 0.8 : 0;
    return toSegment(x, y, [9.5, 28.5], [16.5, 21.5]) < 0.7 ? 0.7 : 0;
  }
  if (Math.abs(y - 25) < 1 && x > 22 && x < 22 + 16 * ease((s - 0.6) / 1.1)) return -0.95;

  const centre = distance(x, y, 60, 25);
  if (centre > 21.5) return 0;
  const taken = distance(x, y, 38, 25) < ease((s - 1.6) / 2) * 46;
  if (centre > 19.8) return taken ? -1 : 0.85;
  if (centre < 4.6) return taken ? -1 : 0.95;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + 0.52;
    const nx = 60 + Math.cos(angle) * 13;
    const ny = 25 + Math.sin(angle) * 13;
    if (distance(x, y, nx, ny) < 2.7) return taken ? -1 : 0.9;
    if (centre > 5 && toSegment(x, y, [60, 25], [nx, ny]) < 0.55) return taken ? -0.55 : 0.35;
  }
  return taken ? -0.14 : 0;
});

/** Blocks that should all differ repeat, row after row. */
const nonceReuse = looped((x, y, s) => {
  const column = Math.floor((x - 3) / 13);
  const row = Math.floor((y - 3) / 16);
  const u = x - 3 - column * 13;
  const v = y - 3 - row * 16;
  if (column < 0 || column > 5 || row < 0 || row > 2 || u > 9 || v > 11) return 0;
  const on = noise(column * 71.3 + Math.floor(u / 2.5) * 13.7 + Math.floor(v / 3) * 37.9) > 0.46;
  if (column === Math.floor(s / 1.1) % 6) return on ? -1 : -0.2;
  return on ? 0.72 : 0.13;
});

export const findingDrawings = {
  loginBypass,
  accountTakeover,
  paymentRedirect,
  appToCloud,
  domainControl,
  nonceReuse,
} satisfies Record<string, Drawing>;

export type FindingDrawing = keyof typeof findingDrawings;
