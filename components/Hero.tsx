import { HeroStage } from "@/components/HeroStage";
import { Portrait } from "@/components/Portrait";

export function Hero() {
  return (
    <section aria-label="Introduction">
      <HeroStage>
        <div className="flex max-w-175 flex-1 basis-130 flex-col gap-5">
          <h1 className="display text-balance">I test software and networks for security flaws.</h1>
          <div className="flex gap-x-5.5 gap-y-4 max-sm:flex-col sm:items-center">
            <Portrait />
            <p className="max-w-[50ch] text-lg/[1.55] text-soft">
              I’m Adarsh SR, a security consultant and penetration tester based in Bangalore. I assess web applications,
              APIs, mobile apps, Windows thick clients and internal networks, and lead the CTF team TRIADA.
            </p>
          </div>
        </div>
      </HeroStage>
    </section>
  );
}
