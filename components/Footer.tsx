import Link from "next/link";
import { Horizon } from "@/components/Horizon";
import { links } from "@/lib/content";

const PROFILES = [
  { label: "Writing", href: links.writing },
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X", href: links.x },
];

export function Footer() {
  return (
    <footer id="contact" className="mt-28 sm:mt-34">
      <div className="page">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-8 border-t border-rule pt-12 pb-14 text-base">
          <div className="flex flex-col gap-1">
            <h2 className="text-muted">Contact</h2>
            <a href={`mailto:${links.email}`} className="link py-2">
              {links.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div className="flex flex-col gap-1">
              <h2 className="text-muted">Current role</h2>
              <p className="py-2">
                Security Consultant
                <br />
                Bangalore, India
              </p>
            </div>
            <nav aria-label="Profiles" className="flex flex-col">
              <h2 className="pb-1 text-muted">Profiles</h2>
              {PROFILES.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="me noopener noreferrer" className="link py-2">
                  {label}
                </a>
              ))}
              <Link href="/gallery/" className="link py-2">
                Photos
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <Horizon />
    </footer>
  );
}
