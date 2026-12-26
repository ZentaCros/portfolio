import Image from "next/image";
import { CopyLink } from "@/components/copy-link";
import { ArrowUpRight } from "@/components/icons";
import { concepts } from "@/data/site";

const features = [
  "Layouts for phone, tablet and desktop",
  "One-tap call button that follows you on phones",
  "Quote form with photo upload (demo only, sends nothing)",
  "Plain HTML, CSS and JavaScript, one file per site",
  "Interactive fault pickers on the septic and GPU concepts",
  "A form that writes a ready WhatsApp message on the GPU concept",
];

const numbers = [
  { value: String(concepts.length), label: "one-page sites, each with its own design" },
  { value: "13 to 30 KB", label: "of HTML per page, no framework" },
  { value: "0", label: "sideways scrolling at 320, 360 and 375 px wide" },
];

/** Fills the empty grid slot when the number of concepts is odd. */
function NextConceptCard() {
  return (
    <a
      href="/services#web"
      className="card group relative flex min-h-[18rem] flex-col justify-end gap-3 overflow-hidden p-6 sm:p-8"
      data-reveal
    >
      <span aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <p className="label relative !text-accent-ink">Your business next?</p>
      <h3 className="relative font-display text-[1.6rem] leading-tight">A site like these, built for you</h3>
      <p className="relative max-w-[28rem] text-sm leading-relaxed text-muted">
        Every concept here is a one-page site. The website packages, from a one-page site to an online store, are on the
        Services page, each with its own code.
      </p>
      <span className="relative inline-flex items-center gap-1.5 text-sm text-fg">
        <span className="link-u">See the website packages</span>
        <ArrowUpRight className="size-3.5 text-accent-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

export function WebsiteList() {
  return (
    <section id="concepts" className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2">
          {concepts.map((c, i) => (
            <article
              key={c.slug}
              id={c.slug}
              className="card group scroll-mt-24 overflow-hidden"
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
            >
              <a
                href={`/concepts/${c.slug}`}
                target="_blank"
                rel="noopener"
                className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-bg"
                aria-label={`Open the live ${c.name} concept in a new tab`}
              >
                <Image
                  src={`/images/concept-${c.slug}.webp`}
                  alt={`${c.name}: desktop view of a concept website`}
                  fill
                  loading={i < 2 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-0 right-[6%] w-[23%] translate-y-[22%] overflow-hidden rounded-[0.9rem] border-[3px] border-[#111] bg-[#111] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-y-[14%]">
                  <span className="relative block aspect-[400/769]">
                    <Image src={`/images/concept-${c.slug}-phone.webp`} alt="" fill sizes="12vw" className="object-cover object-top" />
                  </span>
                </span>
              </a>
              <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="label">Concept design · 0{i + 1}</p>
                    <CopyLink id={c.slug} label="concept" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-medium tracking-tight">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted">{c.style}</p>
                </div>
                <a
                  href={`/concepts/${c.slug}`}
                  target="_blank"
                  rel="noopener"
                  className="group/l inline-flex shrink-0 items-center gap-1.5 text-sm text-fg"
                >
                  <span className="link-u">Open live</span>
                  <ArrowUpRight className="size-3.5 text-accent-ink transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
          {concepts.length % 2 === 1 ? <NextConceptCard /> : null}
        </div>

        <p className="mt-5 text-[0.75rem] leading-relaxed text-muted">
          The live concepts use invented business names, 555 phone numbers, sample reviews and free photos from Unsplash. I
          chose the market, set the design direction (no two sites could look alike), reviewed every build and tested each
          one on my own phone. The code was written with Claude Code.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <article id="audit-script" className="card flex scroll-mt-24 flex-col gap-6 p-6 sm:p-7" data-reveal>
            <div>
              <div className="flex items-center gap-3">
                <p className="label">Python</p>
                <CopyLink id="audit-script" label="audit script" />
              </div>
              <h3 className="mt-2 font-display text-[1.55rem] leading-tight">Website audit script</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                Checks a business website for HTTPS, phone-readiness, tap-to-call, the platform it runs on and load time.
              </p>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-display text-6xl leading-none text-accent-ink">100</span>
              <span className="text-sm text-muted">business websites audited: 41 tree services and 59 in other trades</span>
            </p>
            <ul className="grid gap-2 border-t border-line pt-5 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-muted">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </article>

          <ul className="card grid divide-y divide-line" data-reveal>
            {numbers.map((n) => (
              <li key={n.label} className="flex flex-col justify-center gap-1 p-6">
                <span className="font-display text-4xl leading-none">{n.value}</span>
                <span className="text-sm text-muted">{n.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
