"use client";
import { useEffect, useState } from "react";

// Cycles through words with a gentle slide. Screen readers get the full list once.
export function RotatingWords({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="relative grid justify-items-center overflow-hidden">
        {words.map((w, n) => (
          <span
            key={w}
            className={`col-start-1 row-start-1 whitespace-nowrap text-primary transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              n === i ? "translate-y-0 opacity-100" : n === (i - 1 + words.length) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
            }`}
          >
            {w}
          </span>
        ))}
      </span>
    </>
  );
}
