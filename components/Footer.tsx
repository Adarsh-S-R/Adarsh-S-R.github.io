import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { Horizon } from "@/components/Horizon";
import { Section } from "@/components/Section";
import { links } from "@/lib/content";

const PROFILES = [
  { label: "Writing", detail: "research.triada.in", href: links.writing },
  { label: "GitHub", detail: "Adarsh-S-R", href: links.github },
  { label: "LinkedIn", detail: "adarsh-sr", href: links.linkedin },
  { label: "X", detail: "@adarsh_sr_", href: links.x },
];

const ROW =
  "group flex min-h-14 items-center justify-between gap-4 border-t border-rule transition-[padding] max-md:active:pl-3 md:flex-col md:items-start md:justify-start md:gap-0.5 md:border-t-0";

function Entry({ label, detail }: { label: string; detail: string }) {
  return (
    <>
      <span className="font-medium transition-colors group-hover:text-accent group-active:text-accent">{label}</span>
      <span className="text-base text-muted transition-colors group-hover:text-ink">{detail}</span>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="page">
        <Section id="contact" title="Contact">
          <div className="flex flex-col gap-3">
            <p className="text-soft">Security Consultant, Bangalore, India</p>
            <div className="flex flex-wrap items-center gap-x-9 gap-y-3">
              <a
                href={`mailto:${links.email}`}
                className="flex min-h-11 items-center font-serif text-[clamp(26px,4.6vw,56px)] leading-[1.25] tracking-[-0.025em]"
              >
                <span className="link [--lift:0.17em]">{links.email}</span>
              </a>
              <CopyEmail email={links.email} />
            </div>
          </div>
          <nav aria-label="Profiles" className="pb-16 md:border-t md:border-rule md:pt-8">
            <ul className="grid max-md:border-b max-md:border-rule md:grid-cols-5">
              {PROFILES.map(({ label, detail, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="me noopener noreferrer" className={ROW}>
                    <Entry label={label} detail={detail} />
                  </a>
                </li>
              ))}
              <li>
                <Link href="/gallery/" className={ROW}>
                  <Entry label="Photos" detail="Security events" />
                </Link>
              </li>
            </ul>
          </nav>
        </Section>
      </div>
      <Horizon />
    </footer>
  );
}
