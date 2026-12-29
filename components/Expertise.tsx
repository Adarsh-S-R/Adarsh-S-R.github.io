import { DotDrawing } from "@/components/DotDrawing";
import { Section } from "@/components/Section";
import { expertise } from "@/lib/content";

export function Expertise() {
  return (
    <Section id="expertise" title="Expertise">
      {/* No gap between the columns: the line in each drawing runs on into the next. */}
      <ul className="grid gap-y-12 md:max-lg:grid-cols-2 lg:grid-cols-5">
        {expertise.map(({ area, drawing, alt, skills, tools }) => (
          <li key={area} className="flex items-start gap-6 lg:flex-col lg:gap-5">
            <div className="w-28 flex-none lg:w-full">
              <DotDrawing name={drawing} alt={`${alt}, drawn in dots`} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="title text-[25px] lg:text-xl lg:whitespace-nowrap xl:text-[22px]">{area}</h3>
              <ul className="flex flex-col gap-1 text-soft">
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p className="pt-2 text-[15px] text-muted">
                <span className="sr-only">Tools: </span>
                {tools}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
