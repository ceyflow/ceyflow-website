"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const stages = [
  { name: "New", dot: "bg-sky" },
  { name: "Packing", dot: "bg-amber-300" },
  { name: "With courier", dot: "bg-electric" },
  { name: "Delivered", dot: "bg-teal" },
];

// Cards that stay put, by column, so the board looks like a real working day.
const still: { id: string; who: string; town: string }[][] = [
  [{ id: "#2108", who: "Kasun P.", town: "Kandy" }],
  [{ id: "#2104", who: "Ishara D.", town: "Galle" }, { id: "#2103", who: "Malik R.", town: "Negombo" }],
  [{ id: "#2101", who: "Tharushi W.", town: "Kurunegala" }],
  [{ id: "#2098", who: "Dilan F.", town: "Matara" }, { id: "#2097", who: "Sachini M.", town: "Colombo 06" }],
];

const toasts = [
  { icon: "whatsapp", title: "New order from WhatsApp", body: "Nadeesha, Maharagama · 2 items", tone: "text-[#25d366]" },
  { icon: "staff", title: "Packed by Ruwan", body: "Ready for the courier", tone: "text-amber-300" },
  { icon: "delivery", title: "Handed to courier", body: "Customer got a tracking SMS", tone: "text-sky" },
  { icon: "check", title: "Delivered", body: "Payment collected · Rs. 4,850", tone: "text-teal" },
];

export function LiveBoard() {
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const [pos, setPos] = useState<{ x: number; y: number; w: number }[]>([]);

  // Where each column's empty slot sits, so the moving card can glide between them.
  useEffect(() => {
    const measure = () => setPos(slots.current.map((el) => ({ x: el?.offsetLeft ?? 0, y: el?.offsetTop ?? 0, w: el?.offsetWidth ?? 0 })));
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStage(2); return; }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setStage((s) => (s + 1) % 4), 2600);
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, []);

  const t = toasts[stage];

  return (
    <div ref={ref} className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-electric/30 via-teal/10 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1a3a]/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
        {/* Window bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <p className="text-xs font-semibold text-white">Orders board</p>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-2.5 py-1 text-[11px] font-semibold text-teal">
            <span className="relative flex h-1.5 w-1.5"><span className="ping-soft absolute inset-0 rounded-full bg-teal" /><span className="h-1.5 w-1.5 rounded-full bg-teal" /></span>
            Live today
          </span>
        </div>

        {/* Columns */}
        <div className="relative p-3 pb-14 sm:p-4 sm:pb-16">
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {stages.map((s, i) => (
              <div key={s.name} className="min-w-0">
                <div className="mb-2 flex items-center gap-1.5 px-0.5">
                  <span className={`h-1.5 w-1.5 flex-none rounded-full ${s.dot}`} />
                  <p className="truncate text-[10px] font-semibold text-mist sm:text-xs">{s.name}</p>
                  <span className="ml-auto text-[10px] tabular-nums text-mist/70 sm:text-[11px]">{still[i].length + (stage === i ? 1 : 0)}</span>
                </div>
                {/* Slot for the moving order */}
                <div ref={(el) => { slots.current[i] = el; }} className={`h-[58px] rounded-xl border border-dashed transition-colors duration-700 sm:h-[64px] ${stage === i ? "border-transparent" : "border-white/10"}`} />
                <div className="mt-2 space-y-2">
                  {still[i].map((c) => (
                    <div key={c.id} className="rounded-xl border border-white/5 bg-white/[0.04] px-2 py-2 sm:px-3">
                      <p className="truncate text-[10px] font-semibold text-white/80 sm:text-xs">{c.id}</p>
                      <p className="truncate text-[9px] text-mist/70 sm:text-[11px]">{c.who} · {c.town}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* The order that travels across the board */}
          {pos[stage] && (
            <div
              className="board-card pointer-events-none absolute top-0 left-0 h-[58px] rounded-xl border border-teal/40 bg-gradient-to-br from-[#123268] to-[#0e2552] px-2 py-2 shadow-lg shadow-teal/10 sm:h-[64px] sm:px-3"
              style={{ width: pos[stage].w, transform: `translate(${pos[stage].x}px, ${pos[stage].y}px)` }}
            >
              <p className="flex items-center gap-1 truncate text-[10px] font-bold text-white sm:text-xs">#2112 <span className="hidden font-medium text-teal sm:inline">· Nadeesha</span></p>
              <p className="truncate text-[9px] text-mist sm:text-[11px]">Maharagama · 2 items</p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-teal to-sky transition-[width] duration-700" style={{ width: `${(stage + 1) * 25}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* What just happened */}
      <div key={stage} className="toast-in float-slow absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d1f45]/95 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:-left-6" role="status" aria-live="off">
        <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ${t.tone}`}><Icon name={t.icon} className="h-5 w-5" /></span>
        <div>
          <p className="text-sm font-semibold text-white">{t.title}</p>
          <p className="text-xs text-mist">{t.body}</p>
        </div>
      </div>
    </div>
  );
}
