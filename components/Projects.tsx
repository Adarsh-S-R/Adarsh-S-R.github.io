import { DotDrawing } from "@/components/DotDrawing";
import { ExternalLink } from "@/components/ExternalLink";
import { Section } from "@/components/Section";
import { projects, type Project } from "@/lib/content";

const [featured, ...others] = projects;

function Links({ name, links }: Pick<Project, "name" | "links">) {
  return (
    <div className="flex flex-wrap gap-x-6">
      {links.map(({ label, href }) => (
        <ExternalLink key={href} href={href} context={name}>
          {label}
        </ExternalLink>
      ))}
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      {featured && (
        <article className="grid items-center gap-x-8 gap-y-6 md:grid-cols-2">
          <DotDrawing name={featured.drawing} alt={featured.alt} />
          <div className="flex flex-col gap-3 md:pl-8">
            <h3 className="title text-[34px]">{featured.name}</h3>
            <p className="max-w-[46ch] text-soft">{featured.text}</p>
            <p className="text-base text-muted">{featured.stack}</p>
            <Links name={featured.name} links={featured.links} />
          </div>
        </article>
      )}
      {/* Each project spans four shared rows, so names, text and links line up across the grid. */}
      <div className="grid gap-x-8 gap-y-3 border-t border-rule pt-12 sm:grid-cols-2 lg:grid-cols-4">
        {others.map(({ name, drawing, alt, text, stack, links }) => (
          <article key={name} className="row-span-4 grid grid-rows-subgrid pb-9 lg:pb-0">
            <div className="mb-2 max-w-64 lg:max-w-none">
              <DotDrawing name={drawing} alt={alt} />
            </div>
            <h3 className="title text-2xl">{name}</h3>
            <p className="text-soft">{text}</p>
            <div>
              <p className="text-base text-muted">{stack}</p>
              <Links name={name} links={links} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
