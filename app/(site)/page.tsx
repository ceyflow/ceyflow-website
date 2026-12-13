"use client";
import Link from "next/link";
import { usePackages } from "../../lib/publicData";
import { COMPANY, WHATSAPP_URL } from "../../lib/company";
import { Reveal } from "../../components/Reveal";
import { DashboardMockup } from "../../components/DashboardMockup";
import { BeforeAfter } from "../../components/BeforeAfter";
import { Solutions } from "../../components/Solutions";
import { ScreensCarousel } from "../../components/ScreensCarousel";
import { Spotlight } from "../../components/Spotlight";
import { Icon } from "../../components/Icon";
import { RotatingWords } from "../../components/RotatingWords";
import { Reviews } from "../../components/Reviews";
import { REVIEWS } from "../../lib/reviews";

const businesses = ["Hotel bookings", "Spas and salons", "Hotel supplies companies", "Online sellers", "Shops and wholesalers", "Makers and small factories", "Cosmetics and personal care", "Food and bakery", "Clothing and fashion", "Herbal products"];
const rotating = ["hotel bookings", "spas", "hotel supplies companies", "online sellers", "shops and wholesalers", "makers and small factories"];

const steps = [
  { t: "Say hello", d: "Message us on WhatsApp or fill in the form. Tell us what you sell and how orders come in." },
  { t: "Free demo on a video call", d: "We show you a real working system on Google Meet or Zoom and answer every question." },
  { t: "We set it up for you", d: "Your products, your order steps, your staff and your logo. No tech skills needed." },
  { t: "Go live with support", d: "We train your team and stay a WhatsApp message away whenever you need help." },
];

