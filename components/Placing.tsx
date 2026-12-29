"use client";

import type { CSSProperties } from "react";
import { useReplay } from "@/components/useReplay";

const PLACES = 8;
const ROW = 28;

type Props = { position: number; rank: string; event: string; place: string };

/** A competition as a column of dots, first place at the top. The red dot climbs to where he finished. */
export function Placing({ position, rank, event, place }: Props) {
  const { target, run, replay } = useReplay<HTMLLIElement>();
  const top = (position - 1) * ROW;

  return (
    <li ref={target} onPointerEnter={replay} className="relative" style={{ minHeight: PLACES * ROW }}>
      <svg aria-hidden width={ROW} height={PLACES * ROW} className="absolute top-0 left-0">
        {Array.from({ length: PLACES }, (_, i) => {
          const below = Math.max(0, i + 1 - position);
          return (
            i + 1 !== position && (
              <circle
                key={i}
                cx={ROW / 2}
                cy={(i + 0.5) * ROW}
                r={below ? Math.max(1.2, 4.4 - below * 0.5) : 4.6}
                className={below ? "fill-muted" : "fill-ink"}
              />
            )
          );
        })}
        <circle
          key={run}
          cx={ROW / 2}
          cy={top + ROW / 2}
          r={9}
          className={`fill-accent ${run > 0 ? "climb" : ""}`}
          style={{ "--from": `${(PLACES - position) * ROW}px` } as CSSProperties}
        />
      </svg>
      <div className="pl-10 sm:pl-12" style={{ paddingTop: top }}>
        <p className="font-serif translate-y-1 text-[44px] leading-[28px] sm:text-[48px] tracking-[-0.025em]">{rank}</p>
        <p className="pt-5 leading-snug font-medium text-balance">{event}</p>
        {place && <p className="pt-0.5 text-base text-muted">{place}</p>}
      </div>
    </li>
  );
}
