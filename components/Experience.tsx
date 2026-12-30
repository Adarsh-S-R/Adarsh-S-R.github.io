import { ExternalLink } from "@/components/ExternalLink";
import { Section } from "@/components/Section";
import { experience, record } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <dl className="flex gap-x-8 sm:gap-x-12">
            {record.map(({ value, label }, i) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-base text-muted">{label}</dt>
                <dd
                  className={`font-serif text-[clamp(52px,6vw,76px)] leading-none tracking-[-0.03em] ${i === 0 ? "text-accent" : ""}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="max-w-[38ch] text-soft">
            For clients in insurance, finance, healthcare, utilities, manufacturing and education.
          </p>
        </div>
        <ol className="border-b border-rule">
          {experience.map(({ role, date, text, link }) => (
            <li key={role} className="flex flex-col gap-1 border-t border-rule py-5">
              <div className="flex justify-between gap-x-6 max-sm:flex-col sm:items-baseline">
                <h3 className="title text-[23px]">{role}</h3>
                <p className="flex-none text-base text-muted tabular-nums">{date}</p>
              </div>
              <p className="max-w-[58ch] text-soft">{text}</p>
              {link && (
                <ExternalLink href={link.href} context={role}>
                  {link.label}
                </ExternalLink>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
