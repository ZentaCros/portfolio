import { CopyLink } from "@/components/copy-link";

export function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
}: {
  id?: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <header className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16" data-reveal>
      <div>
        <div className="flex items-center gap-3">
          <span className="module-tag">
            <b>{index}</b>
            <span className="text-faint">/</span>
            {label}
          </span>
          {id ? <CopyLink id={id} /> : null}
        </div>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] text-balance">
          {title}
        </h2>
      </div>
      {intro ? <div className="max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted lg:pb-2">{intro}</div> : null}
    </header>
  );
}
