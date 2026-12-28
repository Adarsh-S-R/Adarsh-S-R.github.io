import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, navigation } from "@/lib/content";

export function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 pt-5 pb-7">
      <Link href="/" className="py-2.5 font-medium">
        Adarsh SR
      </Link>
      <div className="sm:order-last">
        <ThemeToggle />
      </div>
      <nav aria-label="Primary" className="flex w-full flex-wrap gap-x-4 text-base sm:ml-auto sm:w-auto sm:gap-x-7 sm:text-[17px]">
        {navigation.map(({ label, href }) => (
          <Link key={href} href={href} className="py-2.5 transition-colors hover:text-accent">
            {label}
          </Link>
        ))}
        <a
          href={links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 transition-colors hover:text-accent"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
