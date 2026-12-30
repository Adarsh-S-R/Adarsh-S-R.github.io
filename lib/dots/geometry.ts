export type Point = readonly [number, number];

/** Distance between two points. */
export const distance = (x: number, y: number, a: number, b: number) => Math.hypot(x - a, y - b);

/** Distance from a point to a line segment. */
export function toSegment(x: number, y: number, a: Point, b: Point): number {
  const vx = b[0] - a[0];
  const vy = b[1] - a[1];
  const k = clamp(((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy));
  return Math.hypot(x - a[0] - vx * k, y - a[1] - vy * k);
}

export const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Smoothstep over 0 to 1. */
export function ease(value: number): number {
  const k = clamp(value);
  return k * k * (3 - 2 * k);
}

/** Remainder that stays positive for negative input. */
export const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** Repeatable pseudo-random value between 0 and 1. */
export function noise(seed: number, scale = 43758.5): number {
  const n = Math.sin(seed) * scale;
  return n - Math.floor(n);
}

export const inside = (x: number, y: number, left: number, top: number, right: number, bottom: number) =>
  x >= left && x <= right && y >= top && y <= bottom;

/** True on the border of a rectangle. */
export const onFrame = (
  x: number,
  y: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
  weight: number
) =>
  inside(x, y, left, top, right, bottom) &&
  (x < left + weight || x > right - weight || y < top + weight || y > bottom - weight);
