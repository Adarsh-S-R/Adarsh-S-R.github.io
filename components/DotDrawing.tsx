"use client";

import { useEffect, useRef } from "react";
import { mountDrawing } from "@/lib/dots/mountDrawing";
import { surfaceDrawings, type SurfaceDrawing } from "@/lib/dots/surfaces";
import { workDrawings, type WorkDrawing } from "@/lib/dots/work";

const drawings = { ...workDrawings, ...surfaceDrawings };

type Props = { name: WorkDrawing | SurfaceDrawing; alt: string };

export function DotDrawing({ name, alt }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return mountDrawing(canvas.current, drawings[name]);
  }, [name]);

  return <canvas ref={canvas} role="img" aria-label={alt} className="block aspect-84/50 w-full" />;
}
