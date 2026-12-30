import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = { href: string; children: string };

/** The way back from a page that is not in the navigation. */
export function BackLink({ href, children }: Props) {
  return (
    <Link href={href} className="group/back inline-flex min-h-11 items-center gap-2 self-start">
      <ArrowLeft
        aria-hidden
        size={17}
        strokeWidth={1.6}
        className="text-muted transition group-hover/back:-translate-x-0.5 group-hover/back:text-accent group-active/back:text-accent"
      />
      <span className="link">{children}</span>
    </Link>
  );
}
