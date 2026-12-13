"use client";
import Link from "next/link";
import { usePackages } from "../../../lib/publicData";
import { Reveal } from "../../../components/Reveal";
import { PageHero } from "../../../components/PageHero";
import { Icon } from "../../../components/Icon";

const iconFor: Record<string, string> = {
  "order-management": "orders",
  "delivery-tracking": "delivery",
  "sms-automation": "sms",
  "inventory-production": "production",
};

export function SystemsClient() {
  const packages = usePackages();
  return (
    <>
      <PageHero badge="Systems" title="Systems that fit the way you already work">
        <p>
          Each system opens in a web browser on a phone or a computer, with your logo, your own order steps and a
          login for every staff member. Start with one and add more as you grow.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {packages.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary">
              <Icon name={iconFor[p.slug] ?? "sparkle"} className="h-4 w-4 text-primary" />{p.name}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-6 px-5 pt-4 pb-24">
        {packages.map((p, i) => (
          <Reveal key={p.slug} as="section" id={p.slug} className="card scroll-mt-24 overflow-hidden">
            <div className="grid md:grid-cols-5">
              <div className="relative border-b border-line bg-gradient-to-br from-cloud to-white p-7 md:col-span-2 md:border-r md:border-b-0 md:p-10">
                                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ice text-primary">
                      <Icon name={iconFor[p.slug] ?? "sparkle"} className="h-6 w-6" />
                    </span>
                    <span className="font-brand text-sm font-semibold text-muted">System {i + 1} of {packages.length}</span>
                  </div>
                  <h2 className="mt-5 font-brand text-2xl font-semibold tracking-tight text-navy md:text-3xl">{p.name}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div><dt className="font-semibold text-navy">Solves</dt><dd className="text-muted">{p.solves}</dd></div>
                    <div><dt className="font-semibold text-navy">Best for</dt><dd className="text-muted">{p.best_for}</dd></div>
                    <div><dt className="font-semibold text-navy">Time to set up</dt><dd className="text-muted">{p.timeline}</dd></div>
                  </dl>
                </div>
              </div>
              <div className="p-7 md:col-span-3 md:p-10">
                <p className="mb-4 text-sm font-semibold text-primary">What you get</p>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-navy">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ice text-primary"><Icon name="check" className="h-3.5 w-3.5" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                {p.note && <p className="mt-6 rounded-xl border border-line bg-cloud px-4 py-3 text-sm text-muted">{p.note}</p>}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?interest=${encodeURIComponent(p.name)}`} className="btn-blue !py-2.5">Ask about {p.name}</Link>
                  <Link href="/pricing" className="btn-light !py-2.5">See pricing</Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
