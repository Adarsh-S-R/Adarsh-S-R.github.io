"use client";

import { useEffect, useRef, useState } from "react";

const RED = 17;
const DELAY_MS = 55;

/** A hundred dots, one of them red. A ripple runs out from it on arrival, on hover and on tap. */
export function OneInHundred() {
  const svg = useRef<SVGSVGElement>(null);
  const [run, setRun] = useState(0);
  const ripple = () => setRun((count) => count + 1);

  useEffect(() => {
    if (!svg.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        ripple();
      },
      { threshold: 0.6 }
    );
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svg}
      viewBox="0 0 100 100"
      role="img"
      aria-label="A hundred dots, with one in red"
      onPointerEnter={ripple}
      className="block w-full"
    >
      <g key={run}>
        {Array.from({ length: 100 }, (_, i) => {
          const column = i % 10;
          const row = Math.floor(i / 10);
          const away = Math.hypot(column - (RED % 10), row - Math.floor(RED / 10));
          return (
            <circle
              key={i}
              cx={column * 10 + 5}
              cy={row * 10 + 5}
              r={i === RED ? 4.3 : 2.5}
              className={`${i === RED ? "fill-accent" : "fill-ink"} ${run > 0 ? "ripple" : ""}`}
              style={{ animationDelay: `${Math.round(away * DELAY_MS)}ms` }}
            />
          );
        })}
      </g>
    </svg>
  );
}
