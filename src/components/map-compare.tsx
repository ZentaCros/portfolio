"use client";

import Image from "next/image";
import { useState } from "react";
import prithvi from "@/data/prithvi.json";

const CITIES = {
  lahore: { label: "Lahore", note: "Training city", size: [862, 1113] },
  gujranwala: { label: "Gujranwala", note: "Zero-shot: never seen in training", size: [857, 1115] },
} as const;
type City = keyof typeof CITIES;

const CLASSES = [
  { name: "Vegetation", color: "rgb(52 135 74)" },
  { name: "Built-up", color: "rgb(226 76 52)" },
  { name: "Cropland", color: "rgb(232 196 82)" },
  { name: "Water", color: "rgb(56 128 214)" },
  { name: "Barren/Other", color: "rgb(150 122 96)" },
];

export function MapCompare() {
  const [city, setCity] = useState<City>("lahore");
  const [pos, setPos] = useState(50);
  const c = CITIES[city];
  const built = prithvi.landcover[city].classes.find((k) => k.name === "Built-up")!;

  return (
    <figure className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:p-5">
        <div className="seg" role="group" aria-label="City">
          {(Object.keys(CITIES) as City[]).map((k) => (
            <button key={k} type="button" aria-pressed={city === k} onClick={() => setCity(k)}>
              {CITIES[k].label}
            </button>
          ))}
        </div>
        <p className="label !tracking-[0.12em]">{c.note}</p>
      </div>

      <div className="relative select-none overflow-hidden bg-bg-2" style={{ aspectRatio: `${c.size[0]} / ${c.size[1]}` }}>
        <Image
          key={`${city}-2018`}
          src={`/maps/${city}-2018.png`}
          alt={`${c.label} land-cover map, 2018`}
          fill
          unoptimized
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-contain"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Image
            key={`${city}-2026`}
            src={`/maps/${city}-2026.png`}
            alt={`${c.label} land-cover map, 2026`}
            fill
            unoptimized
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-contain"
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[0.6875rem] text-fg backdrop-blur">
          2018
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[0.6875rem] text-fg backdrop-blur">
          2026
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="compare-range absolute inset-0 z-10 h-full w-full"
          aria-label={`Slide to compare ${c.label} in 2018 and 2026`}
          aria-valuetext={`${Math.round(pos)}% shows 2018`}
        />
        <div className="compare-handle pointer-events-none absolute inset-y-0 z-0" style={{ left: `${pos}%` }} aria-hidden="true">
          <div className="absolute inset-y-0 -translate-x-1/2 border-l-2 border-white/90 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
          <div className="compare-knob absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#141413] shadow-lg">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>

      <figcaption className="grid gap-4 border-t border-line p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {CLASSES.map((k) => (
            <li key={k.name} className="flex items-center gap-1.5 text-xs text-muted">
              <span className="size-2.5 rounded-sm" style={{ background: k.color }} />
              {k.name}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted sm:text-right">
          Built-up {Math.round(built.y2018)} → {Math.round(built.y2026)} km²{" "}
          <span className="font-mono text-accent-ink">(+{Math.round(built.pct)}%)</span>
          <br />
          Model estimate, 50 m cells
        </p>
      </figcaption>
    </figure>
  );
}
