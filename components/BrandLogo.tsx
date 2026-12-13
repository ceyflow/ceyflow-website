// The Ceyflow C-wave mark + wordmark, drawn in SVG so it stays sharp everywhere.
export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  // A thick ring with its opening on the right; a sky-blue copy sits behind, offset left.
  const ring = { r: 8.2, strokeWidth: 5.6, strokeDasharray: "39.5 12", strokeDashoffset: -6, fill: "none" } as const;
  return (
    <svg viewBox="0 0 26 24" className={className} aria-hidden="true">
      <circle cx="11" cy="12" {...ring} stroke="#49c8ef" opacity="0.55" />
      <circle cx="14" cy="12" {...ring} stroke="#3853a4" />
    </svg>
  );
}

export function BrandLogo({ className = "", white = false }: { className?: string; white?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <BrandMark className="h-8 w-9" />
      <span className={`font-brand text-[22px] leading-none font-bold tracking-tight ${white ? "text-white" : "text-[#3853a4]"}`}>
        ceyflow<span className="text-sky">.</span>
      </span>
      <span className="sr-only">Ceyflow home</span>
    </span>
  );
}
