import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { ArrowUpRight } from "@/components/icons";
import { nav } from "@/data/site";

export function Explore() {
  return (
    <section id="explore" className="scroll-mt-20 border-t border-line bg-bg-2 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          id="explore"
          index="→"
          label="Explore"
          title={
            <>
              Everything else, <em className="text-accent-ink">one page each</em>.
            </>
          }
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {nav.map((item, i) => (
            <li key={item.href} className="bg-surface" data-reveal style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <Link href={item.href} className="group flex h-full flex-col justify-between gap-10 p-6 transition-colors hover:bg-bg sm:p-7">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </span>
                <span>
                  <span className="block font-display text-[1.6rem] leading-none">{item.label}</span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted">{item.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
