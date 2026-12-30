"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { heroScenes } from "@/lib/content";
import { mountHero } from "@/lib/dots/mountHero";

const TURN_MS = 7000;

/** The large drawing, with the introduction on the left and what the drawing means on the right. */
export function HeroStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<ReturnType<typeof mountHero> | null>(null);
  const [index, setIndex] = useState(0);
  /** Set once the visitor picks a drawing, which ends the rotation. */
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const paused = held || hovered || !visible;
  const scene = heroScenes[index]!;

  useEffect(() => {
    if (!canvas.current) return;
    const mounted = mountHero(canvas.current, 0);
    hero.current = mounted;
    return () => {
      mounted.destroy();
      hero.current = null;
    };
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const show = (next: number) => {
    if (next === index) return;
    hero.current?.show(next);
    setIndex(next);
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      const next = (index + 1) % heroScenes.length;
      hero.current?.show(next);
      setIndex(next);
    }, TURN_MS);
    return () => clearTimeout(timer);
  }, [paused, index]);

  return (
    <div
      ref={root}
      onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
    >
      {/* On short screens the drawing gives up height, so the words below it are in view without scrolling. */}
      <canvas
        ref={canvas}
        role="img"
        aria-label={scene.alt}
        className="mx-auto block aspect-200/82 w-full sm:max-w-[max(30rem,(100svh-24.5rem)*2.44)]"
      />
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-7 pt-7 lg:pt-8">
        {children}
        <div className="flex w-full flex-col justify-between gap-6 sm:max-w-90">
          <div className="flex min-h-37 flex-col gap-2.5">
            <p className="title text-accent">{scene.title}</p>
            <p className="text-soft">{scene.text}</p>
          </div>
          <div role="group" aria-label="Choose the artwork" className="flex gap-2.5">
            {heroScenes.map(({ title }, i) => (
              <button
                key={title}
                type="button"
                aria-label={title}
                aria-pressed={i === index}
                onClick={() => {
                  setHeld(true);
                  show(i);
                }}
                className="group flex min-h-11 flex-1 items-center"
              >
                <span
                  className={`block h-[3px] w-full origin-center transition duration-300 group-hover:scale-y-200 group-active:scale-y-200 ${
                    i === index ? "bg-accent" : "bg-muted/45 group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
