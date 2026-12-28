import { Section } from "@/components/Section";
import { credentials, placings } from "@/lib/content";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <ul className="grid grid-cols-2 gap-x-7 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {placings.map(({ rank, event }) => (
          <li key={event}>
            <p className="font-serif text-[40px] leading-[1.05] tracking-[-0.025em]">{rank}</p>
            <p className="pt-2 text-base text-muted">{event}</p>
          </li>
        ))}
      </ul>
      <ul className="grid gap-x-12 gap-y-6 md:grid-cols-3">
        {credentials.map(({ name, issuer }) => (
          <li key={name}>
            <p className="font-medium">{name}</p>
            <p className="text-base text-muted">{issuer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
