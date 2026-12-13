"use client";
import Link from "next/link";
import { usePackages } from "../../lib/publicData";
import { COMPANY, WHATSAPP_URL } from "../../lib/company";
import { Reveal } from "../../components/Reveal";
import { LiveBoard } from "../../components/LiveBoard";
import { BeforeAfter } from "../../components/BeforeAfter";
import { Spotlight } from "../../components/Spotlight";
import { Icon } from "../../components/Icon";

const parts = [
  { icon: "orders", t: "Orders", d: "Every order from WhatsApp, Facebook or a call goes on one board. Move it from new, to packed, to delivered.", wide: true },
  { icon: "customers", t: "Customers", d: "Names, numbers, addresses and every past order, found in seconds." },
  { icon: "suppliers", t: "Suppliers", d: "Who you buy from, what you bought and what you still owe." },
  { icon: "complaints", t: "Complaints", d: "Log a problem, give it to someone, and see it through to solved." },
  { icon: "staff", t: "Staff", d: "Each person gets their own login and only sees what they need." },
];

const ticker = ["Orders", "Customers", "Suppliers", "Complaints", "Staff logins", "Delivery tracking", "SMS updates", "Invoices", "Reports", "Your own branding"];

const steps = [
  { t: "Say hello", d: "Message us on WhatsApp or fill in the form. Tell us what you sell and how orders come in." },
  { t: "Free demo on a video call", d: "We show you a real working system on Google Meet or Zoom, and answer every question." },
  { t: "We set it up for you", d: "Your products, your order steps, your staff and your logo. You don't need any tech skills." },
  { t: "Go live with support", d: "We train your team and stay a WhatsApp message away whenever you need help." },
];

