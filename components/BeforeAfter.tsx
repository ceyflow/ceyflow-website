"use client";
import { useState } from "react";
import { Icon } from "./Icon";

const rows = [
  { before: "Orders scattered across WhatsApp, Facebook and phone calls", after: "Every order on one board, from new to delivered" },
  { before: "Customer details in a notebook nobody can find", after: "Each customer's details and past orders in one click" },
  { before: "“Did we pay that supplier?”", after: "Suppliers, purchases and what you owe, in one list" },
  { before: "Complaints get forgotten after the call", after: "Every complaint tracked until it's solved" },
  { before: "No idea who did what in the team", after: "Each staff member has their own login" },
];

// Switch between "the way it is now" and "with Ceyflow". The change answers the click, so it animates.
export function BeforeAfter() {
  const [after, setAfter] = useState(true);
  return (
    <div>
      <div className="mx-auto flex w-fit rounded-full border border-line bg-cloud p-1" role="tablist" aria-label="Compare">
        {([["Without a system", false], ["With Ceyflow", true]] as const).map(([label, v]) => (
          <button
            key={String(v)}
            role="tab"
            aria-selected={after === v}
            onClick={() => setAfter(v)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 sm:px-6 ${after === v ? "bg-white text-primary shadow-md shadow-primary/10" : "text-muted hover:text-navy"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mx-auto mt-8 max-w-3xl space-y-3" role="tabpanel">
        {rows.map((r, i) => (
          <li
            key={i}
            className={`flex items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-500 ${after ? "border-primary/15 bg-ice/60" : "border-line bg-white"}`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span
              className={`flex h-9 w-9 flex-none items-center justify-center rounded-full transition-all duration-500 ${after ? "bg-primary text-white" : "-rotate-90 bg-rose-50 text-rose-500"}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <Icon name={after ? "check" : "x"} className="h-4 w-4" />
            </span>
            <span className="relative grid flex-1 text-[15px] sm:text-base">
              <span className={`col-start-1 row-start-1 text-muted transition-all duration-500 ${after ? "translate-y-2 opacity-0" : ""}`} aria-hidden={after}>{r.before}</span>
              <span className={`col-start-1 row-start-1 font-medium text-navy transition-all duration-500 ${after ? "" : "-translate-y-2 opacity-0"}`} aria-hidden={!after}>{r.after}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
