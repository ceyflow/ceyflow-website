"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./Icon";

const types = [
  {
    key: "online", tab: "Online sellers", icon: "sms",
    title: "Selling on Facebook, Instagram and WhatsApp",
    text: "Orders arrive in chats all day and customers keep calling to ask where their parcel is.",
    points: ["Every chat order on one board", "Cash on delivery totals worked out for you", "Tracking SMS so customers stop calling"],
    interest: "Order Management",
  },
  {
    key: "shops", tab: "Shops and wholesalers", icon: "customers",
    title: "Running a shop or a wholesale business",
    text: "Regular customers, credit, suppliers and staff, all kept in notebooks and memory.",
    points: ["Customer history and what they usually buy", "Suppliers and what you still owe", "A login for each staff member"],
    interest: "Growth bundle",
  },
  {
    key: "makers", tab: "Makers and small factories", icon: "production",
    title: "Making cosmetics, food or herbal products",
    text: "Recipes, raw materials and batches tracked on paper, with quality checks easy to miss.",
    points: ["Recipes and batch sheets in one place", "Raw material suppliers and purchases", "Quality checks signed off by staff"],
    interest: "Inventory and Production",
  },
];

// Pick your kind of business to see what Ceyflow solves for it.
export function Solutions() {
  const [active, setActive] = useState("online");
  return (
    <div>
      <div className="hscroll mx-auto flex w-full max-w-fit gap-1 overflow-x-auto rounded-full border border-line bg-cloud p-1" role="tablist" aria-label="Type of business">
        {types.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={active === t.key}
            aria-controls={`panel-${t.key}`}
            onClick={() => setActive(t.key)}
            className={`flex flex-none items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${active === t.key ? "bg-white text-primary shadow-md shadow-primary/10" : "text-muted hover:text-navy"}`}
          >
            <Icon name={t.icon} className="h-4 w-4" />{t.tab}
          </button>
        ))}
      </div>

      <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
        {types.map((t) => {
          const on = active === t.key;
          return (
            <div
              key={t.key}
              id={`panel-${t.key}`}
              role="tabpanel"
              aria-labelledby={`tab-${t.key}`}
              onClick={() => setActive(t.key)}
              className={`cursor-pointer flex-col rounded-3xl border p-7 transition-all duration-500 ${
                on
                  ? "flex border-primary bg-primary text-white shadow-[0_30px_60px_-25px_rgb(47_91_234/0.6)] md:-translate-y-2"
                  : "hidden border-line bg-white text-navy hover:-translate-y-1 hover:border-primary/30 md:flex"
              }`}
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-500 ${on ? "bg-white/15 text-white" : "bg-ice text-primary"}`}>
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-brand text-xl font-semibold">{t.title}</h3>
              <p className={`mt-2 leading-relaxed ${on ? "text-white/80" : "text-muted"}`}>{t.text}</p>
              <ul className="mt-5 space-y-2.5">
                {t.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[15px]">
                    <span className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full ${on ? "bg-white text-primary" : "bg-ice text-primary"}`}><Icon name="check" className="h-3 w-3" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?interest=${encodeURIComponent(t.interest)}`}
                onClick={(e) => e.stopPropagation()}
                className={`mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold ${on ? "text-white" : "text-primary"}`}
              >
                Book a free demo call <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
