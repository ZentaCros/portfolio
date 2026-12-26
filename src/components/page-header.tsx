import { CopyLink } from "@/components/copy-link";

/** The charcoal band at the top of every inner page. */
export function PageHeader({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header id={id} data-ink className="tone-ink relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute -right-48 -top-40 size-[40rem] opacity-60" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex items-center gap-3">
          <span className="module-tag">
            <b>{index}</b>
            <span className="text-faint">/</span>
            {label}
          </span>
          <CopyLink id={id} label="page" />
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-16">
          <h1 className="rise-soft font-display text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[1.02] text-balance">{title}</h1>
          {intro ? (
            <div
              className="rise-soft max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted lg:pb-3"
              style={{ "--rise-delay": "120ms" } as React.CSSProperties}
            >
              {intro}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </header>
  );
}
