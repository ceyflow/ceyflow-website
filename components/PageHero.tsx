import type { ReactNode } from "react";

// The soft sky band at the top of the inner pages.
export function PageHero({ badge, title, children }: { badge?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="sky relative overflow-hidden pt-16">
      <div className="clouds" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-20 text-center md:pt-24 md:pb-24">
        {badge && <span className="pill animate-fade-up"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{badge}</span>}
        <h1 className="animate-fade-up mx-auto mt-5 max-w-3xl font-brand text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-navy [animation-delay:80ms] md:text-[3.6rem]">{title}</h1>
        {children && <div className="animate-fade-up mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms]">{children}</div>}
      </div>
    </section>
  );
}
