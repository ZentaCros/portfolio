"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Lahore as a field of dots, one per 320 m cell, from the Prithvi-EO 2.0 land-cover maps.
 * /data/lahore-dots.txt holds one base-36 character per cell: 6 * class2018 + class2026,
 * with classes 0 vegetation, 1 built-up, 2 cropland, 3 water, 4 barren, 5 no data.
 * Built-up that appears between 2018 and 2026 is drawn in the accent colour.
 */

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz";
const BUILT = 1;
const WATER = 3;
const NODATA = 5;

type Cat = "land" | "built" | "water" | "new" | "none";
type Grid = {
  w: number;
  h: number;
  a: Uint8Array; // 2018
  b: Uint8Array; // 2026
  dynamic: number[]; // cells drawn differently in the two years
  delay: Float32Array;
};

const cat = (c: number): Cat => (c === NODATA ? "none" : c === BUILT ? "built" : c === WATER ? "water" : "land");

function parse(text: string): Grid {
  const rows = text.trim().split(/\r?\n/);
  const h = rows.length;
  const w = rows[0].length;
  const a = new Uint8Array(w * h);
  const b = new Uint8Array(w * h);
  let cx = 0;
  let cy = 0;
  let n = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const v = ALPHABET.indexOf(rows[y][x]);
      const i = y * w + x;
      a[i] = Math.floor(v / 6);
      b[i] = v % 6;
      if (a[i] === BUILT) {
        cx += x;
        cy += y;
        n++;
      }
    }
  }
  cx /= n || 1;
  cy /= n || 1;
  const dynamic: number[] = [];
  const delay = new Float32Array(w * h);
  let maxD = 1;
  for (let i = 0; i < w * h; i++) {
    if (cat(a[i]) !== cat(b[i])) {
      dynamic.push(i);
      const d = Math.hypot((i % w) - cx, Math.floor(i / w) - cy);
      delay[i] = d;
      if (d > maxD) maxD = d;
    }
  }
  // growth radiates outward from the 2018 built-up centre, with a little jitter
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const i of dynamic) delay[i] = 0.04 + 0.62 * (delay[i] / maxD) + 0.1 * rand();
  return { w, h, a, b, dynamic, delay };
}

type Palette = Record<Exclude<Cat, "none">, string>;

const PALETTE: Palette = {
  land: "rgba(232,236,242,0.16)",
  built: "rgba(232,236,242,0.88)",
  water: "rgba(86,168,245,0.9)",
  new: "#ff7a45",
};
const palette = () => PALETTE;

const RADIUS: Record<Exclude<Cat, "none">, number> = { land: 0.3, built: 0.4, water: 0.38, new: 0.44 };
const DUR = 0.26; // share of the timeline one cell takes to change
const easeOutBack = (p: number) => {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};

