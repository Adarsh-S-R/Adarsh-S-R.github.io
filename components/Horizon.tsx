"use client";

import { useEffect, useRef } from "react";
import { mountHorizon } from "@/lib/dots/mountHorizon";

export function Horizon() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return mountHorizon(canvas.current, "Adarsh");
  }, []);

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label="The name Adarsh rising out of misty hills beside a red sun, drawn in dots"
      className="block h-[clamp(480px,47vw,600px)] w-full font-serif"
    />
  );
}
