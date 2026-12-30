export type Palette = { ink: string; ground: string; accent: string; hills: string[] };

const palettes = new Map<string, Palette>();

/** Reads the drawing colours from the current theme, once for each theme. */
export function readPalette(element: Element): Palette {
  const theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
  const known = palettes.get(theme);
  if (known) return known;
  const styles = getComputedStyle(element);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  const palette = {
    ink: read("--ink"),
    ground: read("--dot"),
    accent: read("--accent"),
    hills: ["--hill-1", "--hill-2", "--hill-3", "--hill-4"].map(read),
  };
  palettes.set(theme, palette);
  return palette;
}

/** Matches the canvas buffer to its size on screen. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const density = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(canvas.clientWidth * density);
  const height = Math.round(canvas.clientHeight * density);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return { width, height };
}

export function addDot(path: Path2D, x: number, y: number, radius: number) {
  path.moveTo(x + radius, y);
  path.arc(x, y, radius, 0, Math.PI * 2);
}

/** Gaps between frames, in milliseconds: about 60 a second, or 30 when drawing takes too long. */
const SMOOTH = 13;
const RELAXED = 30;
/** Time the drawings on screen may take together before they relax, and before they speed up again. */
const BUSY = 7;
const CALM = 4;

/** Recent drawing time of each drawing on screen. */
const costs = new Map<object, number>();
let relaxed = false;

function frameGap() {
  let total = 0;
  for (const cost of costs.values()) total += cost;
  relaxed = total > (relaxed ? CALM : BUSY);
  return relaxed ? RELAXED : SMOOTH;
}

type StageOptions = {
  canvas: HTMLCanvasElement;
  /** Draws one frame. `still` is true when motion is reduced. */
  draw: (now: number, still: boolean) => void;
  /** Runs before the first draw and before the draw after each change of size. */
  onResize?: () => void;
};

/**
 * Runs a drawing only while it is on screen, and does no work before then. It
 * redraws on resize and on theme change, and shows a single still frame when the visitor asks for less motion.
 */
export function createStage({ canvas, draw, onResize }: StageOptions) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let resized = true;
  let frame = 0;
  let last = 0;
  const key = {};

  const paint = () => {
    if (!visible || !canvas.clientWidth) return;
    if (resized) onResize?.();
    resized = false;
    const started = performance.now();
    draw(started, reduced.matches);
    const cost = performance.now() - started;
    costs.set(key, (costs.get(key) ?? cost) * 0.9 + cost * 0.1);
  };
  const tick = (now: number) => {
    if (now - last >= frameGap()) {
      last = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  };
  const restart = () => {
    cancelAnimationFrame(frame);
    paint();
    if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
  };

  const sizes = new ResizeObserver(() => {
    resized = true;
    restart();
  });
  const views = new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (!visible) costs.delete(key);
      restart();
    },
    { rootMargin: "160px" }
  );
  const themes = new MutationObserver(paint);

  sizes.observe(canvas);
  views.observe(canvas);
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  reduced.addEventListener("change", restart);

  return {
    paint,
    destroy() {
      cancelAnimationFrame(frame);
      costs.delete(key);
      sizes.disconnect();
      views.disconnect();
      themes.disconnect();
      reduced.removeEventListener("change", restart);
    },
  };
}