export default function Home() {
  const packages = usePackages();
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-16">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="grid-fade" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-24 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-32">
          <div>
            <p lang="si" className="font-si animate-fade-up inline-flex items-center gap-2 rounded-2xl border border-teal/30 bg-teal/10 px-4 py-1.5 text-sm font-semibold text-teal sm:rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              ඔයාගේ ව්‍යාපාරයට තවම Order System එකක් නැද්ද?
            </p>
            <h1 className="animate-fade-up mt-6 font-brand text-[2.6rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-white [animation-delay:100ms] sm:text-6xl lg:text-[3.7rem]">
              Your whole business, <span className="text-flow">flowing in one place.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-mist [animation-delay:200ms]">
              Orders, customers, suppliers, complaints and staff in one simple system. Built in Sri Lanka for product
              businesses that have outgrown notebooks, Excel sheets and WhatsApp groups.
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap gap-3 [animation-delay:300ms]">
              <Link href="/contact" className="btn-glow"><Icon name="video" />Book a free demo call</Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn-ghost"><Icon name="whatsapp" className="h-5 w-5 text-[#25d366]" />WhatsApp {COMPANY.phoneDisplay.replace("+94 ", "0")}</a>
            </div>
            <ul className="animate-fade-up mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist [animation-delay:400ms]">
              <li className="flex items-center gap-2"><Icon name="flag" className="h-4 w-4 text-teal" />Made in Sri Lanka</li>
              <li className="flex items-center gap-2"><Icon name="video" className="h-4 w-4 text-teal" />Free demo on a video call</li>
              <li className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-teal" />Open every day</li>
            </ul>
          </div>
          <div className="animate-fade-up [animation-delay:350ms]">
            <LiveBoard />
          </div>
        </div>

        {/* Ticker */}
        <div className="marquee relative border-y border-white/10 bg-white/[0.02] py-4" aria-label="What's included">
          <div className="marquee-track gap-10 pr-10">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-10 text-sm font-semibold whitespace-nowrap text-mist/80" aria-hidden={i >= ticker.length}>
                {t}<Icon name="sparkle" className="h-3.5 w-3.5 text-teal/70" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Before / after ── */}
      <section className="relative mx-auto max-w-6xl px-5 py-24 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-brand text-3xl font-bold tracking-tight text-white md:text-[2.6rem] md:leading-tight">Sound familiar?</h2>
          <p className="mt-4 text-lg text-mist">Most growing businesses run on chats, calls and memory. Flip the switch to see the difference.</p>
        </Reveal>
        <Reveal delay={100} className="mt-10">
          <BeforeAfter />
        </Reveal>
      </section>

      {/* ── Everything in one place ── */}
      <section className="relative overflow-hidden border-t border-white/5 bg-gradient-to-b from-navy to-night py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-2xl">
            <h2 className="font-brand text-3xl font-bold tracking-tight text-white md:text-[2.6rem] md:leading-tight">Five parts of your business. One login.</h2>
            <p className="mt-4 text-lg text-mist">
              Everything your team does in a day, in a system that opens on a phone or a computer. No app to install.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {parts.map((p, i) => (
              <Reveal key={p.t} delay={i * 70} className={p.wide ? "md:col-span-2" : ""}>
                <Spotlight className="h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric/25 to-teal/20 text-teal ring-1 ring-white/10">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-brand text-xl font-bold text-white">{p.t}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-mist">{p.d}</p>
                </Spotlight>
              </Reveal>
            ))}
            <Reveal delay={350} className="md:col-span-3">
              <Link href="/systems" className="group flex h-full flex-col justify-between gap-4 rounded-2xl md:flex-row md:items-center bg-gradient-to-br from-electric to-teal p-7 text-night transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal/20">
                <p className="font-brand text-xl font-bold">Plus delivery tracking, SMS and production, when you need them.</p>
                <span className="inline-flex flex-none items-center gap-2 rounded-full bg-night/10 px-4 py-2 text-sm font-bold">See all systems <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── First client ── */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0f2550] via-[#0b1c40] to-[#0a2a3f] p-8 md:p-14">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="text-sm font-semibold text-teal">Our first client</p>
              <h2 className="mt-3 font-brand text-3xl font-bold tracking-tight text-white md:text-4xl">
                Audrey Care runs every day on <span className="text-teal">audreyops</span>.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist">
                We built audreyops for Audrey Care, a Sri Lankan personal care brand. Their team now takes orders,
                looks up customers, handles complaints and works with suppliers from one place, every day.
              </p>
              <p className="mt-4 text-mist">Your system starts from the same base, shaped around your products and the way you work.</p>
              <Link href="/contact" className="btn-glow mt-8">See it on a free video call</Link>
            </div>
            <ul className="grid gap-3">
              {["Orders from WhatsApp and Facebook on one board", "Customer history in one click", "Complaints followed up until solved", "Staff logins for each person"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white transition duration-300 hover:translate-x-1 hover:border-teal/30">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal/15 text-teal"><Icon name="check" className="h-4 w-4" /></span>
                  <span className="text-[15px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ── Systems from the catalogue ── */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-brand text-3xl font-bold tracking-tight text-white md:text-[2.6rem]">Start with what you need</h2>
            <p className="mt-3 max-w-xl text-lg text-mist">Take one system or combine them. We add more as you grow.</p>
          </div>
          <Link href="/pricing" className="btn-ghost">See packages</Link>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {packages.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Spotlight as={Link} href={`/systems#${p.slug}`} className="group block h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-brand text-lg font-bold text-white">{p.name}</h3>
                  <Icon name="arrow" className="mt-1 h-4 w-4 flex-none text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:text-teal" />
                </div>
                <p className="mt-2 text-mist">{p.tagline}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="border-y border-white/5 bg-navy/60 py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-2xl">
            <h2 className="font-brand text-3xl font-bold tracking-tight text-white md:text-[2.6rem] md:leading-tight">From first message to go-live</h2>
            <p className="mt-4 text-lg text-mist">Simple, friendly and in Sinhala or English. Most businesses are up and running in a few weeks.</p>
          </Reveal>
          <Reveal as="ol" className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="draw-line absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-teal to-electric/0 md:hidden" aria-hidden="true" />
            <span className="draw-line-x absolute top-[19px] right-8 left-8 hidden h-px bg-gradient-to-r from-teal via-sky to-electric md:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.t} className="relative pl-14 md:pl-0">
                <span className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-teal/40 bg-night font-brand text-sm font-bold text-teal md:relative">
                  {i + 1}
                </span>
                <p className="font-brand text-lg font-bold text-white md:mt-5">{s.t}</p>
                <p className="mt-2 leading-relaxed text-mist">{s.d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Call to action ── */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="aurora aurora-both opacity-70" aria-hidden="true"><span /><span /><span /></div>
        <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
          <p lang="si" className="font-si text-lg font-semibold text-teal">ඔයාගේ ව්‍යාපාරයට ගැලපෙන system එක අපි හදලා දෙන්නම්.</p>
          <h2 className="mt-4 font-brand text-4xl font-extrabold tracking-tight text-white md:text-6xl">Let&rsquo;s get your orders flowing.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-mist">
            Book a free demo and we&rsquo;ll show you the system on a video call. No cost, no pressure.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-glow"><Icon name="video" />Book a free demo call</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn-ghost"><Icon name="whatsapp" className="h-5 w-5 text-[#25d366]" />Chat on WhatsApp</a>
          </div>
          <p className="mt-8 text-sm text-mist/80">{COMPANY.hours} · {COMPANY.phoneDisplay} · {COMPANY.email}</p>
        </Reveal>
      </section>
    </>
  );
}
