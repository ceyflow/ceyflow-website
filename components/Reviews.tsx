"use client";
import type { Review } from "../lib/reviews";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < n ? "" : "text-line"}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.8l-5.1 2.6 1-5.6-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </span>
  );
}

// Review cards that drift sideways on their own; they pause on hover or touch, and sit still for reduced motion.
export function Reviews({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;
  const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
  const loop = reviews.length > 2 ? [...reviews, ...reviews] : reviews;
  return (
    <div>
      <p className="flex items-center justify-center gap-2 text-sm text-muted">
        <Stars n={Math.round(avg)} />
        <span><span className="font-semibold text-navy">{avg.toFixed(1)}</span> from {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span>
      </p>
      <div className="marquee mt-10" tabIndex={0} aria-label="Customer reviews">
        <ul className={`${reviews.length > 2 ? "marquee-track" : "flex flex-wrap justify-center"} gap-5 pr-5`}>
          {loop.map((r, i) => (
            <li key={i} aria-hidden={i >= reviews.length} className="card w-[300px] flex-none p-6 sm:w-[360px]">
              <Stars n={r.rating} />
              <p className="mt-4 leading-relaxed text-navy">&ldquo;{r.text}&rdquo;</p>
              <p className="mt-5 text-sm font-semibold text-navy">{r.name}</p>
              <p className="text-sm text-muted">{r.business}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
