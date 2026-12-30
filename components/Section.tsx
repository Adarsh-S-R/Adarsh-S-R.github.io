import type { ReactNode } from "react";

type Props = { id: string; title: string; /** One line under the title. */ intro?: string; children: ReactNode };

export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-12 pt-28 sm:pt-34">
      <div className="flex flex-col gap-3">
        <h2 id={`${id}-title`} className="heading">
          {title}
        </h2>
        {intro && <p className="max-w-[58ch] text-soft lg:max-w-none">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
