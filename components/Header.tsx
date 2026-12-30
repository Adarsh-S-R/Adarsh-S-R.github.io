"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, navigation } from "@/lib/content";

/** How far down the screen a section must reach before it counts as current. */
const READING_LINE = 0.4;
/** The pill opens past the first distance and closes before the second, so it never flickers between them. */
const PILL_ON = 32;
const PILL_OFF = 8;

/** Sections with no link of their own light up the link before them. */
const PARENT: Record<string, string> = { research: "findings", expertise: "projects", recognition: "projects" };

function useScrollState() {
  const [state, setState] = useState({ scrolled: false, current: "" });

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      const reached = [...document.querySelectorAll("section[id]")].findLast(
        (section) => section.getBoundingClientRect().top <= line
      );
      const current = reached ? (PARENT[reached.id] ?? reached.id) : "";
      setState((last) => {
        const scrolled = window.scrollY > (last.scrolled ? PILL_OFF : PILL_ON);
        return last.scrolled === scrolled && last.current === current ? last : { scrolled, current };
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return state;
}

export function Header() {
  const { scrolled, current } = useScrollState();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header data-scrolled={scrolled} data-open={open} className="nav sticky top-0 z-20">
      <div className="nav-bar flex h-16 items-center justify-between px-7 md:h-18">
        <span aria-hidden className="nav-glass max-md:hidden" />
        <Link href="/" onClick={close} className="nav-name flex min-h-11 items-center font-medium">
          Adarsh SR
        </Link>

        <div className="nav-links flex items-center md:gap-7">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-7 text-base">
              {navigation.map(({ label, section }) => {
                const active = section === current;
                return (
                  <li key={section}>
                    <Link
                      href={`/#${section}`}
                      aria-current={active ? "location" : undefined}
                      className={`flex h-11 items-center transition-colors duration-300 hover:text-ink ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-1 text-base text-muted transition-colors duration-300 hover:text-ink md:flex"
          >
            Resume
            <ArrowUpRight aria-hidden size={15} strokeWidth={1.6} />
          </a>
          <div className="flex items-center">
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
              className="press ml-2 flex h-11 items-center md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="menu absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-rule bg-ground md:hidden"
      >
        <ul className="page flex flex-col pt-2 pb-8">
          {navigation.map(({ label, section }) => (
            <li key={section} className="border-b border-rule">
              <Link
                href={`/#${section}`}
                onClick={close}
                className="title flex min-h-16 items-center transition-[padding,color] active:pl-3 active:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="border-b border-rule">
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="title flex min-h-16 items-center transition-[padding,color] active:pl-3 active:text-accent"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
