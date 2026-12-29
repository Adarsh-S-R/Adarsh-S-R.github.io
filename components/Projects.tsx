import { DotDrawing } from "@/components/DotDrawing";
import { ExternalLink } from "@/components/ExternalLink";
import { Section } from "@/components/Section";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ name, drawing, alt, text, stack, links }, i) => {
          const featured = i === 0;
          return (
            <article
              key={name}
              className={`flex flex-col gap-5 ${featured ? "sm:col-span-2 sm:flex-row sm:items-start sm:gap-10" : ""}`}
            >
              <div className={featured ? "sm:flex-[1.25]" : "max-w-65"}>
                <DotDrawing name={drawing} alt={alt} />
              </div>
              <div className={`flex flex-col gap-1.5 ${featured ? "sm:flex-1" : ""}`}>
                <h3 className={`title ${featured ? "text-[34px]" : "text-2xl"}`}>{name}</h3>
                <p className="text-soft">{text}</p>
                <p className="text-base text-muted">{stack}</p>
                <div className="flex flex-wrap gap-x-6">
                  {links.map(({ label, href }) => (
                    <ExternalLink key={href} href={href} context={name}>
                      {label}
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
