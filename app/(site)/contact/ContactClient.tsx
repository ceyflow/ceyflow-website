"use client";
import { useSearchParams } from "next/navigation";
import { useBundles, usePackages } from "../../../lib/publicData";
import { ContactForm } from "./ContactForm";
import { Reveal } from "../../../components/Reveal";
import { Icon } from "../../../components/Icon";
import { COMPANY, WHATSAPP_URL } from "../../../lib/company";

const ways = [
  { icon: "whatsapp", t: "WhatsApp", v: COMPANY.phoneDisplay, href: WHATSAPP_URL, ext: true, tone: "bg-emerald-50 text-emerald-600" },
  { icon: "phone", t: "Call us", v: COMPANY.phoneDisplay, href: `tel:${COMPANY.phoneTel}`, tone: "bg-ice text-primary" },
  { icon: "mail", t: "Email", v: COMPANY.email, href: `mailto:${COMPANY.email}`, tone: "bg-ice text-primary" },
  { icon: "facebook", t: "Facebook", v: "Ceyflow page", href: COMPANY.facebook, ext: true, tone: "bg-ice text-primary" },
];

export function ContactClient() {
  const params = useSearchParams();
  const interest = params.get("interest") || "";
  const message = params.get("message") || "";
  const bundles = useBundles();
  const packages = usePackages();
  const options = [...bundles.map((b) => `${b.name} bundle`), ...packages.map((p) => p.name), "Custom system"];
  if (interest && !options.includes(interest)) options.unshift(interest);

  return (
    <section className="sky relative overflow-hidden pt-16">
      <div className="clouds" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-24 md:pt-24 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <span className="pill animate-fade-up"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Free, no pressure, on a video call</span>
          <h1 className="animate-fade-up mt-5 font-brand text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-navy md:text-6xl">Book your free demo</h1>
          <p className="animate-fade-up mt-5 text-lg leading-relaxed text-muted [animation-delay:100ms]">
            Tell us a little about your business. We&rsquo;ll set up a video call and show you a real working
            system. WhatsApp is the fastest way to reach us.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {ways.map((w, i) => (
              <Reveal as="li" key={w.t} delay={i * 60}>
                <a
                  href={w.href}
                  {...(w.ext ? { target: "_blank", rel: "noopener" } : {})}
                  className="card spotlight group flex h-full items-center gap-3 p-4"
                >
                  <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl ${w.tone}`}><Icon name={w.icon} /></span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-navy">{w.t}</span>
                    <span className="block truncate text-sm text-muted group-hover:text-primary">{w.v}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-primary" />{COMPANY.address}</span>
            <span className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-primary" />{COMPANY.hours}</span>
          </div>
        </div>
        <Reveal delay={120}>
          <ContactForm interest={interest} message={message} options={options} />
        </Reveal>
      </div>
    </section>
  );
}
