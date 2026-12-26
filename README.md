<div align="center">

# hamzaazeem.page

Source of [hamzaazeem.page](https://www.hamzaazeem.page), the portfolio of Muhammad Hamza Azeem: research on domain
adaptation and foundation models for satellite imagery, plus apps, data work and concept websites.

[![Live site](https://img.shields.io/badge/Live_site-d9541e?style=for-the-badge&logo=vercel&logoColor=white)](https://www.hamzaazeem.page)

![Next.js](https://img.shields.io/badge/Next.js_16-1b2230?style=flat-square&logo=nextdotjs&logoColor=ff7a45)
![React](https://img.shields.io/badge/React_19-1b2230?style=flat-square&logo=react&logoColor=ff7a45)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-1b2230?style=flat-square&logo=tailwindcss&logoColor=ff7a45)
![TypeScript](https://img.shields.io/badge/TypeScript-1b2230?style=flat-square&logo=typescript&logoColor=ff7a45)

[Pages](#pages) · [Generated numbers](#every-research-number-is-generated) · [Service codes](#service-codes) · [Stack](#stack) · [Run it](#run-it)

</div>

## Pages

Every section has its own page and every item has its own shareable link.

| Page | What is on it |
|:--|:--|
| [Home](https://www.hamzaazeem.page) | Intro, then Lahore drawn as about 23,000 dots, one per 320 m cell, from my Prithvi-EO 2.0 land-cover maps. Land that became built-up between 2018 and 2026 lights up in orange. |
| [Research](https://www.hamzaazeem.page/research) | Two studies, with an interactive table of all 108 runs of the domain adaptation study and a 2018 vs 2026 map slider for Lahore and Gujranwala. |
| [Projects](https://www.hamzaazeem.page/projects) | Apps, data and analytics work, as an expandable list. |
| [Websites](https://www.hamzaazeem.page/websites) | Live concept sites for local businesses (under `/concepts`). |
| [Services](https://www.hamzaazeem.page/services) | Fixed-price packages with a code each, a price list, and reviews. |
| [About](https://www.hamzaazeem.page/about) and [Contact](https://www.hamzaazeem.page/contact) | Background, tools, YouTube channels and every way to reach me. |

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

## Service codes

Packages and prices live in `src/data/services.ts`. Every package has a code like `WEB-02` and every tier a full code
like `WEB-02-S`, and the code is also a link: `/services#WEB-02-S` opens that package on that tier.

## Stack

Next.js 16 (App Router, static), React 19, Tailwind CSS 4, TypeScript. Fonts: Mona Sans and Geist Mono.
The hero map is a plain `<canvas>`; there is no animation library. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static production build
npm run lint
```

> [!TIP]
> Content lives in `src/data/site.ts` and `src/data/services.ts`; sections are in `src/components/sections/`.
