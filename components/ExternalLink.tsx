import { ArrowUpRight } from "lucide-react";

type Props = { href: string; children: string; /** What the link is about, for screen readers. */ context: string };

export function ExternalLink({ href, children, context }: Props) {
  return (
    <div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link inline-flex items-center gap-1.5 py-2"
      >
        <span className="link">{children}</span>
        <span className="sr-only">: {context}</span>
        <ArrowUpRight
          aria-hidden
          size={16}
          strokeWidth={1.6}
          className="text-muted transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent group-active/link:text-accent"
        />
      </a>
    </div>
  );
}
