import { OneInHundred } from "@/components/OneInHundred";
import { Placing } from "@/components/Placing";
import { Section } from "@/components/Section";
import { credentials, placings, topOnePercent } from "@/lib/content";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <div className="grid items-center gap-x-12 gap-y-10 pt-4 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h3 className="font-serif text-[clamp(64px,7.5vw,92px)] leading-none tracking-[-0.04em] whitespace-nowrap">
            Top 1%
          </h3>
          <ul className="flex flex-wrap gap-x-8 gap-y-1 text-soft">
            {topOnePercent.map((where) => (
              <li key={where}>{where}</li>
            ))}
          </ul>
        </div>
        <OneInHundred />
      </div>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-12 pt-6 sm:gap-x-12 lg:grid-cols-4">
        {placings.map((placing) => (
          <Placing key={placing.event} {...placing} />
        ))}
      </ul>
      <ul className="grid gap-x-12 gap-y-6 border-t border-rule pt-10 md:grid-cols-3">
        {credentials.map(({ name, issuer }) => (
          <li key={name}>
            <h3 className="font-medium">{name}</h3>
            <p className="text-base text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
