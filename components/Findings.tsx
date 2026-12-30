import { FindingsExplorer } from "@/components/FindingsExplorer";
import { Section } from "@/components/Section";

export function Findings() {
  return (
    <Section
      id="findings"
      title="What I’ve found"
      intro="Six from more than 380 reported in client work."
    >
      <FindingsExplorer />
    </Section>
  );
}
