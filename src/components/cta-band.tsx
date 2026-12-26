import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";

/** Closing band on every page except Contact. */
export function CtaBand() {
  return (
    <section data-ink className="tone-ink border-t border-line">
      <div className="container-x flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between sm:py-20">
        <div>
          <p className="label">Next step</p>
          <p className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.08] text-balance">
            Have a project or a role in mind? <em className="text-accent-ink">Let&apos;s talk.</em>
          </p>
        </div>
        <Link href="/contact" className="btn btn-primary shrink-0 self-start sm:self-auto">
          Contact me <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
