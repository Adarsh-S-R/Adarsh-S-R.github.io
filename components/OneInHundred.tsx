"use client";

import { useReplay } from "@/components/useReplay";

const COLUMNS = 20;
const ROWS = 5;
const RED = { column: 14, row: 1 };
const DELAY_MS = 40;

/** A hundred dots, one of them red. A ripple runs out from it on arrival, on hover and on tap. */
export function OneInHundred() {
  const { target, run, replay } = useReplay<SVGSVGElement>();

  return (
    <svg
      ref={target}
      viewBox={`0 0 ${COLUMNS * 10} ${ROWS * 10}`}
      role="img"
      aria-label="A hundred dots, with one in red"
      onPointerEnter={replay}
      className="block w-full"
    >
      <g key={run}>
        {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
          const column = i % COLUMNS;
          const row = Math.floor(i / COLUMNS);
          const away = Math.hypot(column - RED.column, row - RED.row);
          return (
            <circle
              key={i}
              cx={column * 10 + 5}
              cy={row * 10 + 5}
              r={away === 0 ? 4 : 2.2}
              className={`${away === 0 ? "fill-accent" : "fill-ink"} ${run > 0 ? "ripple" : ""}`}
              style={{ animationDelay: `${Math.round(away * DELAY_MS)}ms` }}
            />
          );
        })}
      </g>
    </svg>
  );
}
