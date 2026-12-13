import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { WhatsAppButton } from "../../components/WhatsAppButton";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy focus:shadow-lg">Skip to content</a>
      <SiteHeader />
      <main id="main" className="-mt-16">{children}</main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
