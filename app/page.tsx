import { Experience } from "@/components/Experience";
import { Findings } from "@/components/Findings";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Projects } from "@/components/Projects";
import { Recognition } from "@/components/Recognition";
import { Research } from "@/components/Research";
import { Skills } from "@/components/Skills";
import { homeGraph } from "@/lib/structuredData";

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph} />
      <Hero />
      <Experience />
      <Findings />
      <Research />
      <Projects />
      <Skills />
      <Recognition />
    </>
  );
}
