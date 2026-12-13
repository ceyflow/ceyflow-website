"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";

const links = [
  { href: "/systems", label: "Systems" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + "/");

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-line bg-white/80 shadow-[0_8px_30px_-20px_rgb(15_29_61/0.25)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div ref={bar} className="scroll-bar absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-sky to-primary" style={{ transform: "scaleX(0)" }} />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="rounded-lg transition-opacity hover:opacity-90"><BrandLogo /></Link>

        <nav className="hidden items-center gap-1 text-sm font-medium md:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 transition-colors duration-300 ${
                isActive(l.href) ? "bg-white text-primary shadow-sm" : "text-navy/75 hover:bg-white/70 hover:text-navy"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/admin" className="hidden rounded-full px-3 py-2 text-sm font-medium text-navy/70 transition-colors hover:text-navy sm:inline-flex">
            Staff login
          </Link>
          <Link href="/contact" className="btn-blue !px-5 !py-2.5 !text-sm">Free demo</Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy md:hidden"
          >
            <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute h-0.5 w-4 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-out md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <nav className="min-h-0" aria-label="Mobile">
          <div className="space-y-1 px-5 pt-2 pb-6">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold transition-all duration-500 ${
                  isActive(l.href) ? "bg-ice text-primary" : "text-navy hover:bg-cloud"
                } ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                {l.label}
                <Icon name="arrow" className="h-4 w-4 opacity-60" />
              </Link>
            ))}
            <div className="flex gap-2 pt-3">
              <Link href="/contact" className="btn-blue flex-1">Book a free demo call</Link>
              <Link href="/admin" className="btn-light">Staff login</Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
