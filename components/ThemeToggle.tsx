"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark theme"
      className="press group inline-flex size-11 items-center justify-center text-muted hover:text-ink md:-mr-3"
    >
      <Moon
        aria-hidden
        size={18}
        strokeWidth={1.6}
        className="transition-transform duration-300 group-hover:-rotate-20 dark:hidden"
      />
      <Sun
        aria-hidden
        size={18}
        strokeWidth={1.6}
        className="hidden transition-transform duration-300 group-hover:rotate-45 dark:block"
      />
    </button>
  );
}
