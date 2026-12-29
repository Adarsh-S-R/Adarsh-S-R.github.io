"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/Mark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, navigation } from "@/lib/content";

/** How far down the screen a section must reach before it counts as current. */
const READING_LINE = 0.4;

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
      const next = { scrolled: window.scrollY > 8, current: reached?.id ?? "" };
      setState((last) => (last.scrolled === next.scrolled && last.current === next.current ? last : next));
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
    <header
      className={`sticky top-0 z-20 border-b bg-ground transition-colors ${
        scrolled || open ? "border-rule" : "border-transparent"
      }`}
    >
      <div className="page flex h-16 items-center justify-between">
        <Link href="/" onClick={close} className="flex min-h-11 items-center gap-3 font-medium">
          <Mark className="h-[21px]" />
          Adarsh SR
        </Link>

        <div className="flex items-center md:gap-3 lg:gap-5">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-5 text-base lg:gap-8">
              {navigation.map(({ label, section }) => {
                const active = section === current;
                return (
                  <li key={section}>
                    <Link
                      href={`/#${section}`}
                      aria-current={active ? "location" : undefined}
                      className={`group relative flex h-11 items-center transition-colors hover:text-ink ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {label}
                      <span
                        aria-hidden
                        className={`absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 rounded-full transition duration-300 ${
                          active ? "bg-accent" : "scale-0 bg-muted group-hover:scale-100"
                        }`}
                      />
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
            className="dither ml-2 hidden h-9 items-center border border-ink px-4 text-base md:flex"
          >
            Resume
          </a>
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

      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-rule bg-ground md:hidden"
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