export function HeroMap({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<Grid | null>(null);
  const staticRef = useRef<HTMLCanvasElement | null>(null);
  const tRef = useRef(0); // 0 = 2018, 1 = 2026
  const rafRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1, cell: 1 });
  const [ready, setReady] = useState(false);
  const [year, setYear] = useState<2018 | 2026>(2018);

  const dot = (ctx: CanvasRenderingContext2D, i: number, c: Exclude<Cat, "none">, scale: number, alpha: number, pal: Palette) => {
    const { cell } = sizeRef.current;
    const g = gridRef.current!;
    const x = (i % g.w) * cell + cell / 2;
    const y = Math.floor(i / g.w) * cell + cell / 2;
    const r = Math.max(0.45, RADIUS[c] * cell * scale);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pal[c];
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const buildStatic = useCallback(() => {
    const g = gridRef.current;
    const { w, h, dpr } = sizeRef.current;
    if (!g || !w) return;
    const off = staticRef.current ?? document.createElement("canvas");
    off.width = Math.round(w * dpr);
    off.height = Math.round(h * dpr);
    const ctx = off.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const pal = palette();
    const isDynamic = new Uint8Array(g.w * g.h);
    for (const i of g.dynamic) isDynamic[i] = 1;
    for (let i = 0; i < g.w * g.h; i++) {
      if (isDynamic[i]) continue;
      const c = cat(g.a[i]);
      if (c === "none") continue;
      dot(ctx, i, c, 1, 1, pal);
    }
    ctx.globalAlpha = 1;
    staticRef.current = off;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const g = gridRef.current;
    const off = staticRef.current;
    if (!canvas || !g || !off) return;
    const { dpr } = sizeRef.current;
    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(off, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = palette();
    const t = tRef.current;
    for (const i of g.dynamic) {
      const from = cat(g.a[i]);
      let to = cat(g.b[i]);
      if (to === "built" && from !== "built") to = "new";
      const p = Math.min(1, Math.max(0, (t - g.delay[i]) / DUR));
      if (from !== "none" && p < 1) dot(ctx, i, from, 1, 1 - p, pal);
      if (to !== "none" && p > 0) dot(ctx, i, to, to === "new" ? Math.max(0.2, easeOutBack(p)) : 1, Math.min(1, p * 1.4), pal);
    }
    ctx.globalAlpha = 1;
  }, []);

  const animateTo = useCallback(
    (target: 0 | 1, ms: number) => {
      cancelAnimationFrame(rafRef.current);
      const start = performance.now();
      const t0 = tRef.current;
      const span = target - t0;
      if (span === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tRef.current = target;
        draw();
        return;
      }
      const total = ms * Math.abs(span);
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / total);
        tRef.current = t0 + span * k;
        draw();
        if (k < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [draw],
  );

  // load data once
  useEffect(() => {
    let cancelled = false;
    fetch("/data/lahore-dots.txt")
      .then((r) => r.text())
      .then((txt) => {
        if (cancelled) return;
        gridRef.current = parse(txt);
        setReady(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // size, theme changes, first play
  useEffect(() => {
    if (!ready) return;
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const g = gridRef.current!;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cell = rect.width / g.w;
      sizeRef.current = { w: rect.width, h: cell * g.h, dpr, cell };
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(cell * g.h * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${cell * g.h}px`;
      buildStatic();
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!played && entries.some((e) => e.isIntersecting)) {
          played = true;
          setTimeout(() => {
            setYear(2026);
            animateTo(1, 2600);
          }, 450);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(wrap);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [ready, buildStatic, draw, animateTo]);

  const show = (y: 2018 | 2026) => {
    setYear(y);
    animateTo(y === 2026 ? 1 : 0, y === 2026 ? 2600 : 1300);
  };

  const replay = () => {
    tRef.current = 0;
    draw();
    show(2026);
  };

  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-bg-2">
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" aria-hidden="true" />
        <div ref={wrapRef} className="relative aspect-[134/174] w-full">
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
            role="img"
            aria-label="Dot map of Lahore. White dots are built-up land in 2018; orange dots are land that became built-up by 2026; blue dots are the Ravi river and other water."
          />
        </div>

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
          <div className="rounded-full border border-line bg-bg/70 px-3 py-1.5 backdrop-blur-md">
            <p className="label whitespace-nowrap !text-[0.625rem] !tracking-[0.12em] text-fg">
              Lahore<span className="hidden sm:inline"> · 31.55°N 74.34°E</span>
            </p>
          </div>
          <div className="seg bg-bg/70 backdrop-blur-md" role="group" aria-label="Map year">
            {([2018, 2026] as const).map((y) => (
              <button key={y} type="button" aria-pressed={year === y} onClick={() => show(y)} className="font-mono">
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 rounded-2xl border border-line bg-bg/70 px-3 py-2 backdrop-blur-md">
            <li className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <span className="size-2 rounded-full bg-fg/85" /> Built-up 2018
            </li>
            <li className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <span className="size-2 rounded-full bg-accent" /> New by 2026
            </li>
            <li className="flex items-center gap-1.5 text-[0.6875rem] text-muted">
              <span className="size-2 rounded-full bg-[var(--water)]" /> Water
            </li>
          </ul>
          <button
            type="button"
            onClick={replay}
            className="rounded-full border border-line bg-bg/70 px-3 py-1.5 text-[0.6875rem] text-muted backdrop-blur-md transition-colors hover:text-fg"
          >
            Replay
          </button>
        </div>
      </div>
    </figure>
  );
}
