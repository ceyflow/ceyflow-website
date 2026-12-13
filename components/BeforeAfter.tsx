"use client";
import { useState } from "react";
import { Icon } from "./Icon";

const rows = [
  { before: "Orders scattered across WhatsApp, Facebook and phone calls", after: "Every order on one board, from new to delivered" },
  { before: "Customer details in a notebook nobody can find", after: "Each customer's details and past orders in one click" },
  { before: "“Did we pay that supplier?”", after: "Suppliers, purchases and what you owe, in one list" },
  { before: "Complaints get forgotten after the call", after: "Every complaint tracked until it's solved" },
  { before: "No idea who did what in the team", after: "Each staff member has their own login and tasks" },
];

// Switch between "the way it is now" and "with Ceyflow". The change answers the click, so it animates.
export function BeforeAfter() {
  const [after, setAfter] = useState(true);
  return (
    <div>
      <div className="mx-auto flex w-fit rounded-full border border-white/10 bg-white/5 p-1" role="tablist" aria-label="Compare">
        {[["Today, without a system", false], ["With Ceyflow", true]].map(([label, v]) => (
          <button
            key={String(v)}
            role="tab"
            aria-selected={after === v}
            onClick={() => setAfter(v as boolean)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 sm:px-5 ${after === v ? "text-night" : "text-mist hover:text-white"}`}
          >
            {after === v && <span className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-teal to-sky" />}
            <span className="relative">{label as string}</span>
          </button>
        ))}
      </div>

      <ul className="mx-auto mt-8 max-w-3xl space-y-3" role="tabpanel">
        {rows.map((r, i) => (
          <li
            key={i}
            className={`flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-500 ${
              after ? "border-teal/25 bg-teal/[0.06]" : "border-white/10 bg-white/[0.03]"
            }`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span
              className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-all duration-500 ${
                after ? "rotate-0 bg-teal text-night" : "-rotate-90 bg-rose-400/15 text-rose-300"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <Icon name={after ? "check" : "x"} className="h-4 w-4" />
            </span>
            <span className="relative grid flex-1 text-[15px] sm:text-base">
              <span className={`col-start-1 row-start-1 transition-all duration-500 ${after ? "translate-y-2 opacity-0" : "text-mist"}`} aria-hidden={after}>{r.before}</span>
              <span className={`col-start-1 row-start-1 font-medium text-white transition-all duration-500 ${after ? "" : "-translate-y-2 opacity-0"}`} aria-hidden={!after}>{r.after}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
