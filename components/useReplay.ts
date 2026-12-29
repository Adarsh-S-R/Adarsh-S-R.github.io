"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Counts plays of a short animation: once when the element arrives on screen, then on each replay. */
export function useReplay<T extends Element>() {
  const target = useRef<T>(null);
  const [run, setRun] = useState(0);
  const replay = useCallback(() => setRun((count) => count + 1), []);

  useEffect(() => {
    if (!target.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        replay();
      },
      { threshold: 0.5 }
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [replay]);

  return { target, run, replay };
}
