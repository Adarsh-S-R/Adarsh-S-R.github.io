"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { findings } from "@/lib/content";
import { findingDrawings } from "@/lib/dots/findings";
import { mountDrawing } from "@/lib/dots/mountDrawing";

const STEPS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** A list of findings beside a drawing that acts out the selected one. */
export function FindingsExplorer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const selected = findings[index]!;

  useEffect(() => {
    if (canvas.current) return mountDrawing(canvas.current, findingDrawings[selected.id]);
  }, [selected.id]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + findings.length) % findings.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-9 lg:flex-row-reverse lg:items-center lg:gap-18">
      <div className="flex min-w-0 flex-col gap-6 lg:flex-[1.15]">
        <canvas
          ref={canvas}
          role="img"
          aria-label={`${selected.title}, drawn in dots`}
          className="block aspect-84/50 w-full"
        />
        <div className="grid">
          {/* Every explanation stays in the page and shares one cell, so the height never jumps. */}
          {findings.map(({ id, severity, area, text }, i) => (
            <div
              key={id}
              id={`finding-${id}`}
              role="tabpanel"
              aria-labelledby={`finding-${id}-tab`}
              className={`col-start-1 row-start-1 flex flex-col gap-2 ${i === index ? "" : "invisible"}`}
            >
              <p className="text-base text-muted">
                <span className="font-medium text-accent">{severity}</span>, {area}
              </p>
              <p className="max-w-[48ch] text-[19px]/[1.55] text-soft">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <div
        role="tablist"
        aria-label="Findings"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex min-w-0 flex-col items-start lg:flex-1"
      >
        {findings.map(({ id, title }, i) => (
          <button
            key={id}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            id={`finding-${id}-tab`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`finding-${id}`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setIndex(i);
            }}
            className={`relative py-2.5 text-left font-serif text-[clamp(27px,3vw,36px)] leading-[1.2] tracking-[-0.02em] transition duration-300 ${
              i === index ? "translate-x-6 text-ink" : "text-muted active:text-ink"
            }`}
          >
            <span
              aria-hidden
              className={`absolute top-1/2 -left-6 size-2.5 -translate-y-1/2 rounded-full bg-accent transition duration-300 ${
                i === index ? "" : "scale-0"
              }`}
            />
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}
