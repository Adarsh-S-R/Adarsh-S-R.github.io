"use client";

import { useEffect, useRef } from "react";
import { mountDrawing } from "@/lib/dots/mountDrawing";
import { workDrawings, type WorkDrawing } from "@/lib/dots/work";

type Props = { name: WorkDrawing; alt: string };

export function DotDrawing({ name, alt }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return mountDrawing(canvas.current, workDrawings[name]);
  }, [name]);

  return <canvas ref={canvas} role="img" aria-label={alt} className="block aspect-84/50 w-full" />;
}
