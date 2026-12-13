import Link from "next/link";
import { Reveal } from "../../../components/Reveal";
import { PageHero } from "../../../components/PageHero";
import { Icon } from "../../../components/Icon";
import { COMPANY, WHATSAPP_URL } from "../../../lib/company";

export const metadata = { title: "About us" };

const values = [
  { icon: "sparkle", t: "Simple first", d: "If your team can use WhatsApp, they can use Ceyflow. Clear screens, plain words, nothing extra." },
  { icon: "orders", t: "Your way of working", d: "Your products, your order steps, your staff and your logo. The system fits you, not the other way round." },
  { icon: "flag", t: "Made in Sri Lanka", d: "We know COD, local couriers and how Sri Lankan businesses sell. We are local and easy to talk to." },
  { icon: "whatsapp", t: "Easy to reach", d: "We're open every day. A WhatsApp message or a call is all it takes to get help." },
];

export default function About() {
  return (
    <>
      <PageHero badge="About us" title="We build the systems Sri Lankan businesses run on">
        <p>
          Ceyflow is a small software company in {COMPANY.address.replace(", Sri Lanka", "")}. We make simple operations
          systems for product businesses: one place for orders, customers, suppliers, complaints and staff.
        </p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pt-4 pb-24">
        <Reveal className="card grid gap-10 !rounded-[2rem] bg-gradient-to-br from-white to-cloud p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="font-brand text-2xl font-semibold tracking-tight text-navy md:text-3xl">How we started</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Our first system was audreyops, made for Audrey Care, a Sri Lankan personal care brand. Their orders,
              customers, suppliers and complaints were spread across chats and notebooks. Now the whole team works from
              one place, every day.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We now bring that same system to other businesses that have outgrown notebooks, Excel sheets and
              WhatsApp groups, and shape it around how each one works.
            </p>
          </div>
          <div className="grid content-center gap-3">
            {[["audreyops", "Our first client system, for Audrey Care"], ["Every day", "Used daily by a real team"], ["Open every day", "Help is a WhatsApp message away"]].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line bg-white px-5 py-4 shadow-sm">
                <p className="font-brand text-xl font-semibold text-primary">{k}</p>
                <p className="text-sm text-muted">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 70}>
              <div className="card spotlight h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ice text-primary"><Icon name={v.icon} /></span>
                <p className="mt-4 font-brand text-lg font-semibold text-navy">{v.t}</p>
                <p className="mt-2 leading-relaxed text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-br from-[#2f5bea] to-[#49a6ef] p-8 text-white md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-brand text-2xl font-semibold">Want to see it working?</p>
            <p className="mt-1 text-white/85">We&rsquo;ll walk you through a real system on a free video call.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light !border-white">Book a free demo call</Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10">WhatsApp us</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
