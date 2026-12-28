import { Section } from "@/components/Section";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <ul className="flex flex-col gap-7.5">
        {skills.map(({ area, tools }) => (
          <li key={area} className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
            <h3 className="font-serif text-[clamp(28px,3.4vw,40px)] leading-[1.12] tracking-[-0.02em]">{area}</h3>
            <p className="text-soft">{tools}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
