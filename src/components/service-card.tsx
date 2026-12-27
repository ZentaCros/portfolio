"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { CopyLink } from "@/components/copy-link";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { discountLabel, findByCode, formatUsd, salePrice, tierCode, type Gig } from "@/data/services";
import { packageMailto } from "@/lib/order-mail";

/** Selects the tier named in a shared link such as #WEB-02-S. */
function useTierFromHash(gigId: string, setTierIndex: (i: number) => void) {
  useEffect(() => {
    const fromHash = () => {
      const found = findByCode(decodeURIComponent(window.location.hash.slice(1)));
      if (found && found.gig.id === gigId && found.tierIndex !== null) setTierIndex(found.tierIndex);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [gigId, setTierIndex]);
}

export function ServiceCard({ gig, email }: { gig: Gig; email: string }) {
  const [ti, setTi] = useState(0);
  useTierFromHash(gig.id, setTi);
  const tier = gig.tiers[ti];
  const code = tierCode(gig, ti);

  return (
    <article id={gig.id} className="card flex scroll-mt-24 flex-col gap-5 p-6 sm:p-7">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="module-tag !py-1 !text-[0.625rem]">
              <b>{gig.code}</b>
            </span>
            <h3 className="mt-3 font-display text-[1.35rem] leading-tight">{gig.title}</h3>
          </div>
          <CopyLink id={code} label="package" className="mt-1" />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{gig.blurb}</p>
        {gig.proof ? <p className="mt-3 text-xs text-accent-ink">{gig.proof}</p> : null}
      </div>

      <div className="seg w-full justify-between" role="group" aria-label={`${gig.title} packages`}>
        {gig.tiers.map((t, i) => (
          <button key={t.name} type="button" aria-pressed={i === ti} onClick={() => setTi(i)} className="flex-1">
            {t.name}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-4" aria-live="polite">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-5xl leading-none tracking-tight">
                <span className="sr-only">Now </span>
                <span className="align-top font-sans text-xl text-muted">$</span>
                {salePrice(tier.price).toLocaleString("en-US")}
              </span>
              <s className="text-lg text-faint">
                <span className="sr-only">regular price </span>
                {formatUsd(tier.price)}
              </s>
            </p>
            <span className="mt-2 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.6875rem] font-semibold text-accent-ink">
              {discountLabel}
            </span>
          </div>
          <p className="text-right font-mono text-[0.6875rem] leading-relaxed text-muted">
            {tier.delivery}
            <br />
            {tier.revisions}
          </p>
        </div>
        <p className="text-sm font-medium text-fg">{tier.summary}</p>
        <ul className="grid gap-2">
          {tier.includes.map((x) => (
            <li key={x} className="flex gap-2.5 text-sm leading-snug text-muted">
              <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
        {gig.terms || gig.note ? (
          <div className="mt-auto grid gap-2 pt-2">
            {gig.terms ? (
              <p className="flex gap-2 rounded-lg border border-line bg-bg-2/60 px-3 py-2 text-xs leading-snug text-fg">
                <CheckIcon className="mt-px size-3.5 shrink-0 text-accent-ink" />
                {gig.terms}
              </p>
            ) : null}
            {gig.note ? <p className="text-[0.6875rem] leading-snug text-faint">{gig.note}</p> : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <CopyButton
          value={code}
          copiedLabel="Code copied"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-fg"
        >
          Code <b className="font-mono text-[0.8125rem] text-fg">{code}</b>
        </CopyButton>
        <a href={packageMailto(email, gig, ti)} className="btn btn-primary h-10 text-sm">
          Ask for this <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </article>
  );
}
