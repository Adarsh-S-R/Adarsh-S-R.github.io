import { addDot, createStage, fitCanvas, readPalette } from "./canvas";
import { GRID_H, GRID_W, type Drawing } from "./drawing";

/** Plays a small drawing on a canvas, starting from its first moment. */
export function mountDrawing(canvas: HTMLCanvasElement, drawing: Drawing) {
  const started = performance.now();

  const stage = createStage({
    canvas,
    interval: 40,
    draw(now, still) {
      const context = canvas.getContext("2d");
      if (!context) return;
      const { width, height } = fitCanvas(canvas);
      const palette = readPalette(canvas);
      const pitch = width / GRID_W;
      const seconds = still ? drawing.rest : (now - started) / 1000;
      const offset = still ? 0 : seconds * (drawing.scroll ?? 0);
      const rows = Math.floor(offset);
      const ground = new Path2D();
      const ink = new Path2D();
      const accent = new Path2D();

      for (let y = 0; y <= GRID_H; y++) {
        for (let x = 0; x < GRID_W; x++) {
          const value = drawing.plot(x, y + rows, seconds);
          const size = Math.abs(value);
          const empty = size <= 0.04;
          addDot(
            empty ? ground : value < 0 ? accent : ink,
            (x + 0.5) * pitch,
            (y + 0.5 - (offset - rows)) * pitch,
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

  return stage.destroy;
}
