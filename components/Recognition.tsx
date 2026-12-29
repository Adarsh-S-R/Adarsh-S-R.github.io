import { OneInHundred } from "@/components/OneInHundred";
import { Section } from "@/components/Section";
import { credentials, placings, topOnePercent } from "@/lib/content";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <div className="grid items-center gap-x-20 gap-y-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-11">
          <div className="w-56 flex-none sm:w-68">
            <OneInHundred />
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-[64px] leading-none tracking-[-0.035em] whitespace-nowrap">Top 1%</h3>
            <ul className="flex flex-col gap-1 text-soft">
              {topOnePercent.map((where) => (
                <li key={where}>{where}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-11">
          {placings.map(({ rank, event, place }) => (
            <li key={event}>
              <p className="font-serif text-[44px] leading-none tracking-[-0.025em]">{rank}</p>
              <p className="pt-3 font-medium">{event}</p>
              {place && <p className="text-base text-muted">{place}</p>}
            </li>
          ))}
        </ul>
      </div>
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
