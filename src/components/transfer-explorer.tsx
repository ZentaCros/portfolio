"use client";

import { useState } from "react";
import data from "@/data/paper-a.json";

type Metric = "f1" | "ap";
type PairStats = { f1: number[]; ap: number[]; f1Mean: number; f1Sd: number; apMean: number; apSd: number };

const SITES = data.sites as ("PA" | "RO" | "MA")[];
const NAMES: Record<string, string> = { PA: "Pará", RO: "Rondônia", MA: "Maranhão" };

const ABOUT: Record<string, string> = {
  source_only: "No adaptation. Train on one site, test on another.",
  bntta: "Re-estimate the batch-norm statistics on the target scene at test time (BN-TTA).",
  fda_mix50: "Train on a 50/50 mix of original source patches and patches restyled with the target's low-frequency spectrum (FDA).",
  fda_mix50_bntta: "FDA mix50 during training, then BN-TTA at test time.",
  fda_scale1: "Train only on FDA-restyled source patches.",
  fda_scale1_bntta: "FDA scale 1.0 during training, then BN-TTA at test time.",
};

const fmt = (v: number) => v.toFixed(3).replace(/^0/, "");
const signed = (v: number) => `${v >= 0 ? "+" : "\u2212"}${fmt(Math.abs(v))}`;

export function TransferExplorer() {
  const [mi, setMi] = useState(0);
  const [metric, setMetric] = useState<Metric>("f1");
  const method = data.methods[mi];
  const base = data.methods[0];
  const pairs = method.pairs as Record<string, PairStats>;
  const basePairs = base.pairs as Record<string, PairStats>;
  const keys = Object.keys(pairs);
  const mean = (p: PairStats) => (metric === "f1" ? p.f1Mean : p.apMean);
  const better = keys.filter((k) => mean(pairs[k]) > mean(basePairs[k])).length;

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
          <div className="seg" role="group" aria-label="Adaptation method">
            {data.methods.map((m, i) => (
              <button key={m.key} type="button" aria-pressed={i === mi} onClick={() => setMi(i)}>
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div className="seg shrink-0 self-start lg:self-auto" role="group" aria-label="Metric">
          <button type="button" aria-pressed={metric === "f1"} onClick={() => setMetric("f1")} className="font-mono">
            F1
          </button>
          <button type="button" aria-pressed={metric === "ap"} onClick={() => setMetric("ap")} className="font-mono">
            AP
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-8">
        <div className="overflow-x-auto">
          <p className="mb-2 text-[0.6875rem] text-muted sm:hidden">Rows: trained on. Columns: tested on.</p>
          <table className="w-full table-fixed border-separate border-spacing-1 text-left sm:border-spacing-1.5">
            <caption className="sr-only">
              {`Target-domain ${metric.toUpperCase()} for ${method.label}, by training site (rows) and test site (columns)`}
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-9 pb-1 align-bottom sm:w-24">
                  <span className="sr-only">Trained on (rows), tested on (columns)</span>
                  <span className="label hidden whitespace-nowrap !text-[0.625rem] sm:block" aria-hidden="true">Test →</span>
                  <span className="label hidden whitespace-nowrap !text-[0.625rem] sm:block" aria-hidden="true">Train ↓</span>
                </th>
                {SITES.map((t) => (
                  <th key={t} scope="col" className="pb-1 align-bottom">
                    <span className="block font-mono text-xs text-fg">{t}</span>
                    <span className="hidden text-[0.6875rem] text-muted sm:block">{NAMES[t]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SITES.map((s) => (
                <tr key={s}>
                  <th scope="row" className="pr-1 align-middle sm:pr-2">
                    <span className="block font-mono text-xs text-fg">{s}</span>
                    <span className="hidden text-[0.6875rem] text-muted sm:block">{NAMES[s]}</span>
                  </th>
                  {SITES.map((t) => {
                    if (s === t) {
                      const d = data.inDomainF1[s as keyof typeof data.inDomainF1];
                      return (
                        <td key={t} className="rounded-xl border border-dashed border-line-strong p-2 align-top sm:p-3">
                          {metric === "f1" ? (
                            <>
                              <div className="font-mono text-sm text-muted sm:text-base">{fmt(d.mean)}</div>
                              <div className="mt-1 text-[0.625rem] text-faint sm:text-[0.6875rem]">in-domain</div>
                            </>
                          ) : (
                            <div className="text-[0.6875rem] text-faint">same site</div>
                          )}
                        </td>
                      );
                    }
                    const p = pairs[`${s}-${t}`];
                    const b = basePairs[`${s}-${t}`];
                    const v = mean(p);
                    const sd = metric === "f1" ? p.f1Sd : p.apSd;
                    const seeds = metric === "f1" ? p.f1 : p.ap;
                    const delta = v - mean(b);
                    return (
                      <td
                        key={t}
                        className="rounded-xl p-2 align-top transition-[background-color] duration-500 sm:p-3"
                        style={{ background: `color-mix(in oklab, var(--accent) ${Math.round(6 + v * 44)}%, var(--surface))` }}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-sm text-fg sm:text-lg">{fmt(v)}</span>
                          <span className="hidden font-mono text-[0.6875rem] text-fg/70 sm:inline">± {fmt(sd)}</span>
                        </div>
                        <div className="relative mt-2.5 h-2.5" aria-hidden="true">
                          <div className="absolute inset-x-0 top-1/2 h-px bg-fg/25" />
                          {seeds.map((x, k) => (
                            <span
                              key={k}
                              className="absolute top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/60 bg-surface transition-[left] duration-500"
                              style={{ left: `${x * 100}%` }}
                            />
                          ))}
                        </div>
                        <div className={`mt-2 font-mono text-[0.625rem] sm:text-[0.6875rem] ${mi === 0 ? "invisible" : delta >= 0 ? "text-fg" : "text-fg/60"}`}>
                          {mi === 0 ? "baseline" : `Δ ${signed(delta)}`}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="flex flex-col justify-between gap-5 border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div>
            <p className="label">{method.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{ABOUT[method.key]}</p>
          </div>
          <div>
            {mi === 0 ? (
              <p className="text-sm leading-relaxed text-muted">The baseline. Pick a method above to see what it changes.</p>
            ) : (
              <>
                <p className="font-display text-5xl leading-none">
                  {better}
                  <span className="text-2xl text-muted"> / 6</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  transfers where it beats source-only on mean {metric.toUpperCase()}.
                </p>
              </>
            )}
          </div>
        </aside>
      </div>

      <p className="border-t border-line px-4 py-3 text-[0.75rem] leading-relaxed text-muted sm:px-6">
        Target-domain {metric === "f1" ? "F1 at a 0.5 threshold" : "average precision"}, mean ± sample sd over seeds 42, 123
        and 456. Dots are the three seeds on a 0 to 1 scale. Δ is the change from source-only on the same pair.
        {metric === "f1" ? " Diagonal: the source-only model on its own site." : ""}
      </p>
    </div>
  );
}
