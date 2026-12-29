import { addDot, createStage, fitCanvas, readPalette } from "./canvas";
import { GRID_H, GRID_W, type Drawing } from "./drawing";
import { createLens } from "./lens";

/** Plays a small drawing on a canvas from its first moment, bending under the pointer. */
export function mountDrawing(canvas: HTMLCanvasElement, drawing: Drawing) {
  const started = performance.now();
  // The drawing is already running while it is on screen, so the lens never has to ask for frames.
  const lens = createLens({ canvas, columns: GRID_W, radius: 15, strength: 11, onChange: () => {} });

  const stage = createStage({
    canvas,
    interval: () => (lens.open || lens.moving ? 0 : 40),
    draw(now, still) {
      const context = canvas.getContext("2d");
      if (!context) return;
      const { width, height } = fitCanvas(canvas);
      const palette = readPalette(canvas);
      const pitch = width / GRID_W;
      const seconds = still ? drawing.rest : (now - started) / 1000;
      const offset = still ? 0 : seconds * (drawing.scroll ?? 0);
      const rows = Math.floor(offset);
      lens.step();
      const ground = new Path2D();
      const ink = new Path2D();
      const accent = new Path2D();

      for (let y = 0; y <= GRID_H; y++) {
        for (let x = 0; x < GRID_W; x++) {
          const value = drawing.plot(x, y + rows, seconds);
          const size = Math.abs(value);
          const empty = size <= 0.04;
          const [dotX, dotY] = lens.bend(x + 0.5, y + 0.5 - (offset - rows));
          addDot(
            empty ? ground : value < 0 ? accent : ink,
            dotX * pitch,
            dotY * pitch,
            pitch * (empty ? 0.1 : 0.13 + size * 0.33)
          );
        }
      }

      context.clearRect(0, 0, width, height);
      if (canvas.clientWidth > 300) {
        context.fillStyle = palette.ground;
        context.fill(ground);
      }
      context.fillStyle = palette.ink;
      context.fill(ink);
      context.fillStyle = palette.accent;
      context.fill(accent);
    },
  });

  return () => {
    lens.destroy();
    stage.destroy();
  };
}
