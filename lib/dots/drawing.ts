export const GRID_W = 84;
export const GRID_H = 50;

/**
 * Returns the size of the dot at a grid cell at a moment in time.
 * Positive is ink, negative is the accent colour, 0 is empty ground.
 */
export type Plot = (x: number, y: number, seconds: number) => number;

export type Drawing = {
  plot: Plot;
  /** The moment shown when motion is reduced. */
  rest: number;
  /** Rows the drawing scrolls per second. */
  scroll?: number;
};
