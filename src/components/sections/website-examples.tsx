import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { concepts } from "@/data/site";

/** Fills the empty cells after the last concept (2 columns on small screens, 3 on large). */
function MoreConceptsCell({ count }: { count: number }) {
  const emptySmall = (2 - (count % 2)) % 2;
  const emptyLarge = (3 - (count % 3)) % 3;
  if (!emptySmall && !emptyLarge) return null;
  const visibility = `hidden ${emptySmall ? "sm:flex" : "sm:hidden"} ${emptyLarge ? "lg:flex" : "lg:hidden"}`;
  return (
    <li className={`min-w-0 ${visibility} ${emptyLarge === 2 ? "lg:col-span-2" : ""}`}>
      <Link
        href="/websites"
        className="group relative flex w-full flex-col justify-end gap-2 overflow-hidden rounded-2xl border border-dashed border-line-strong p-6 transition-colors hover:border-accent"
      >
        <span aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
        <span className="label relative !text-accent-ink">Like one of these?</span>
        <span className="relative font-display text-[1.25rem] leading-tight text-fg">See them on a phone, and how they were made</span>
        <span className="relative inline-flex items-center gap-1 text-xs font-semibold text-accent-ink">
          Open the Websites page <ArrowUpRight className="size-3.5" />
        </span>
      </Link>
    </li>
  );
}

/** The live concept sites, shown inside the Websites tab on the Services page. */
export function WebsiteExamples() {
  return (
    <div className="mt-8 rounded-[1.5rem] border border-line bg-bg-2/70 p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Examples</p>
          <h3 className="wdth-mid mt-2 font-display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-tight">
            Seven live concept sites I designed
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Open any of them, on your phone too. The business names, phone numbers and reviews are samples, and the photos
            are free Unsplash photos.
          </p>
        </div>
        <Link href="/websites" className="btn btn-ghost h-10 text-sm">
          More on the Websites page <ArrowUpRight />
        </Link>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {concepts.map((c) => (
          <li key={c.slug} className="min-w-0">
            <a
              href={`/concepts/${c.slug}`}
              target="_blank"
              rel="noopener"
              aria-label={`Open the live ${c.name} concept in a new tab`}
              className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent"
            >
              <span className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-bg">
                <Image
                  src={`/images/concept-${c.slug}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex items-center justify-between gap-3 p-4">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-fg">{c.name}</span>
                  <span className="block truncate text-xs text-muted">{c.style}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-accent-ink">
                  Open live <ArrowUpRight className="size-3.5" />
                </span>
              </span>
            </a>
          </li>
        ))}
        <MoreConceptsCell count={concepts.length} />
      </ul>
    </div>
  );
}
