"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = () => {
    const change = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || typeof document.startViewTransition !== "function") return change();
    document.startViewTransition(() => flushSync(change));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="press inline-flex size-11 items-center justify-center text-muted hover:text-ink"
    >
      <span className="theme-icon">
        <Moon aria-hidden size={18} strokeWidth={1.6} className="dark:hidden" />
        <Sun aria-hidden size={18} strokeWidth={1.6} className="hidden dark:block" />
      </span>
    </button>
  );
}
