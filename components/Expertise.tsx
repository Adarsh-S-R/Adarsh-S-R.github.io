import { DotDrawing } from "@/components/DotDrawing";
import { Section } from "@/components/Section";
import { expertise } from "@/lib/content";

export function Expertise() {
  return (
    <Section
      id="expertise"
      title="Expertise"
      intro="Vulnerability assessment and penetration testing (VAPT) for web, mobile, network and desktop software."
    >
      {/* Three cells over two. The gaps show the colour behind, which draws the hairlines. */}
      <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-6">
        {expertise.map(({ area, drawing, alt, text, tools }) => (
          <li
            key={area}
            className="flex flex-col gap-3 bg-ground p-6 sm:last:col-span-2 lg:col-span-2 lg:p-7 lg:nth-[n+4]:col-span-3"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="title text-[25px]">{area}</h3>
              <div className="-mr-2 w-24 flex-none">
                <DotDrawing name={drawing} alt={`${alt}, drawn in dots`} />
              </div>
            </div>
            <p className="max-w-[46ch] text-soft">{text}</p>
            <p className="mt-auto pt-1 text-base text-muted">
              <span className="sr-only">Tools: </span>
              {tools}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
