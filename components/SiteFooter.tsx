import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";
import { COMPANY, WHATSAPP_URL } from "../lib/company";

export function SiteFooter() {
  const social = "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary";
  return (
    <footer className="border-t border-line bg-cloud text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {COMPANY.tagline}. Orders, customers, suppliers, complaints and staff, all in one place. Made in Sri Lanka.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="WhatsApp" className={social}><Icon name="whatsapp" /></a>
            <a href={COMPANY.facebook} target="_blank" rel="noopener" aria-label="Facebook" className={social}><Icon name="facebook" /></a>
            <a href={`mailto:${COMPANY.email}`} aria-label="Email" className={social}><Icon name="mail" /></a>
          </div>
        </div>
        <div className="text-sm md:col-span-3">
          <p className="mb-3 font-semibold text-navy">Explore</p>
          <ul className="space-y-2.5">
            {[["/systems", "Systems"], ["/pricing", "Pricing"], ["/about", "About us"], ["/contact", "Contact"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="transition-colors hover:text-primary">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm md:col-span-4">
          <p className="mb-3 font-semibold text-navy">Talk to us</p>
          <ul className="space-y-2.5">
            <li><a href={`tel:${COMPANY.phoneTel}`} className="inline-flex items-center gap-2 transition-colors hover:text-primary"><Icon name="phone" className="h-4 w-4 text-primary" />{COMPANY.phoneDisplay} (call or WhatsApp)</a></li>
            <li><a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-primary"><Icon name="mail" className="h-4 w-4 text-primary" />{COMPANY.email}</a></li>
            <li className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-primary" />{COMPANY.address}</li>
            <li className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4 text-primary" />{COMPANY.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs">© {new Date().getFullYear()} Ceyflow. Made in Sri Lanka.</div>
    </footer>
  );
}
