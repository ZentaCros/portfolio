# hamzaazeem.page

Source of [hamzaazeem.page](https://www.hamzaazeem.page), the portfolio of Muhammad Hamza Azeem: research on domain
adaptation and foundation models for satellite imagery, plus apps, data work and concept websites.

## What's on the page

- **Hero:** Lahore drawn as about 23,000 dots, one per 320 m cell, from my Prithvi-EO 2.0 land-cover maps. Land that
  became built-up between 2018 and 2026 lights up in orange.
- **Research:** two studies, with an interactive table of all 108 runs of the domain adaptation study and a 2018 vs 2026
  map slider for Lahore and Gujranwala.
- **Projects, websites, about and contact.**

## Every research number is generated

No research number is typed into the site. `scripts/build_research_data.py` reads the original result files and writes:

| Output | Contents |
|---|---|
| `src/data/paper-a.json` | per-seed target F1 and AP for 6 methods × 6 transfers, and in-domain F1 |
| `src/data/prithvi.json` | model comparison, parameter counts, class areas for 2018 and 2026 |
| `public/data/lahore-dots.txt` | the hero grid, one base-36 character per cell (`6 × class2018 + class2026`) |
| `public/maps/*.png` | the land-cover maps used by the slider |

```bash
python scripts/build_research_data.py <cross-biome-deforestation-da clone> <prithvi-lulc-punjab results dir>
```

Sources: [cross-biome-deforestation-da](https://github.com/ZentaCros/cross-biome-deforestation-da) and
[prithvi-lulc-punjab](https://github.com/ZentaCros/prithvi-lulc-punjab).

## Stack

Next.js 16 (App Router, static), React 19, Tailwind CSS 4, TypeScript. Fonts: Instrument Serif, Geist and Geist Mono.
The hero map is a plain `<canvas>`; there is no animation library. Deployed on Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static production build
npm run lint
```

Content lives in `src/data/site.ts`; sections are in `src/components/sections/`.
