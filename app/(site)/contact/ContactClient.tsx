"use client";
import { useSearchParams } from "next/navigation";
import { useBundles, usePackages } from "../../../lib/publicData";
import { ContactForm } from "./ContactForm";
import { Reveal } from "../../../components/Reveal";
import { Icon } from "../../../components/Icon";
import { COMPANY, WHATSAPP_URL } from "../../../lib/company";

const ways = [
  { icon: "whatsapp", t: "WhatsApp", v: COMPANY.phoneDisplay, href: WHATSAPP_URL, ext: true, tone: "text-[#25d366]" },
  { icon: "phone", t: "Call us", v: COMPANY.phoneDisplay, href: `tel:${COMPANY.phoneTel}`, tone: "text-sky" },
  { icon: "mail", t: "Email", v: COMPANY.email, href: `mailto:${COMPANY.email}`, tone: "text-sky" },
  { icon: "facebook", t: "Facebook", v: "Ceyflow page", href: COMPANY.facebook, ext: true, tone: "text-[#6d9bff]" },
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
    <section className="relative overflow-hidden pt-16">
      <div className="aurora opacity-50" aria-hidden="true"><span /><span /><span /></div>
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-24 md:pt-24 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p lang="si" className="font-si animate-fade-up text-teal">නොමිලේ demo එකක් බලන්න කතා කරන්න.</p>
          <h1 className="animate-fade-up mt-3 font-brand text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-6xl">Book your free demo</h1>
          <p className="animate-fade-up mt-5 text-lg leading-relaxed text-mist [animation-delay:100ms]">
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
                  <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/5 ${w.tone}`}><Icon name={w.icon} /></span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{w.t}</span>
                    <span className="block truncate text-sm text-mist group-hover:text-white">{w.v}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-teal" />{COMPANY.address}</span>
            <span className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-teal" />{COMPANY.hours}</span>
          </div>
        </div>
        <Reveal delay={120}>
          <ContactForm interest={interest} message={message} options={options} />
        </Reveal>
      </div>
    </section>
  );
}
