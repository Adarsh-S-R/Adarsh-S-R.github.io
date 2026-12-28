type Props = { href: string; children: string; /** What the link is about, for screen readers. */ context: string };

export function ExternalLink({ href, children, context }: Props) {
  return (
    <div>
      <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
        {children}
        <span className="sr-only">: {context}</span>
      </a>
    </div>
  );
}
