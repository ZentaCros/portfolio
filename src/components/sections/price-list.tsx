import { CopyLink } from "@/components/copy-link";
import { categories, discountLabel, formatUsd, salePrice, tierCode } from "@/data/services";

/** Every package code and price on one table. Each price links to that package on that tier. */
export function PriceList() {
  return (
    <div id="price-list" className="mt-16 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <p className="label">Price list</p>
            <CopyLink id="price-list" label="price list" />
          </div>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1]">Every package by code</h2>
        </div>
        <p className="max-w-sm text-sm text-muted">
          Sale prices, {discountLabel} the struck-out regular price. Tap a price to open that package.
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-[1.25rem] border border-line">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <caption className="sr-only">Package codes and prices in US dollars</caption>
          <thead className="bg-bg-2 text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-normal">
                Code
              </th>
              <th scope="col" className="px-4 py-3 font-normal">
                Package
              </th>
              {["Basic -B", "Standard -S", "Premium -P"].map((t) => (
                <th key={t} scope="col" className="px-4 py-3 text-right font-normal">
                  {t.split(" ")[0]} <span className="font-mono normal-case text-faint">{t.split(" ")[1]}</span>
                </th>
              ))}
            </tr>
          </thead>
          {categories.map((c) => (
            <tbody key={c.id} className="divide-y divide-line border-t border-line">
              <tr className="bg-surface">
                <th colSpan={5} scope="colgroup" className="px-4 py-2.5 text-xs font-semibold text-accent-ink">
                  {c.label}
                </th>
              </tr>
              {c.gigs.map((g) => (
                <tr key={g.id}>
                  <td className="px-4 py-3 font-mono text-xs text-fg">{g.code}</td>
                  <th scope="row" className="px-4 py-3 font-normal text-muted">
                    {g.title}
                  </th>
                  {g.tiers.map((t, i) => (
                    <td key={t.name} className="px-4 py-3 text-right">
                      <a
                        href={`#${tierCode(g, i)}`}
                        className="group inline-flex items-baseline gap-2"
                        title={tierCode(g, i)}
                      >
                        <s className="text-xs text-faint">{formatUsd(t.price)}</s>
                        <span className="font-mono font-semibold text-fg group-hover:text-accent-ink">
                          {formatUsd(salePrice(t.price))}
                        </span>
                      </a>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
