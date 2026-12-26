const STAR = "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";

function Row({ className }: { className: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="currentColor" aria-hidden="true">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}

/** Five stars filled to `rating` out of 5, with the number next to them. */
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative inline-flex" role="img" aria-label={`${rating} out of 5 stars`}>
        <Row className="text-line-strong" />
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>
          <Row className="text-accent" />
        </span>
      </span>
      <span className="font-mono text-xs text-muted">{rating % 1 === 0 ? rating.toFixed(0) : rating.toFixed(1)}</span>
    </span>
  );
}
