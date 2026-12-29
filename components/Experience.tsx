import { Section } from "@/components/Section";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <p className="max-w-[27em] font-serif text-[clamp(26px,3vw,36px)] leading-[1.28] tracking-[-0.018em] text-pretty">
        <strong className="font-medium text-accent">More than 380 findings</strong> reported across 22 client
        engagements, covering web, API, mobile and internal networks.
      </p>
      <ol className="grid gap-y-11 pt-3 sm:grid-cols-2 lg:grid-cols-4">
        {experience.map(({ role, date, text }, i) => (
          <li key={role} className="group flex flex-col gap-2">
            <div aria-hidden className="mb-3.5 flex h-4 items-center">
              <span
                className={`flex-none rounded-full transition duration-300 group-hover:scale-130 group-hover:bg-accent ${i === 0 ? "size-4 bg-accent" : "size-[11px] bg-ink"}`}
              />
              {i < experience.length - 1 && <span className="dotted-line mx-2 flex-1 max-lg:hidden" />}
            </div>
            <h3 className="title text-[25px]">{role}</h3>
            <p className="text-base text-muted">{date}</p>
            <p className="pr-5 text-soft">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
