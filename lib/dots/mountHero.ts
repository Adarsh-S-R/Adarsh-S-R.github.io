import { threshold } from "./bayer";
import { addDot, fitCanvas, readPalette } from "./canvas";
import { clamp } from "./geometry";
import { decodeScene, SCENE_H, SCENE_W } from "./scenes";

const SWEEP = 420;
const DITHER = 380;
const FADE = 320;
const LENS = 17;

/** Draws the hero scenes, dissolving from one to the next and bending under the pointer. */
export function mountHero(canvas: HTMLCanvasElement, first: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let from: Float32Array = new Float32Array(SCENE_W * SCENE_H);
  let to = decodeScene(first);
  let started = performance.now();
  let frame = 0;
  let pointer = { x: -99, y: -99 };
  let push = 0;
  let pull = 0;

  const cell = (i: number, now: number) => {
    const target = to[i]!;
    if (reduced.matches) return target;
    const x = i % SCENE_W;
    const y = Math.floor(i / SCENE_W);
    const wait = (x / SCENE_W) * SWEEP + threshold(x, y) * DITHER;
    const k = clamp((now - started - wait) / FADE);
    const source = from[i]!;
    if (k === 0) return source;
    if (k === 1) return target;
    if (source * target < 0) return k < 0.5 ? source * (1 - 2 * k) : target * (2 * k - 1);
    return source + (target - source) * (1 - (1 - k) * (1 - k));
  };

  const paint = (now: number) => {
    frame = 0;
    const context = canvas.getContext("2d");
    if (!context || !canvas.clientWidth) return;
    const { width, height } = fitCanvas(canvas);
    const palette = readPalette(canvas);
    const pitch = width / SCENE_W;
    const ink = new Path2D();
    const accent = new Path2D();
    push += (pull - push) * 0.14;

    for (let i = 0; i < to.length; i++) {
      const value = cell(i, now);
      const size = Math.abs(value);
      if (size < 0.03) continue;
      let x = (i % SCENE_W) + 0.5;
      let y = Math.floor(i / SCENE_W) + 0.5;
      if (push > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const away = Math.hypot(dx, dy);
        if (away > 0 && away < LENS) {
          const near = 1 - away / LENS;
          const shift = (away / LENS) * near * near * 15 * push;
          x += (dx / away) * shift;
          y += (dy / away) * shift;
        }
      }
      addDot(value < 0 ? accent : ink, x * pitch, y * pitch, pitch * (0.07 + size * 0.45));
    }

    context.clearRect(0, 0, width, height);
    context.fillStyle = palette.ink;
    context.fill(ink);
    context.fillStyle = palette.accent;
    context.fill(accent);

    const dissolving = !reduced.matches && now - started < SWEEP + DITHER + FADE + 130;
    if (dissolving || Math.abs(pull - push) > 0.01) request();
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const onMove = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    const scale = SCENE_W / box.width;
    pointer = { x: (event.clientX - box.left) * scale, y: (event.clientY - box.top) * scale };
    pull = 1;
    request();
  };
  const onLeave = () => {
    pull = 0;
    request();
  };

  const sizes = new ResizeObserver(request);
  const themes = new MutationObserver(request);
  sizes.observe(canvas);
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  reduced.addEventListener("change", request);
  request();

  return {
    show(index: number) {
      const now = performance.now();
      from = Float32Array.from(to, (_, i) => cell(i, now));
      to = decodeScene(index);
      started = now;
      request();
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      themes.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      reduced.removeEventListener("change", request);
    },
  };
}
