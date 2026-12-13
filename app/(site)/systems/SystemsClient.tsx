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
      <PageHero title="Systems that fit the way you already work">
        <p>
          Each system opens in a web browser on a phone or a computer, with your logo, your own order steps and a
          login for every staff member. Start with one and add more as you grow.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          {packages.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:border-teal/50">
              <Icon name={iconFor[p.slug] ?? "sparkle"} className="h-4 w-4 text-teal" />{p.name}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-6 px-5 pb-24">
        {packages.map((p, i) => (
          <Reveal key={p.slug} as="section" id={p.slug} className="card scroll-mt-24 overflow-hidden">
            <div className="grid md:grid-cols-5">
              <div className="relative border-b border-white/10 p-7 md:col-span-2 md:border-r md:border-b-0 md:p-10">
                <div className="absolute -top-20 -left-20 h-56 w-56 rounded-full bg-electric/15 blur-3xl" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric/25 to-teal/20 text-teal ring-1 ring-white/10">
                      <Icon name={iconFor[p.slug] ?? "sparkle"} className="h-6 w-6" />
                    </span>
                    <span className="font-brand text-sm font-semibold text-mist/70">System {i + 1} of {packages.length}</span>
                  </div>
                  <h2 className="mt-5 font-brand text-2xl font-bold text-white md:text-3xl">{p.name}</h2>
                  <p className="mt-3 leading-relaxed text-mist">{p.description}</p>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div><dt className="font-semibold text-white">Solves</dt><dd className="text-mist">{p.solves}</dd></div>
                    <div><dt className="font-semibold text-white">Best for</dt><dd className="text-mist">{p.best_for}</dd></div>
                    <div><dt className="font-semibold text-white">Time to set up</dt><dd className="text-mist">{p.timeline}</dd></div>
                  </dl>
                </div>
              </div>
              <div className="p-7 md:col-span-3 md:p-10">
                <p className="mb-4 text-sm font-semibold text-teal">What you get</p>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-white/90">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-teal/15 text-teal"><Icon name="check" className="h-3.5 w-3.5" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                {p.note && <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-mist">{p.note}</p>}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?interest=${encodeURIComponent(p.name)}`} className="btn-glow !py-2.5">Ask about {p.name}</Link>
                  <Link href="/pricing" className="btn-ghost !py-2.5">See pricing</Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
