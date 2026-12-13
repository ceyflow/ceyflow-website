"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { BrandMark } from "./BrandLogo";

const stages = [
  { name: "New", dot: "bg-sky" },
  { name: "Packing", dot: "bg-amber-400" },
  { name: "With courier", dot: "bg-primary" },
  { name: "Delivered", dot: "bg-emerald-500" },
];

// Cards that stay put, by column, so the board looks like a real working day.
const still: { id: string; who: string; town: string }[][] = [
  [{ id: "#2108", who: "Kasun P.", town: "Kandy" }],
  [{ id: "#2104", who: "Ishara D.", town: "Galle" }, { id: "#2103", who: "Malik R.", town: "Negombo" }],
  [{ id: "#2101", who: "Tharushi W.", town: "Kurunegala" }],
  [{ id: "#2098", who: "Dilan F.", town: "Matara" }, { id: "#2097", who: "Sachini M.", town: "Colombo 06" }],
];

const toasts = [
  { icon: "whatsapp", title: "New order from WhatsApp", body: "Nadeesha, Maharagama · 2 items", tone: "bg-emerald-50 text-emerald-600" },
  { icon: "staff", title: "Packed by Ruwan", body: "Ready for the courier", tone: "bg-amber-50 text-amber-600" },
  { icon: "delivery", title: "Handed to courier", body: "Customer got a tracking SMS", tone: "bg-ice text-primary" },
  { icon: "check", title: "Delivered", body: "Payment collected · Rs. 4,850", tone: "bg-emerald-50 text-emerald-600" },
];

const nav = [
  ["orders", "Orders"], ["customers", "Customers"], ["suppliers", "Suppliers"], ["complaints", "Complaints"], ["staff", "Staff"], ["delivery", "Deliveries"],
];

// A calm, light picture of a Ceyflow system: sidebar, today's numbers and an order that moves across the board.
export function DashboardMockup() {
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const [pos, setPos] = useState<{ x: number; y: number; w: number }[]>([]);

  useEffect(() => {
    const measure = () => setPos(slots.current.map((el) => ({ x: el?.offsetLeft ?? 0, y: el?.offsetTop ?? 0, w: el?.offsetWidth ?? 0 })));
    measure();
    const ro = new ResizeObserver(measure);
    if (boardRef.current) ro.observe(boardRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStage(2); return; }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setStage((s) => (s + 1) % 4), 2800);
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);

  const t = toasts[stage];
  const delivered = 18 + (stage === 3 ? 1 : 0);

  return (
    <div ref={ref} className="relative">
      <div className="overflow-hidden rounded-[22px] border border-white/80 bg-white/70 p-1.5 shadow-[0_40px_100px_-40px_rgb(31_67_194/0.45)] ring-1 ring-line backdrop-blur-xl">
        <div className="overflow-hidden rounded-[18px] border border-line bg-white">
          {/* Top bar */}
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <BrandMark className="h-5 w-6" />
            <p className="text-sm font-semibold text-navy">Your business</p>
            <div className="ml-4 hidden flex-1 items-center gap-2 rounded-lg border border-line bg-cloud px-3 py-1.5 text-xs text-muted/70 sm:flex md:max-w-xs">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4-4" /></svg>
              Search orders or customers
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
              <span className="relative flex h-1.5 w-1.5"><span className="ping-soft absolute inset-0 rounded-full bg-emerald-500" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /></span>
              Live
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ice text-[11px] font-bold text-primary">RS</span>
          </div>

          <div className="flex">
            {/* Sidebar */}
            <aside className="hidden w-44 flex-none border-r border-line p-3 md:block">
              <p className="px-2 pb-2 text-[10px] font-semibold text-muted/70">Menu</p>
              {nav.map(([icon, label], i) => (
                <div key={label} className={`mb-0.5 flex items-center gap-2 rounded-lg px-2 py-2 text-[13px] ${i === 0 ? "bg-ice font-semibold text-primary" : "text-muted"}`}>
                  <Icon name={icon} className="h-4 w-4" />{label}
                </div>
              ))}
            </aside>

            {/* Main */}
            <div className="min-w-0 flex-1 bg-cloud/50 p-3 sm:p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-brand text-base font-semibold text-navy sm:text-lg">Orders</p>
                  <p className="text-[11px] text-muted sm:text-xs">Everything that came in today</p>
                </div>
                <span className="rounded-lg bg-primary px-3 py-1.5 text-[11px] font-semibold text-white sm:text-xs">+ New order</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
                {[["New today", String(24 + (stage === 0 ? 1 : 0))], ["Delivered", String(delivered)], ["Open complaints", "2"]].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-line bg-white px-3 py-2.5">
                    <p className="truncate text-[10px] text-muted sm:text-[11px]">{k}</p>
                    <p className="font-brand text-lg font-semibold text-navy tabular-nums sm:text-xl">{v}</p>
                  </div>
                ))}
              </div>

              <div ref={boardRef} className="relative mt-3 sm:mt-4">
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {stages.map((s, i) => (
                    <div key={s.name} className="min-w-0 rounded-xl bg-white/60 p-1.5 ring-1 ring-line sm:p-2">
                      <div className="mb-1.5 flex items-center gap-1.5 px-0.5">
                        <span className={`h-1.5 w-1.5 flex-none rounded-full ${s.dot}`} />
                        <p className="truncate text-[10px] font-semibold text-navy sm:text-[11px]">{s.name}</p>
                        <span className="ml-auto text-[10px] text-muted tabular-nums">{still[i].length + (stage === i ? 1 : 0)}</span>
                      </div>
                      <div ref={(el) => { slots.current[i] = el; }} className={`h-[52px] rounded-lg border border-dashed transition-colors duration-700 sm:h-[58px] ${stage === i ? "border-transparent" : "border-line"}`} />
                      <div className="mt-1.5 space-y-1.5">
                        {still[i].map((c) => (
                          <div key={c.id} className="rounded-lg border border-line bg-white px-2 py-1.5">
                            <p className="truncate text-[10px] font-semibold text-navy sm:text-[11px]">{c.id}</p>
                            <p className="truncate text-[9px] text-muted sm:text-[10px]">{c.who} · {c.town}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {pos[stage] && (
                  <div
                    className="board-card pointer-events-none absolute top-0 left-0 h-[52px] rounded-lg border border-primary/30 bg-white px-2 py-1.5 shadow-lg shadow-primary/15 sm:h-[58px]"
                    style={{ width: pos[stage].w, transform: `translate(${pos[stage].x}px, ${pos[stage].y}px)` }}
                  >
                    <p className="truncate text-[10px] font-bold text-primary sm:text-[11px]">#2112 <span className="hidden font-medium text-navy sm:inline">Nadeesha</span></p>
                    <p className="truncate text-[9px] text-muted sm:text-[10px]">Maharagama · 2 items</p>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-ice">
                      <div className="h-full rounded-full bg-gradient-to-r from-sky to-primary transition-[width] duration-700" style={{ width: `${(stage + 1) * 25}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What just happened */}
      <div key={stage} className="toast-in absolute -top-7 -right-2 hidden z-10 items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl shadow-primary/10 backdrop-blur sm:flex md:-right-8" aria-hidden="true">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full ${t.tone}`}><Icon name={t.icon} className="h-5 w-5" /></span>
        <div>
          <p className="text-sm font-semibold text-navy">{t.title}</p>
          <p className="text-xs text-muted">{t.body}</p>
        </div>
      </div>
    </div>
  );
}
