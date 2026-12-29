import { DotDrawing } from "@/components/DotDrawing";
import { Section } from "@/components/Section";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section id="skills" title="Skills and tools">
      {/* No gap between the columns: the line in each drawing runs on into the next. */}
      <ul className="grid gap-y-11 md:max-lg:grid-cols-2 lg:grid-cols-5">
        {skills.map(({ area, drawing, alt, tools }) => (
          <li key={area} className="flex items-start gap-6 lg:flex-col lg:gap-5">
            <div className="w-32 flex-none lg:w-full">
              <DotDrawing name={drawing} alt={`${alt}, drawn in dots`} />
            </div>
            <div className="flex flex-col gap-2.5">
              <h3 className="title text-[25px] lg:text-xl lg:whitespace-nowrap xl:text-[22px]">{area}</h3>
              <ul className="flex flex-wrap gap-x-4 text-soft lg:flex-col lg:gap-y-1">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
