import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";
import { COMPANY, WHATSAPP_URL } from "../lib/company";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-[#040b1d] text-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist/80">
            {COMPANY.tagline}. Orders, customers, suppliers, complaints and staff, all in one place. Made in Sri Lanka.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:-translate-y-0.5 hover:border-teal/50 hover:text-white"><Icon name="whatsapp" /></a>
            <a href={COMPANY.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:-translate-y-0.5 hover:border-teal/50 hover:text-white"><Icon name="facebook" /></a>
            <a href={`mailto:${COMPANY.email}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:-translate-y-0.5 hover:border-teal/50 hover:text-white"><Icon name="mail" /></a>
          </div>
        </div>
        <div className="text-sm md:col-span-3">
          <p className="mb-3 font-semibold text-white">Explore</p>
          <ul className="space-y-2.5">
            {[["/systems", "Systems"], ["/pricing", "Pricing"], ["/about", "About us"], ["/contact", "Contact"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="transition-colors hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm md:col-span-4">
          <p className="mb-3 font-semibold text-white">Talk to us</p>
          <ul className="space-y-2.5">
            <li><a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 transition-colors hover:text-white"><Icon name="phone" className="h-4 w-4" />{COMPANY.phoneDisplay} (call or WhatsApp)</a></li>
            <li><a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white"><Icon name="mail" className="h-4 w-4" />{COMPANY.email}</a></li>
            <li className="inline-flex items-center gap-2"><Icon name="pin" className="h-4 w-4" />{COMPANY.address}</li>
            <li className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />{COMPANY.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-mist/60">
        © {new Date().getFullYear()} Ceyflow. Made in Sri Lanka.
      </div>
    </footer>
  );
}
