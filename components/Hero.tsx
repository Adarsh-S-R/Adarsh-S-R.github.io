import { HeroStage } from "@/components/HeroStage";
import { Portrait } from "@/components/Portrait";

export function Hero() {
  return (
    <section aria-label="Introduction">
      <HeroStage>
        <div className="flex max-w-175 flex-1 basis-130 flex-col gap-5">
          <h1 className="display text-balance">I look for the access checks that software forgets to make.</h1>
          <div className="flex items-center gap-5.5">
            <Portrait />
            <p className="max-w-[50ch] text-lg/[1.55] text-soft">
              I’m Adarsh SR, a security consultant in Bangalore. I test web apps, APIs, mobile apps, Windows thick
              clients and internal networks. I also founded the CTF team TRIADA.
            </p>
          </div>
        </div>
      </HeroStage>
    </section>
  );
}
