import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { CopyLink } from "@/components/copy-link";
import { ArrowUpRight } from "@/components/icons";
import { ResumeButtons } from "@/components/resume-buttons";
import paperA from "@/data/paper-a.json";
import prithvi from "@/data/prithvi.json";
import { reviews } from "@/data/reviews";
import { concepts, site } from "@/data/site";
import { categories } from "@/data/services";

/** A telemetry chip that sits on the orbit around the portrait (in a grid on small screens). */
function Telemetry({ value, label, href, className = "" }: { value: string; label: string; href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/90 px-3.5 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors hover:border-accent lg:absolute ${className}`}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent-soft">
        <span className="pulse-dot size-1.5 rounded-full bg-accent" />
      </span>
      <span>
        <span className="block font-display text-lg leading-none text-fg">{value}</span>
        <span className="mt-1 block text-[0.6875rem] leading-tight text-muted">{label}</span>
      </span>
    </Link>
  );
}

export function Intro() {
  const ours = prithvi.models.find((m) => m.name.startsWith("Prithvi"))!;
  const bestBaseline = Math.max(...prithvi.models.filter((m) => m !== ours).map((m) => m.gujMiou));
  const gain = (ours.gujMiou - bestBaseline).toFixed(2);
  const built = prithvi.landcover.lahore.classes.find((c) => c.name === "Built-up")!;
  const gigs = categories.reduce((n, c) => n + c.gigs.length, 0);

  const downlink = [
    `Lahore built-up ${Math.round(built.y2018)} → ${Math.round(built.y2026)} km² (+${Math.round(built.pct)}%)`,
    `${paperA.runs} runs · 6 transfers · 3 seeds`,
    `Prithvi-EO 2.0 · ${prithvi.params.totalM}M parameters`,
    `Zero-shot Gujranwala +${gain} pp mIoU`,
    "Paper submitted · PFG (Springer)",
    `${reviews.length} Fiverr reviews`,
    `${concepts.length} live website concepts`,
    `${gigs} service packages`,
  ];

  return (
    <section id="intro" data-ink className="tone-ink relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute -right-40 top-10 size-[44rem] opacity-70" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
        <div>
          <div className="rise-soft flex flex-wrap items-center gap-3">
            <span className="module-tag">
              <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
              Data scientist · ML engineer
            </span>
            <CopyLink id="intro" label="introduction" />
          </div>
          <h1 className="rise-soft mt-7 font-display text-[clamp(2.9rem,7.6vw,6.3rem)] leading-[0.98]" style={{ "--rise-delay": "60ms" } as React.CSSProperties}>
            Hi, I&apos;m <em>Hamza</em>.
          </h1>
          <p className="rise-soft mt-5 max-w-[34rem] text-[clamp(1.2rem,2vw,1.5rem)] font-medium leading-snug text-fg" style={{ "--rise-delay": "120ms" } as React.CSSProperties}>
            I work on making deep learning reliable when the data changes.
          </p>
          <p className="rise-soft mt-5 max-w-[37rem] text-[1.0625rem] leading-relaxed text-muted" style={{ "--rise-delay": "180ms" } as React.CSSProperties}>
            I&apos;m Muhammad Hamza Azeem, a data scientist and ML engineer from Gujranwala, Pakistan, with a BS (Hons) in Data
            Science from GIFT University (2026). I study what happens when a model trained in one place meets data from
            another: domain adaptation, uncertainty and fine-tuning foundation models for satellite imagery. I also build
            practical AI tools, from RAG apps to data pipelines, dashboards and websites, and I edit video.
          </p>
          <div className="rise-soft mt-9 flex flex-wrap items-center gap-3" style={{ "--rise-delay": "240ms" } as React.CSSProperties}>
            <Link href="/research" className="btn btn-primary">
              See my research <ArrowUpRight />
            </Link>
            <ResumeButtons size="lg" />
            <CopyButton value={site.email} showValue copiedLabel="Email copied" className="btn px-2 text-muted hover:text-fg" />
          </div>
        </div>

        {/* ------------------------------------------------------------ portrait in orbit */}
        <div className="relative mx-auto w-full max-w-[33rem]">
          <div className="relative mx-auto aspect-square w-[86%] lg:w-full">
            <svg viewBox="0 0 400 400" className="orbit-spin absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx="200" cy="200" r="196" fill="none" stroke="var(--line-strong)" strokeDasharray="2 7" />
              <circle cx="200" cy="4" r="4.5" fill="var(--accent)" />
            </svg>
            <svg viewBox="0 0 400 400" className="orbit-spin-rev absolute inset-[9%] h-[82%] w-[82%]" aria-hidden="true">
              <circle cx="200" cy="200" r="196" fill="none" stroke="var(--line)" />
              <circle cx="396" cy="200" r="5" fill="var(--cyan)" />
            </svg>
            <div className="absolute inset-[19%] overflow-hidden rounded-full border border-line-strong shadow-[0_0_0_10px_rgba(255,255,255,0.02),0_40px_90px_-30px_var(--accent)]">
              <Image
                src="/images/profile.webp"
                alt="Muhammad Hamza Azeem"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 22rem, 60vw"
                className="object-cover object-[50%_22%]"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-0 lg:block">
            <Telemetry value={String(paperA.runs)} label="training runs, one study" href="/research#deforestation-da" className="lg:left-[-6%] lg:top-[10%]" />
            <Telemetry value={`${prithvi.params.totalM}M`} label="parameter model on a 6 GB GPU" href="/research#land-cover-punjab" className="lg:right-[-8%] lg:top-[38%]" />
            <Telemetry value={`+${gain} pp`} label="on a city it never saw" href="/research#land-cover-punjab" className="lg:bottom-[12%] lg:left-[-9%]" />
            <Telemetry value={String(reviews.length)} label="Fiverr reviews, see Services" href="/services#reviews" className="lg:bottom-[2%] lg:right-[2%]" />
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------ downlink ticker */}
      <div id="highlights" className="relative mt-16 border-y border-line bg-bg-2/80 py-3.5 lg:mt-20" aria-hidden="true">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="ticker-track flex w-max gap-10 whitespace-nowrap font-mono text-[0.75rem] uppercase tracking-[0.14em] text-muted">
            {[...downlink, ...downlink].map((d, i) => (
              <span key={i}>
                <span className="mr-3 text-accent">▸</span>
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
