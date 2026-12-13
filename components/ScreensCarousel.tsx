"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

function Row({ a, b, c, tone }: { a: string; b: string; c: string; tone?: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-1 py-2.5 text-[13px] last:border-0">
      <span className="min-w-0 flex-1 truncate font-medium text-navy">{a}</span>
      <span className="hidden text-muted sm:inline">{b}</span>
      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${tone ?? "bg-ice text-primary"}`}>{c}</span>
    </div>
  );
}

const screens: { icon: string; title: string; text: string; body: ReactNode }[] = [
  {
    icon: "orders", title: "Orders board", text: "Every order in one place. Move it from new to delivered with one tap.",
    body: (
      <div className="grid grid-cols-3 gap-2">
        {[["New", ["#2112 Nadeesha", "#2111 Kasun"]], ["Packing", ["#2104 Ishara"]], ["Delivered", ["#2098 Dilan", "#2097 Sachini", "#2095 Amal"]]].map(([h, items]) => (
          <div key={h as string} className="rounded-xl bg-cloud p-2">
            <p className="mb-1.5 text-[11px] font-semibold text-navy">{h as string}</p>
            {(items as string[]).map((x) => <p key={x} className="mb-1.5 truncate rounded-lg border border-line bg-white px-2 py-1.5 text-[11px] text-navy">{x}</p>)}
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: "customers", title: "Customer details", text: "Phone, address and every past order, found in seconds.",
    body: (
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ice font-brand font-semibold text-primary">NP</span>
          <div><p className="font-semibold text-navy">Nadeesha Perera</p><p className="text-xs text-muted">077 123 4567 · Maharagama</p></div>
          <span className="ml-auto rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">6 orders</span>
        </div>
        <div className="mt-3">
          <Row a="#2112 · Face cream x2" b="Today" c="New" />
          <Row a="#1987 · Body lotion" b="12 Nov" c="Delivered" tone="bg-emerald-50 text-emerald-600" />
          <Row a="#1840 · Gift pack" b="28 Oct" c="Delivered" tone="bg-emerald-50 text-emerald-600" />
        </div>
      </div>
    ),
  },
  {
    icon: "suppliers", title: "Suppliers", text: "Who you buy from, what you bought and what you still owe.",
    body: (
      <div>
        <Row a="Lanka Packaging" b="Bottles, labels" c="Rs. 42,000 due" tone="bg-amber-50 text-amber-700" />
        <Row a="Green Herbs Ltd" b="Aloe, neem" c="Paid" tone="bg-emerald-50 text-emerald-600" />
        <Row a="City Printers" b="Boxes" c="Rs. 8,500 due" tone="bg-amber-50 text-amber-700" />
        <Row a="Ceylon Oils" b="Coconut oil" c="Paid" tone="bg-emerald-50 text-emerald-600" />
      </div>
    ),
  },
  {
    icon: "complaints", title: "Complaints", text: "Log a problem, give it to someone, and see it through to solved.",
    body: (
      <div>
        <Row a="Wrong item sent · #2090" b="Ruwan" c="Open" tone="bg-rose-50 text-rose-600" />
        <Row a="Late delivery · #2081" b="Ishara" c="Working on it" tone="bg-amber-50 text-amber-700" />
        <Row a="Broken bottle · #2064" b="Ruwan" c="Solved" tone="bg-emerald-50 text-emerald-600" />
        <Row a="Refund request · #2051" b="Owner" c="Solved" tone="bg-emerald-50 text-emerald-600" />
      </div>
    ),
  },
  {
    icon: "staff", title: "Staff logins", text: "Each person has their own login and sees only what they need.",
    body: (
      <div>
        {[["Owner", "Everything", true], ["Ruwan · Packing", "Orders, deliveries", true], ["Ishara · Sales", "Orders, customers", true], ["Amal · Accounts", "Suppliers, reports", false]].map(([n, r, on]) => (
          <div key={n as string} className="flex items-center gap-3 border-b border-line px-1 py-2.5 text-[13px] last:border-0">
            <span className="min-w-0 flex-1"><span className="block truncate font-medium text-navy">{n as string}</span><span className="block truncate text-xs text-muted">{r as string}</span></span>
            <span className={`flex h-5 w-9 items-center rounded-full p-0.5 ${on ? "justify-end bg-primary" : "bg-line"}`}><span className="h-4 w-4 rounded-full bg-white shadow" /></span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: "delivery", title: "Delivery updates", text: "Customers get an SMS with tracking, so they stop calling to ask.",
    body: (
      <div className="flex gap-4">
        <div className="flex-1 space-y-2.5 pt-1">
          {["Order placed", "Packed", "With courier", "Delivered"].map((s, i) => (
            <div key={s} className="flex items-center gap-2 text-[13px]">
              <span className={`h-2.5 w-2.5 rounded-full ${i < 3 ? "bg-primary" : "bg-line"}`} />
              <span className={i < 3 ? "font-medium text-navy" : "text-muted"}>{s}</span>
            </div>
          ))}
        </div>
        <div className="w-40 rounded-2xl bg-cloud p-2.5 text-[11px] leading-snug text-navy">
          <p className="font-semibold text-primary">SMS</p>
          Hi Nadeesha, your order #2112 is on the way. Track it here: track.link/2112
        </div>
      </div>
    ),
  },
];

// A side-scrolling row of system screens, with arrow buttons and a progress bar.
export function ScreensCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft > max - 8);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { el.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  function go(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <div>
      <div
        ref={track}
        className="hscroll hscroll-pad flex gap-5 overflow-x-auto pb-6"
        tabIndex={0}
        aria-label="System screens. Scroll sideways to see more."
      >
        {screens.map((s, i) => (
          <article key={s.title} className="card spotlight w-[84vw] flex-none overflow-hidden sm:w-[420px]" aria-roledescription="slide" aria-label={`${i + 1} of ${screens.length}: ${s.title}`}>
            <div className="border-b border-line bg-gradient-to-b from-cloud to-white p-4">
              <div className="flex items-center gap-1.5 pb-3">
                <span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" />
              </div>
              <div className="min-h-[190px] rounded-2xl border border-line bg-white p-3.5">{s.body}</div>
            </div>
            <div className="flex gap-3 p-5">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-ice text-primary"><Icon name={s.icon} /></span>
              <div>
                <h3 className="font-brand text-lg font-semibold text-navy">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-2 flex max-w-6xl items-center gap-4 px-5">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${Math.max(12, progress * 100)}%` }} />
        </div>
        <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="Previous screen" className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy shadow-sm transition hover:border-primary/40 hover:text-primary disabled:opacity-40">
          <Icon name="arrow" className="h-4 w-4 rotate-180" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="Next screen" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/30 transition hover:bg-primary-dark disabled:opacity-40">
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
