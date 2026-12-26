"use client";

import { useEffect, useState } from "react";
import { CopyLink } from "@/components/copy-link";
import { ServiceCard } from "@/components/service-card";
import { findByCode, type Category } from "@/data/services";

type Props = {
  categories: Category[];
  email: string;
  /** Extra content shown under a category's packages, keyed by category id (e.g. website examples under "web"). */
  extras?: Partial<Record<string, React.ReactNode>>;
};

export function ServiceTabs({ categories, email, extras }: Props) {
  const [ci, setCi] = useState(0);
  const cat = categories[ci];

  // A shared link can point at a category (#ai-ml), a package (#power-bi) or a package code (#DATA-02 or #DATA-02-S):
  // open the right tab and scroll to it. (The card itself picks the tier from the code.)
  useEffect(() => {
    const open = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      const byCode = findByCode(hash);
      const i = byCode ? byCode.categoryIndex : categories.findIndex((c) => c.id === hash || c.gigs.some((g) => g.id === hash));
      if (i < 0) return;
      const targetId = byCode ? byCode.gig.id : hash;
      setCi(i);
      requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [categories]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="no-scrollbar -mx-5 max-w-[calc(100%+2.5rem)] overflow-x-auto px-5 sm:mx-0 sm:max-w-full sm:px-0">
          <div className="seg" role="tablist" aria-label="Service categories">
            {categories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === ci}
                aria-controls={`panel-${c.id}`}
                onClick={() => {
                  setCi(i);
                  window.history.replaceState(null, "", `#${c.id}`);
                }}
              >
                {c.label}
                <span className="ml-1.5 font-mono text-[0.6875rem] opacity-60">{c.gigs.length}</span>
              </button>
            ))}
          </div>
        </div>
        <CopyLink id={cat.id} label="category" />
      </div>

      <div id={cat.id} className="scroll-mt-24">
        <div id={`panel-${cat.id}`} role="tabpanel" className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cat.gigs.map((g) => (
            <ServiceCard key={g.id} gig={g} email={email} />
          ))}
        </div>
        {extras?.[cat.id]}
      </div>
    </div>
  );
}
