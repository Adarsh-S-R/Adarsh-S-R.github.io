import Link from "next/link";
import type { ReactNode } from "react";
import { DotDrawing } from "@/components/DotDrawing";
import { ExternalLink } from "@/components/ExternalLink";
import { Section } from "@/components/Section";
import { links } from "@/lib/content";
import type { WorkDrawing } from "@/lib/dots/work";
import { cve } from "@/lib/site";

const Key = ({ children }: { children: ReactNode }) => (
  <strong className="font-medium text-accent">{children}</strong>
);

type EntryProps = { drawing: WorkDrawing; alt: string; title: string; meta: string; children: ReactNode; link?: ReactNode };

function Entry({ drawing, alt, title, meta, children, link }: EntryProps) {
  return (
    <article className="flex flex-col gap-3">
      <div className="mb-2 w-47.5">
        <DotDrawing name={drawing} alt={alt} />
      </div>
      <h3 className="title">{title}</h3>
      <p className="max-w-[46ch] text-soft">{children}</p>
      <p className="text-base text-muted">{meta}</p>
      {link}
    </article>
  );
}

export function Research() {
  return (
    <Section id="research" title="Research">
      <div className="grid gap-16 md:grid-cols-2">
        <Entry
          drawing="letter"
          alt="A signed letter with a red seal, drawn in dots"
          title="Zetozone Technologies"
          meta="Critical, responsible disclosure, December 2026"
          link={
            <ExternalLink href={links.zetozoneLetter} context="Zetozone Technologies">
              Acknowledgment letter
            </ExternalLink>
          }
        >
          Reported <Key>unauthenticated RCE</Key>, <Key>arbitrary file read and write</Key>, and{" "}
          <Key>licence forgery</Key> in the company’s business software. The vendor validated the reports and issued a
          signed letter of acknowledgment.
        </Entry>
        <Entry
          drawing="growth"
          alt="Bars growing ever more steeply, the tallest in red, drawn in dots"
          title={cve.id}
          meta="High, CVSS 4.0 score 8.7"
          link={
            <div className="flex flex-wrap gap-x-6">
              <Link href={cve.page} className="py-2">
                <span className="link">How it works</span>
                <span className="sr-only">: {cve.id}</span>
              </Link>
              <ExternalLink href={cve.record} context={cve.id}>
                CVE record
              </ExternalLink>
              <ExternalLink href={cve.nvd} context={cve.id}>
                NVD entry
              </ExternalLink>
            </div>
          }
        >
          <Key>Unauthenticated denial of service</Key> in Outline, a team knowledge base. A single long search query on a
          public link could <Key>stall the entire server</Key>. Fixed in version 1.14.0.
        </Entry>
      </div>
    </Section>
  );
}
