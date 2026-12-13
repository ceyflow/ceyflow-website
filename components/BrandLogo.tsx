// The Ceyflow C-wave mark + wordmark, drawn in SVG so it stays sharp on the dark site.
export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  // A thick ring with its opening on the right; a sky-blue copy sits behind, offset left.
  const ring = { r: 8.2, strokeWidth: 5.6, strokeDasharray: "39.5 12", strokeDashoffset: -6, fill: "none" } as const;
  return (
    <svg viewBox="0 0 26 24" className={className} aria-hidden="true">
      <circle cx="11" cy="12" {...ring} stroke="#49c8ef" opacity="0.75" />
      <circle cx="14" cy="12" {...ring} stroke="url(#cf-mark)" />
      <defs>
        <linearGradient id="cf-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6f9bff" />
          <stop offset="1" stopColor="#3d63e0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <BrandMark className="h-8 w-9" />
      <span className="font-brand text-[22px] leading-none font-bold tracking-tight text-white">
        ceyflow<span className="text-teal">.</span>
      </span>
      <span className="sr-only">Ceyflow home</span>
    </span>
  );
}
