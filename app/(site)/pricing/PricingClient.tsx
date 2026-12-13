"use client";
import Link from "next/link";
import { usePackages, useBundles, useSettings } from "../../../lib/publicData";
import { shortMoney } from "../../../lib/format";
import { Reveal } from "../../../components/Reveal";
import { PageHero } from "../../../components/PageHero";
import { Icon } from "../../../components/Icon";
import { BUNDLE_DETAILS } from "../../../lib/bundleDetails";

function quoteHref(interest: string) {
  return `/contact?interest=${encodeURIComponent(interest)}`;
}

function BundlePrice({ setup, monthly, cur, interest }: { setup: number | null; monthly: number | null; cur: string; interest: string }) {
  if (setup === null || monthly === null) {
    return (
      <div className="mt-6">
        <Link href={quoteHref(interest)} className="group inline-flex items-center gap-2 font-brand text-2xl font-semibold text-primary transition-colors hover:text-primary-dark">Get a quotation <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" /></Link>
        <p className="mt-1 text-sm text-muted">Setup + monthly fee, tailored to your business</p>
      </div>
    );
  }
  return (
    <div className="mt-6 space-y-1">
      <p className="font-brand text-3xl font-semibold tracking-tight text-navy">
        {shortMoney(monthly, cur)}<span className="text-base font-medium text-muted"> / month</span>
      </p>
      <p className="text-sm text-muted">Setup: {shortMoney(setup, cur)}</p>
    </div>
  );
}

function TablePrice({ setup, monthly, cur, interest }: { setup: number | null; monthly: number | null; cur: string; interest: string }) {
  if (setup === null || monthly === null) {
    return <Link href={quoteHref(interest)} className="font-medium text-primary hover:underline">Get a quotation</Link>;
  }
  return <span>{shortMoney(setup, cur)} setup · {shortMoney(monthly, cur)}/mo</span>;
}

export function PricingClient() {
  const s = useSettings();
  const cur = s.currency || "LKR";
  const packages = usePackages();
  const bundles = useBundles();
  return (
    <>
      <PageHero badge="Pricing" title="Simple packages, one monthly fee">
        <p>
          A one-time setup fee, then a monthly fee that covers hosting, support and small changes. No surprise bills.
          Every price is confirmed after your free demo call.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pt-4">
        <div className="grid gap-5 md:grid-cols-3">
          {bundles.map((b, i) => (
            <Reveal key={b.id} delay={i * 90}>
              <div className={`card spotlight relative flex h-full flex-col p-7 ${b.highlight ? "!border-primary/40 bg-gradient-to-b from-ice to-white shadow-[0_30px_60px_-30px_rgb(47_91_234/0.5)]" : ""}`}>
                {b.highlight ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">Most popular</span>
                ) : null}
                <h2 className="font-brand text-2xl font-semibold text-navy">{b.name}</h2>
                <p className="mt-3 text-muted">{BUNDLE_DETAILS[b.name]?.description ?? b.description}</p>
                <p className="mt-5 text-sm font-semibold text-primary">{BUNDLE_DETAILS[b.name]?.includes ?? b.includes}</p>
                {BUNDLE_DETAILS[b.name] && (
                  <ul className="mt-3 space-y-2.5">
                    {BUNDLE_DETAILS[b.name].features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[15px] text-navy">
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ice text-primary"><Icon name="check" className="h-3 w-3" /></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <BundlePrice setup={b.setup_fee} monthly={b.monthly_fee} cur={cur} interest={`${b.name} bundle`} />
                <div className="mt-auto pt-7">
                  <Link href={quoteHref(`${b.name} bundle`)} className={`${b.highlight ? "btn-blue" : "btn-light"} w-full`}>
                    Choose {b.name}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-brand text-2xl font-semibold tracking-tight text-navy md:text-3xl">Or pick single systems</h2>
        <p className="mt-2 text-muted">Need just one part? Each system can also be set up on its own or added later.</p>
        <div className="mt-6 space-y-3">
          {packages.map((p) => (
            <div key={p.id} className="card spotlight flex flex-col gap-3 p-5 md:flex-row md:items-center md:gap-6">
              <Link href={`/systems#${p.slug}`} className="font-brand text-lg font-semibold text-navy transition-colors hover:text-primary md:w-56">{p.name}</Link>
              <p className="flex-1 text-muted">{p.best_for}</p>
              <p className="whitespace-nowrap text-sm text-navy"><TablePrice setup={p.setup_fee} monthly={p.monthly_fee} cur={cur} interest={p.name} /></p>
              <Link href={quoteHref(p.name)} className="btn-light !px-4 !py-2 !text-sm">Select</Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          SMS credits are paid directly to your SMS provider. Extra custom work is quoted separately.
        </p>
      </Reveal>
    </>
  );
}
