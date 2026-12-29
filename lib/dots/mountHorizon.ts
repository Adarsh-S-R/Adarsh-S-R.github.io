import { threshold } from "./bayer";
import { addDot, createStage, fitCanvas, readPalette } from "./canvas";

const HILLS = [
  { top: 0.47, rise: 0.05, waves: 5.2, drift: 0.01 },
  { top: 0.58, rise: 0.062, waves: 4.1, drift: 0.017 },
  { top: 0.7, rise: 0.066, waves: 3.2, drift: 0.026 },
  { top: 0.83, rise: 0.06, waves: 2.4, drift: 0.038 },
];
const OVERSAMPLE = 4;

/** Draws a word rising out of misty hills beside the sun. */
export function mountHorizon(canvas: HTMLCanvasElement, word: string) {
  const family = getComputedStyle(canvas).fontFamily;
  let small = false;
  let pitch = 7;
  let columns = 0;
  let rows = 0;
  let coverage = new Float32Array(0);

  /** Samples the word into grid cells, each holding how much of it is covered. */
  const layout = () => {
    if (!canvas.clientWidth) return;
    small = canvas.clientWidth < 700;
    pitch = small ? 3.25 : 7;
    columns = Math.ceil(canvas.clientWidth / pitch);
    rows = Math.ceil(canvas.clientHeight / pitch);

    const sample = document.createElement("canvas");
    sample.width = columns * OVERSAMPLE;
    sample.height = rows * OVERSAMPLE;
    const context = sample.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    context.font = `400 200px ${family}`;
    const fitted = (200 * sample.width * (small ? 0.86 : 0.62)) / context.measureText(word).width;
    context.font = `400 ${Math.min(fitted, sample.height * 0.6)}px ${family}`;
    const baseline = Math.round(rows * (small ? 0.465 : 0.53)) * OVERSAMPLE;
    context.fillText(word, sample.width * 0.055, baseline);

    const { data } = context.getImageData(0, 0, sample.width, sample.height);
    coverage = new Float32Array(columns * rows);
    for (let i = 0; i < sample.width * sample.height; i++) {
      const x = Math.floor((i % sample.width) / OVERSAMPLE);
      const y = Math.floor(i / sample.width / OVERSAMPLE);
      coverage[y * columns + x]! += data[i * 4 + 3]! / (255 * OVERSAMPLE * OVERSAMPLE);
    }
  };

  const stage = createStage({
    canvas,
    interval: () => 45,
    onResize: layout,
    draw(now, still) {
      const context = canvas.getContext("2d");
      if (!context || !coverage.length) return;
      const { width, height } = fitCanvas(canvas);
      const palette = readPalette(canvas);
      const cell = (width / canvas.clientWidth) * pitch;
      const seconds = still ? 0 : now / 1000;
      const hills = HILLS.map(() => new Path2D());
      const sun = new Path2D();
      const ink = new Path2D();
      const sunX = columns * (small ? 0.8 : 0.82);
      const sunY = rows * (small ? 0.15 : 0.36);
      const sunSize = Math.min(rows * 0.155, columns * 0.12);

      for (let x = 0; x < columns; x++) {
        const ridges = HILLS.map(({ top, rise, waves, drift }, i) => {
          const u = (x / columns) * waves + i * 7.3 + seconds * drift;
          const wave = Math.sin(u * 1.7) * 0.6 + Math.sin(u * 3.1 + 1.3) * 0.28 + Math.sin(u * 7.7 + i) * 0.12;
          return rows * (top - rise * wave);
        });
        for (let y = 0; y < rows; y++) {
          const hill = ridges.findLastIndex((ridge) => y >= ridge);
          const letter = coverage[y * columns + x]!;
          let size = 0;
          let path = ink;
          if (hill >= 0) {
            const depth = (y - ridges[hill]!) / (rows * (hill === 3 ? 0.5 : 0.17));
            const mist = 0.16 * Math.sin(x * 0.07 + y * 0.19 + seconds * 0.35 + hill * 2);
            size = Math.max(0.14, 1 - depth * 0.85 + mist * Math.min(1, depth * 2));
            path = hills[hill]!;
            const sunk = (y - ridges[0]!) / (rows * 0.07);
            if (hill === 0 && letter > 0.3 && threshold(x, y) > sunk) {
              size = letter;
              path = ink;
            }
          } else if (letter > 0.12) {
            size = letter;
          } else if (Math.hypot(x - sunX, y - sunY) < sunSize) {
            size = 0.92;
            path = sun;
          }
          if (size > 0) addDot(path, (x + 0.5) * cell, (y + 0.5) * cell, cell * 0.47 * Math.sqrt(Math.min(1, size)));
        }
      }

      context.clearRect(0, 0, width, height);
      hills.forEach((path, i) => {
        context.fillStyle = palette.hills[i]!;
        context.fill(path);
      });
      context.fillStyle = palette.ink;
      context.fill(ink);
      context.fillStyle = palette.accent;
      context.fill(sun);
    },
  });

  let mounted = true;
  document.fonts.load(`400 100px ${family}`, word).then(
    () => {
      // Before the first draw the grid is empty, and that draw will lay it out with the font in place.
      if (!mounted || !columns) return;
      layout();
      stage.paint();
    },
    () => {}
  );

  return () => {
    mounted = false;
    stage.destroy();
  };
}
