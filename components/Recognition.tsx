import { Section } from "@/components/Section";
import { credentials, placings } from "@/lib/content";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <p className="max-w-[32em] font-serif text-[clamp(26px,3vw,36px)] leading-[1.28] tracking-[-0.018em] text-balance">
        <strong className="font-medium text-accent">Top 1%</strong> on TryHackMe, and on CTFtime in India with team
        TRIADA.
      </p>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">
        {placings.map(({ rank, event, place }) => (
          <li key={event}>
            <p className="title text-[34px]">{rank}</p>
            <p className="pt-2 leading-snug font-medium">{event}</p>
            {place && <p className="text-base text-muted">{place}</p>}
          </li>
        ))}
      </ul>
      <ul className="grid gap-x-6 gap-y-6 border-t border-rule pt-9 md:grid-cols-3 lg:grid-cols-4">
        {credentials.map(({ name, issuer }) => (
          <li key={name} className="lg:last:col-span-2">
            <h3 className="leading-snug font-medium">{name}</h3>
            <p className="text-base text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
