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
      className="inline-flex size-11 md:-mr-3 items-center justify-center text-muted transition-colors hover:text-ink"
    >
      <Moon aria-hidden size={18} strokeWidth={1.6} className="dark:hidden" />
      <Sun aria-hidden size={18} strokeWidth={1.6} className="hidden dark:block" />
    </button>
  );
}
