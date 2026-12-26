import Link from "next/link";
import { CopyLink } from "@/components/copy-link";
import { HeroMap } from "@/components/hero-map";
import { ArrowUpRight } from "@/components/icons";
import prithvi from "@/data/prithvi.json";

export function HomeMap() {
  const built = prithvi.landcover.lahore.classes.find((c) => c.name === "Built-up")!;
  return (
    <section id="lahore-map" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div data-reveal>
          <div className="flex items-center gap-3">
            <p className="label">From my research</p>
            <CopyLink id="lahore-map" label="map" />
          </div>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] text-balance">
            Lahore, 2018 to 2026, <em className="text-accent-ink">from orbit</em>.
          </h2>
          <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted">
            Each dot is a 320 m cell of my Prithvi-EO 2.0 land-cover maps. The orange ones became built-up between 2018 and
            2026: built-up area went from {Math.round(built.y2018)} to {Math.round(built.y2026)} km² (+{Math.round(built.pct)}%).
            It is a model estimate, not a survey. Press 2018 or 2026 to compare.
          </p>
          <Link href="/research#land-cover-punjab" className="group mt-8 inline-flex items-center gap-1.5 text-fg">
            <span className="link-u">How I made these maps</span>
            <ArrowUpRight className="size-4 text-accent-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="tone-ink rounded-[2rem] p-2.5 sm:p-3" data-reveal>
          <HeroMap className="w-full" />
        </div>
      </div>
    </section>
  );
}
