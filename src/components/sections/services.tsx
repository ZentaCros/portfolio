import { CopyLink } from "@/components/copy-link";
import { ServiceTabs } from "@/components/service-tabs";
import { HowToOrder } from "@/components/sections/how-to-order";
import { PriceList } from "@/components/sections/price-list";
import { WebsiteExamples } from "@/components/sections/website-examples";
import { Stars } from "@/components/stars";
import { categories, pricingNote } from "@/data/services";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export function ServiceList() {
  const [featured, ...rest] = reviews;
  const fives = reviews.filter((r) => r.rating === 5).length;

  return (
    <section id="packages" className="pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="container-x">
        <HowToOrder />
        <div data-reveal>
          <ServiceTabs categories={categories} email={site.email} extras={{ web: <WebsiteExamples /> }} />
          <p className="mt-6 max-w-[52rem] text-[0.75rem] leading-relaxed text-muted">{pricingNote}</p>
        </div>
        <PriceList />

        {/* ------------------------------------------------------------ reviews */}
        <div id="reviews" className="mt-20 scroll-mt-24 border-t border-line pt-12 sm:mt-24" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <p className="label">Reviews</p>
                <CopyLink id="reviews" label="reviews" />
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.08]">
                From my video-editing clients on Fiverr
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted">
              {fives} of these {reviews.length} reviews are five stars. One client came back three times. Orders from 2022 and
              2023, copied word for word.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.95fr)]">
            <figure className="card flex flex-col justify-between gap-8 p-7 sm:p-8">
              <div>
                <Stars rating={featured.rating} />
                <blockquote className="mt-5 text-[1.3rem] font-medium leading-[1.45] text-fg">&ldquo;{featured.text}&rdquo;</blockquote>
              </div>
              <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-medium text-fg">{featured.name}</span>
                <span className="text-muted">{featured.country} · Fiverr</span>
                {featured.repeat ? <span className="chip">Repeat client</span> : null}
              </figcaption>
            </figure>

            <ul className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((r, i) => (
                <li key={`${r.name}-${i}`} className="flex flex-col justify-between gap-5 bg-surface p-5 sm:p-6">
                  <div>
                    <Stars rating={r.rating} />
                    <p className="mt-3 text-[0.9375rem] leading-snug text-fg">&ldquo;{r.text}&rdquo;</p>
                  </div>
                  <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span className="text-fg">{r.name}</span>
                    {r.country} · Fiverr
                    {r.repeat ? <span className="text-accent-ink">· repeat client</span> : null}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
