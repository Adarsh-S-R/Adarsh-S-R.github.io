"use client";

import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes";
import { useEffect, type ReactNode } from "react";

/** The browser's own bar follows the switch too, not only the system setting. */
function BrowserBar() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const ground = getComputedStyle(document.documentElement).getPropertyValue("--ground").trim();
    if (!ground) return;
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", ground));
  }, [resolvedTheme]);
  return null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <BrowserBar />
      {children}
    </NextThemeProvider>
  );
}