function SectionHead({ badge, title, text }: { badge: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="pill"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{badge}</span>
      <h2 className="mt-5 font-brand text-3xl leading-tight font-semibold tracking-[-0.03em] text-navy md:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

export default function Home() {
  const packages = usePackages();
  return (
    <>
      {/* ── Hero ── */}
      <section className="sky relative overflow-hidden pt-16">
        <div className="clouds" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="relative mx-auto max-w-6xl px-5 pt-14 text-center md:pt-20">
          <span className="pill animate-fade-up"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Still no order system for your business?</span>
          <h1 className="animate-fade-up mx-auto mt-6 max-w-4xl font-brand text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] text-navy [animation-delay:80ms] sm:text-6xl lg:text-[4.2rem]">
            Run your whole business from one simple system
          </h1>
          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms]">
            Orders, customers, suppliers, complaints and staff in one place. Made in Sri Lanka for businesses
            that have outgrown notebooks, Excel sheets and WhatsApp groups.
          </p>
          <div className="animate-fade-up mt-9 flex flex-wrap justify-center gap-3 [animation-delay:240ms]">
            <Link href="/contact" className="btn-blue"><Icon name="video" />Book a free demo call</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn-light"><Icon name="whatsapp" className="h-5 w-5 text-[#25d366]" />WhatsApp {COMPANY.phoneDisplay.replace("+94 ", "0")}</a>
          </div>
          <ul className="animate-fade-up mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted [animation-delay:300ms]">
            <li className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-primary" />Made in Sri Lanka</li>
            <li className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-primary" />Free demo on a video call</li>
            <li className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-primary" />Open every day</li>
          </ul>

          <div className="animate-fade-up relative mx-auto mt-14 max-w-5xl text-left [animation-delay:380ms] md:mt-16">
            <DashboardMockup />
          </div>
        </div>
        {/* Soft fade into the page, like clouds under the screen */}
        <div className="pointer-events-none relative -mt-24 h-40 bg-gradient-to-b from-transparent via-white/90 to-white" aria-hidden="true" />

        {/* Business types */}
        <div className="relative bg-white pt-2 pb-6">
          <p className="px-5 text-center font-brand text-xl font-semibold tracking-tight text-navy sm:text-[1.7rem]">Made for Sri Lankan businesses like <RotatingWords words={rotating} /></p>
          <div className="marquee mt-5">
            <div className="marquee-track gap-3 pr-3">
              {[...businesses, ...businesses].map((b, i) => (
                <span key={i} aria-hidden={i >= businesses.length} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-navy shadow-sm">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Solutions by business type ── */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <SectionHead badge="Solutions" title="Made for the way your business works" text="Pick your kind of business to see what Ceyflow fixes for you." />
        <Reveal delay={100} className="mt-10">
          <Solutions />
        </Reveal>
      </section>

      {/* ── Side-scrolling screens ── */}
      <section className="overflow-hidden bg-cloud py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead badge="Inside the system" title="One login. Everything your team needs." text="Scroll sideways to see the main screens. They open on a phone or a computer, with no app to install." />
        </div>
        <Reveal delay={100} className="mt-12">
          <ScreensCarousel />
        </Reveal>
      </section>

      {/* ── Before / after ── */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <SectionHead badge="Before and after" title="Sound familiar?" text="Most growing businesses run on chats, calls and memory. Flip the switch to see the difference." />
        <Reveal delay={100} className="mt-10">
          <BeforeAfter />
        </Reveal>
      </section>

      {/* ── First client ── */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:pb-28">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2f5bea] via-[#3a6cf0] to-[#49a6ef] p-8 text-white md:p-14">
          <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-24 left-10 h-64 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[13px] font-medium">Our first client</span>
              <h2 className="mt-5 font-brand text-3xl font-semibold tracking-[-0.03em] md:text-[2.6rem] md:leading-tight">Audrey Care runs every day on audreyops</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/85">
                We built audreyops for Audrey Care, a Sri Lankan personal care brand. Their team now takes orders,
                looks up customers, handles complaints and works with suppliers from one place, every day.
              </p>
              <Link href="/contact" className="btn-light mt-8 !border-white">See it on a free video call</Link>
            </div>
            <ul className="grid gap-3">
              {["Orders from WhatsApp and Facebook on one board", "Customer history in one click", "Complaints followed up until solved", "A login for every staff member"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3.5 ring-1 ring-white/20 backdrop-blur transition duration-300 hover:translate-x-1 hover:bg-white/20">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-white text-primary"><Icon name="check" className="h-4 w-4" /></span>
                  <span className="text-[15px]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ── Reviews (shown only when real reviews are added in lib/reviews.ts) ── */}
      {REVIEWS.length > 0 && (
        <section className="overflow-hidden pb-24 md:pb-28">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHead badge="Reviews" title="What our clients say" />
          </div>
          <Reveal delay={100} className="mt-8"><Reviews reviews={REVIEWS} /></Reveal>
        </section>
      )}

      {/* ── Systems ── */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:pb-28">
        <SectionHead badge="Systems" title="Start with what you need" text="Take one system or combine them. We add more as you grow." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {packages.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Spotlight as={Link} href={`/systems#${p.slug}`} className="group flex h-full items-start justify-between gap-4 p-6">
                <div>
                  <h3 className="font-brand text-lg font-semibold text-navy">{p.name}</h3>
                  <p className="mt-1.5 text-muted">{p.tagline}</p>
                </div>
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ice text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Spotlight>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <Link href="/pricing" className="btn-light">See packages and pricing</Link>
        </Reveal>
      </section>

      {/* ── How it works ── */}
      <section className="border-y border-line bg-cloud py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead badge="How it works" title="From first message to go-live" text="Simple and friendly, with no tech skills needed. Most businesses are up and running in a few weeks." />
          <Reveal as="ol" className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="draw-line absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-primary to-primary/0 md:hidden" aria-hidden="true" />
            <span className="draw-line-x absolute top-[19px] right-8 left-8 hidden h-px bg-gradient-to-r from-sky to-primary md:block" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.t} className="relative pl-14 md:pl-0">
                <span className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-white font-brand text-sm font-semibold text-primary shadow-sm md:relative">{i + 1}</span>
                <p className="font-brand text-lg font-semibold text-navy md:mt-5">{s.t}</p>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Call to action ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#e3efff] to-[#c9e2ff] py-24 md:py-32">
        <div className="clouds" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
          <span className="pill"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Free, no pressure</span>
          <h2 className="mt-5 font-brand text-4xl font-semibold tracking-[-0.04em] text-navy md:text-6xl">Let&rsquo;s get your orders flowing</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">Book a free demo and we&rsquo;ll show you the system on a video call.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-blue"><Icon name="video" />Book a free demo call</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn-light"><Icon name="whatsapp" className="h-5 w-5 text-[#25d366]" />Chat on WhatsApp</a>
          </div>
          <p className="mt-8 text-sm text-muted">{COMPANY.hours}, {COMPANY.phoneDisplay}, {COMPANY.email}</p>
        </Reveal>
      </section>
    </>
  );
}
