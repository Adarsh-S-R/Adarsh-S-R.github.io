const EASE = 0.14;
/** A tap is brief, so the bend stays a moment after the finger lifts. */
const TAP_HOLD_MS = 450;

type LensOptions = {
  canvas: HTMLCanvasElement;
  /** Width of the drawing in cells. */
  columns: number;
  /** Reach of the lens, in cells. */
  radius: number;
  strength: number;
  /** Runs whenever the lens needs another frame. */
  onChange: () => void;
};

/** Pushes dots away from the pointer or finger, and lets them settle back. */
export function createLens({ canvas, columns, radius, strength, onChange }: LensOptions) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let x = 0;
  let y = 0;
  let push = 0;
  let pull = 0;
  let hold = 0;

  const onMove = (event: PointerEvent) => {
    if (reduced.matches) return;
    clearTimeout(hold);
    const box = canvas.getBoundingClientRect();
    const scale = columns / box.width;
    x = (event.clientX - box.left) * scale;
    y = (event.clientY - box.top) * scale;
    pull = 1;
    onChange();
  };
  const onEnd = (event: PointerEvent) => {
    clearTimeout(hold);
    const release = () => {
      pull = 0;
      onChange();
    };
    if (event.pointerType === "mouse") release();
    else hold = window.setTimeout(release, TAP_HOLD_MS);
  };

  canvas.addEventListener("pointerdown", onMove);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onEnd);
  canvas.addEventListener("pointercancel", onEnd);

  return {
    /** Moves the lens on by one frame. */
    step() {
      push += (pull - push) * EASE;
    },
    /** True while the lens is still opening or closing. */
    get moving() {
      return Math.abs(pull - push) > 0.01;
    },
    get open() {
      return push > 0.01;
    },
    /** How far to move the dot at a position, as a multiple of its offset from the pointer. */
    bend(cellX: number, cellY: number): readonly [number, number] {
      const dx = cellX - x;
      const dy = cellY - y;
      const away = Math.hypot(dx, dy);
      if (push <= 0.01 || away === 0 || away >= radius) return [cellX, cellY];
      const near = 1 - away / radius;
      const shift = (near * near * strength * push) / radius;
      return [cellX + dx * shift, cellY + dy * shift];
    },
    destroy() {
      clearTimeout(hold);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onEnd);
      canvas.removeEventListener("pointercancel", onEnd);
    },
  };
}
