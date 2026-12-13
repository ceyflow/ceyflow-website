import type { ReactNode } from "react";

// The dark, glowing top band used on the inner pages.
export function PageHero({ title, children, center = false }: { title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <section className="relative overflow-hidden pt-16">
      <div className="aurora opacity-60" aria-hidden="true"><span /><span /><span /></div>
      <div className="grid-fade" aria-hidden="true" />
      <div className={`relative mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20 ${center ? "text-center" : ""}`}>
        <h1 className={`animate-fade-up font-brand text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-6xl ${center ? "mx-auto" : ""} max-w-3xl`}>{title}</h1>
        {children && <div className={`animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-mist [animation-delay:120ms] ${center ? "mx-auto" : ""}`}>{children}</div>}
      </div>
    </section>
  );
}
