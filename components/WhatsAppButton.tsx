import { WHATSAPP_URL } from "../lib/company";
import { Icon } from "./Icon";

// Floating "chat on WhatsApp" button, bottom-right on every public page.
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25d366] py-3 pr-3 pl-3 text-[#06301a] shadow-xl shadow-[#25d366]/30 transition-all duration-300 hover:pr-5 md:right-6 md:bottom-6"
      aria-label="Chat with Ceyflow on WhatsApp"
    >
      <span className="ping-soft absolute inset-0 -z-10 rounded-full bg-[#25d366]/50" />
      <Icon name="whatsapp" className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-focus-visible:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
