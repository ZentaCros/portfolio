// Service packages and prices (USD).
// `price` is the regular price. Every package is sold at DISCOUNT off it (launch offer while
// Hamza builds up reviews), so regular prices are even numbers and sale prices are whole dollars.
// Regular prices: the pricing report "Freelance gig pricing for new sellers" (Dec 2026) for the
// original 13 packages; the four advanced website packages were checked against Fiverr, Upwork
// and freelancer rate guides on 2026-12-26. The three video packages (AI video editing, podcasts,
// animated explainers) replaced the old ones on 2026-12-26, priced from Fiverr listings that day at
// the low end for a new seller. Work is all written and async: no calls.
//
// Every package has a stable code (WEB-02) and every tier a full code (WEB-02-S), so a client can
// quote one code and Hamza knows the scope and price at once. The code also works as a link:
// /services#WEB-02-S opens that package on that tier. VID-01 to VID-03 were given to the new video
// packages one day after launch; from here on, codes are never reused.

export const DISCOUNT = 0.5;
export const TIER_LETTERS = ["B", "S", "P"] as const;

export type Tier = {
  name: "Basic" | "Standard" | "Premium";
  /** regular price; clients pay salePrice(price) */
  price: number;
  summary: string;
  includes: string[];
  delivery: string;
  revisions: string;
};

export type Gig = {
  id: string;
  /** stable package code, e.g. "WEB-02"; never reuse or renumber it */
  code: string;
  title: string;
  blurb: string;
  proof?: string;
  /** payment and ownership terms shown on the card, when they differ from pricingNote */
  terms?: string;
  note?: string;
  tiers: [Tier, Tier, Tier];
};

export type Category = { id: string; label: string; gigs: Gig[] };

export const salePrice = (price: number) => Math.round(price * (1 - DISCOUNT));
export const formatUsd = (amount: number) => `$${amount.toLocaleString("en-US")}`;
export const discountLabel = `${Math.round(DISCOUNT * 100)}% off`;
export const tierCode = (gig: Gig, tierIndex: number) => `${gig.code}-${TIER_LETTERS[tierIndex]}`;

const days = (n: number) => `${n}-day delivery`;
const rev = (n: number) => `${n} revision${n === 1 ? "" : "s"}`;

// Website packages (WEB-01 to WEB-05) are paid only after the client has seen the finished work.
const payAfterYouSee = (thing: "site" | "app") => `You pay only after you've seen the finished ${thing} and are happy with it.`;
const siteTerms = `${payAfterYouSee("site")} The web address is registered in your own name.`;
const webNote = "I direct the design and build the code with AI coding tools; every page is tested on real phones. You own the code.";
const videoNote = "I edit with Claude Code: it runs the cuts, captions and exports from my instructions, and I watch every edit before you get it.";

const categoryList: Category[] = [
  {
    id: "video",
    label: "AI video editing",
    gigs: [
      {
        id: "ai-video-editing",
        code: "VID-01",
        title: "AI video editing with Claude Code",
        blurb: "YouTube videos and talking heads cut, captioned and paced, with Claude Code doing the heavy lifting.",
        proof: "7 reviews from my Fiverr video-editing clients, below",
        note: videoNote,
        tiers: [
          { name: "Basic", price: 30, summary: "Up to 10 minutes, finished", includes: ["Silences, mistakes and filler words cut", "Captions", "Music", "MP4 export"], delivery: days(2), revisions: rev(1) },
          { name: "Standard", price: 70, summary: "Up to 20 minutes, finished", includes: ["Everything in Basic", "Zooms and text callouts", "B-roll and audio cleanup", "2 vertical Shorts cut from it"], delivery: days(3), revisions: rev(2) },
          { name: "Premium", price: 160, summary: "Up to 40 minutes, finished", includes: ["Everything in Standard", "5 vertical Shorts instead of 2", "A thumbnail", "YouTube chapters and description"], delivery: days(5), revisions: rev(3) },
        ],
      },
      {
        id: "podcast-editing",
        code: "VID-02",
        title: "Podcast editing",
        blurb: "Audio or video podcasts cleaned up, tightened and ready for Spotify and YouTube.",
        note: videoNote,
        tiers: [
          { name: "Basic", price: 40, summary: "1 audio episode, up to 30 minutes", includes: ["Noise cleanup and level matching", "Mistakes and long pauses cut", "Intro and outro added", "MP3 export"], delivery: days(2), revisions: rev(1) },
          { name: "Standard", price: 90, summary: "1 audio or video episode, up to 60 minutes", includes: ["Everything in Basic", "Filler words cut", "Multi-camera video edit", "Captions"], delivery: days(3), revisions: rev(2) },
          { name: "Premium", price: 180, summary: "1 video episode, up to 90 minutes", includes: ["Everything in Standard", "3 vertical clips with captions", "Show notes and timestamps", "A thumbnail"], delivery: days(5), revisions: rev(3) },
        ],
      },
      {
        id: "animated-explainer",
        code: "VID-03",
        title: "Animated explainer videos",
        blurb: "Short motion-graphics videos that explain your product or idea in plain words.",
        note: videoNote,
        tiers: [
          { name: "Basic", price: 80, summary: "A 30-second video", includes: ["Script polished from your notes", "Animated text, icons and charts", "Music", "1080p MP4"], delivery: days(4), revisions: rev(1) },
          { name: "Standard", price: 180, summary: "A 60-second video", includes: ["Everything in Basic", "Script written for you", "AI voiceover, or your own recording", "Logo animation"], delivery: days(6), revisions: rev(2) },
          { name: "Premium", price: 300, summary: "A 90-second video", includes: ["Everything in Standard", "Captions", "Vertical and square versions for social media"], delivery: days(8), revisions: rev(3) },
        ],
      },
    ],
  },
  {
    id: "data",
    label: "Data & dashboards",
    gigs: [
      {
        id: "excel-sheets",
        code: "DATA-01",
        title: "Excel and Google Sheets dashboards",
        blurb: "Clean tables, the right formulas and a dashboard you can update yourself.",
        tiers: [
          { name: "Basic", price: 24, summary: "One cleaned table and one dashboard tab", includes: ["Up to 5,000 rows", "Formulas", "Up to 4 charts", "File included"], delivery: days(2), revisions: rev(2) },
          { name: "Standard", price: 60, summary: "Up to 3 source tabs", includes: ["Pivot tables and slicers", "Up to 8 charts", "Conditional formatting"], delivery: days(4), revisions: rev(3) },
          { name: "Premium", price: 140, summary: "Multi-tab dashboard plus one automation", includes: ["VBA or Apps Script: refresh, import or email as PDF", "A one-page guide"], delivery: days(6), revisions: rev(4) },
        ],
      },
      {
        id: "power-bi",
        code: "DATA-02",
        title: "Power BI dashboards",
        blurb: "A proper data model, clear measures and pages people actually read.",
        tiers: [
          { name: "Basic", price: 30, summary: "One page, up to 5 visuals", includes: ["One Excel or CSV source", "Basic measures", ".pbix file"], delivery: days(3), revisions: rev(2) },
          { name: "Standard", price: 90, summary: "Up to 3 pages and 12 visuals", includes: ["2 data sources", "Star-schema model", "About 10 DAX measures", "Slicers and drill-through"], delivery: days(5), revisions: rev(3) },
          { name: "Premium", price: 220, summary: "Up to 6 pages, 3 or more sources", includes: ["SQL, SharePoint or API sources", "Power Query", "Time-intelligence DAX", "Custom theme and publishing help", "Notes on every measure"], delivery: days(7), revisions: rev(4) },
        ],
      },
      {
        id: "python-analysis",
        code: "DATA-03",
        title: "Data cleaning and analysis in Python",
        blurb: "Messy files in, a clean dataset and a written report of what it shows out.",
        tiers: [
          { name: "Basic", price: 30, summary: "One CSV or Excel file", includes: ["Missing values, duplicates and types fixed", "5 charts", "One-page findings", "Notebook and cleaned file"], delivery: days(2), revisions: rev(1) },
          { name: "Standard", price: 70, summary: "Up to 3 files merged", includes: ["Outlier checks", "10 to 12 charts", "A 3 to 5 page PDF report"], delivery: days(4), revisions: rev(2) },
          { name: "Premium", price: 180, summary: "Multiple sources", includes: ["A reusable cleaning script with README", "Segment or statistical tests", "An 8 to 10 page report with executive summary"], delivery: days(7), revisions: rev(3) },
        ],
      },
      {
        id: "web-scraping",
        code: "DATA-04",
        title: "Web scraping and data extraction",
        blurb: "Public product and business data, collected, deduplicated and cleaned.",
        note: "Public, non-personal data only: no logins, CAPTCHA bypass or contact lists.",
        tiers: [
          { name: "Basic", price: 30, summary: "One public site, up to 500 records", includes: ["About 8 fields", "CSV or Excel"], delivery: days(2), revisions: rev(1) },
          { name: "Standard", price: 90, summary: "1 to 2 sites, up to 5,000 records", includes: ["JavaScript pages and pagination (Playwright)", "Deduplicated and cleaned"], delivery: days(4), revisions: rev(2) },
          { name: "Premium", price: 220, summary: "Up to 3 sites or about 20,000 records", includes: ["Python source code with README", "A scheduled re-run or a small JSON API"], delivery: days(7), revisions: rev(3) },
        ],
      },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & ML",
    gigs: [
      {
        id: "rag-chatbot",
        code: "AI-01",
        title: "AI chatbot for your documents",
        blurb: "Ask questions about your PDFs and get answers that cite the page they came from.",
        proof: "Like AskDoc AI in my projects",
        note: "Runs on your own API key and hosting, so usage costs go straight to you. Bigger projects are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 100, summary: "Up to 3 PDFs, demo chat page", includes: ["Answers cite the source page", "Runs on your API key", "Source code"], delivery: days(4), revisions: rev(1) },
          { name: "Standard", price: 300, summary: "Up to 25 documents, deployed", includes: ["FastAPI backend and web chat", "Simple login", "Deployed to your hosting account", "README"], delivery: days(7), revisions: rev(2) },
          { name: "Premium", price: 550, summary: "PDFs plus website pages", includes: ["Document upload", "A 20-question answer-quality test", "Deployment", "14 days of support"], delivery: days(10), revisions: rev(3) },
        ],
      },
      {
        id: "ml-model",
        code: "AI-02",
        title: "Machine learning model",
        blurb: "Predictions from your tabular data, with honest validation and a clear report.",
        note: "Bigger projects are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 50, summary: "One clean dataset, up to 10,000 rows", includes: ["2 to 3 baseline models", "Cross-validated metrics", "Notebook"], delivery: days(3), revisions: rev(1) },
          { name: "Standard", price: 150, summary: "Up to 100,000 rows and 20 features", includes: ["Cleaning and feature engineering", "A tuned model", "Feature importance", "A 3-page report"], delivery: days(5), revisions: rev(2) },
          { name: "Premium", price: 350, summary: "Standard plus a working demo", includes: ["FastAPI or Streamlit demo", "Documentation", "A model card"], delivery: days(8), revisions: rev(3) },
        ],
      },
      {
        id: "vision-model",
        code: "AI-03",
        title: "Computer vision model",
        blurb: "Classification, detection or segmentation on your images, trained in PyTorch.",
        note: "Bigger projects are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 80, summary: "Image classifier, up to 5 classes", includes: ["Trained on your labeled images", "PyTorch transfer learning", "Confusion matrix", "Code"], delivery: days(4), revisions: rev(1) },
          { name: "Standard", price: 200, summary: "Object detection or segmentation", includes: ["YOLO or U-Net", "Augmentation", "mAP or IoU evaluation", "Code and README"], delivery: days(7), revisions: rev(2) },
          { name: "Premium", price: 450, summary: "Standard plus an inference API or demo", includes: ["Error analysis", "Documentation", "Works on satellite and aerial images too"], delivery: days(10), revisions: rev(3) },
        ],
      },
      {
        id: "satellite-analysis",
        code: "AI-04",
        title: "Satellite imagery and land-cover analysis",
        blurb: "Maps, numbers and a short report from Sentinel-2 or Landsat imagery.",
        proof: "Built on my own land-cover and deforestation research",
        note: "Bigger projects are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 30, summary: "One area, one index, 1 to 2 dates", includes: ["NDVI, NDWI or NDBI", "2 maps with summary statistics", "Earth Engine script"], delivery: days(2), revisions: rev(1) },
          { name: "Standard", price: 150, summary: "Land-cover map or two-date change detection", includes: ["Up to 6 classes", "Accuracy assessment", "Area table", "A 3 to 5 page report"], delivery: days(5), revisions: rev(2) },
          { name: "Premium", price: 400, summary: "Multi-year change series", includes: ["Urban growth, deforestation or cropland change", "Methods report", "Earth Engine app or notebook"], delivery: days(10), revisions: rev(3) },
        ],
      },
    ],
  },
  {
    id: "web",
    label: "Websites",
    gigs: [
      {
        id: "business-website",
        code: "WEB-01",
        title: "One-page business website",
        blurb: "A fast, mobile-first page that turns a phone visitor into a call.",
        proof: "See the seven live concepts below",
        terms: siteTerms,
        note: `${webNote} Optional care plan: $${salePrice(30)} a month (regular $30).`,
        tiers: [
          { name: "Basic", price: 250, summary: "One page, up to 5 sections", includes: ["From your text and photos", "Mobile-first layout", "Tap-to-call and HTTPS", "Deployed; you own the code"], delivery: days(4), revisions: rev(1) },
          { name: "Standard", price: 400, summary: "Up to 8 sections", includes: ["Quote-request form and map", "LocalBusiness schema", "Basic on-page SEO", "Your domain connected"], delivery: days(5), revisions: rev(2) },
          { name: "Premium", price: 600, summary: "Standard plus copy and a care month", includes: ["Light copywriting from your notes", "Service-area section", "Review and Google Business Profile links", "Analytics and a speed report", "30 days of small edits"], delivery: days(7), revisions: rev(3) },
        ],
      },
      {
        id: "multi-page-website",
        code: "WEB-02",
        title: "Multi-page business website",
        blurb: "A full site for a growing business: a page per service, a blog and online booking.",
        proof: "Same build and phone testing as my seven live concepts",
        terms: siteTerms,
        note: webNote,
        tiers: [
          { name: "Basic", price: 500, summary: "Up to 5 pages", includes: ["Home, services, about, gallery and contact", "Quote form and tap-to-call", "On-page SEO and LocalBusiness schema", "Deployed on your domain"], delivery: days(6), revisions: rev(2) },
          { name: "Standard", price: 800, summary: "Up to 8 pages", includes: ["Everything in Basic", "A page for each service or area", "Online booking (Cal.com or Calendly) or a booking request form", "A blog you can add posts to", "Analytics"], delivery: days(8), revisions: rev(3) },
          { name: "Premium", price: 1200, summary: "Up to 12 pages", includes: ["Everything in Standard", "Light copywriting from your notes", "Review and Google Business Profile links", "Speed report", "30 days of small edits"], delivery: days(12), revisions: rev(3) },
        ],
      },
      {
        id: "online-store",
        code: "WEB-03",
        title: "Small online store",
        blurb: "Sell a small catalog online with secure card checkout.",
        terms: siteTerms,
        note: "Payments run through your own Stripe account, so card fees go to Stripe, not me. Bigger catalogs are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 400, summary: "Up to 10 products", includes: ["Product pages with photos and prices", "Stripe checkout", "Mobile-first layout", "Deployed on your domain"], delivery: days(7), revisions: rev(2) },
          { name: "Standard", price: 700, summary: "Up to 30 products", includes: ["Everything in Basic", "Categories and search", "Order emails to you and the buyer", "Shipping and tax settings in Stripe"], delivery: days(10), revisions: rev(3) },
          { name: "Premium", price: 1200, summary: "Up to 75 products", includes: ["Everything in Standard", "Discount codes", "A simple stock count", "Product SEO and sitemap", "30 days of small edits"], delivery: days(14), revisions: rev(3) },
        ],
      },
      {
        id: "web-app",
        code: "WEB-04",
        title: "Custom web app with login and database",
        blurb: "A working tool for your team or customers: accounts, a database and the screens around them.",
        proof: "Like AskDoc AI and GreenWatch in my projects",
        terms: `${payAfterYouSee("app")} The web address is registered in your own name.`,
        note: "Built in Next.js or FastAPI with a hosted database; hosting and database bills go to your own accounts. Bigger apps are quoted from the nearest tier.",
        tiers: [
          { name: "Basic", price: 400, summary: "One core feature, up to 3 screens", includes: ["Email login", "A database for one kind of record (add, edit, list)", "Works on phones", "Deployed, with source code and README"], delivery: days(7), revisions: rev(2) },
          { name: "Standard", price: 800, summary: "Up to 6 screens and 2 user roles", includes: ["Everything in Basic", "Admin panel", "Search, filters and CSV export", "One outside API or AI feature"], delivery: days(12), revisions: rev(3) },
          { name: "Premium", price: 1500, summary: "Up to 10 screens", includes: ["Everything in Standard", "Payments or subscriptions with Stripe", "A dashboard with charts", "Automated tests", "14 days of support"], delivery: days(18), revisions: rev(3) },
        ],
      },
      {
        id: "website-redesign",
        code: "WEB-05",
        title: "Website redesign",
        blurb: "Your current site rebuilt to load fast, work on phones and make calling you easy.",
        proof: "Starts with my audit script, already run on 100 business websites",
        terms: `${payAfterYouSee("site")} Your web address stays in your own name.`,
        note: webNote,
        tiers: [
          { name: "Basic", price: 300, summary: "Up to 3 pages rebuilt", includes: ["An audit of the current site first", "New mobile-first design", "Your content moved over", "Old links redirected"], delivery: days(5), revisions: rev(2) },
          { name: "Standard", price: 600, summary: "Up to 7 pages", includes: ["Everything in Basic", "Quote form and tap-to-call", "On-page SEO kept or improved", "Before and after speed report"], delivery: days(8), revisions: rev(3) },
          { name: "Premium", price: 1000, summary: "Up to 12 pages", includes: ["Everything in Standard", "Light copy edits", "Analytics", "30 days of small edits"], delivery: days(12), revisions: rev(3) },
        ],
      },
      {
        id: "website-audit",
        code: "WEB-06",
        title: "Website audit",
        blurb: "Does a phone visitor turn into a call? A scored check with the fixes that matter.",
        proof: "Uses my audit script, already run on 100 business websites",
        tiers: [
          { name: "Basic", price: 40, summary: "Automated scan of up to 6 pages", includes: ["HTTPS, mobile layout, tap-to-call and speed", "Titles, schema and forms", "Scorecard and top 5 fixes (PDF)"], delivery: days(2), revisions: "1 follow-up" },
          { name: "Standard", price: 90, summary: "Basic plus a manual review", includes: ["Up to 15 pages reviewed by hand", "Comparison with 2 local competitors", "Prioritized fix list", "Written notes on how to fix each item"], delivery: days(3), revisions: "1 follow-up" },
          { name: "Premium", price: 180, summary: "Standard plus a redesign mockup", includes: ["Mockup of an improved home page", "A written action plan", "Re-scan after fixes", "Fee credited to a website build within 30 days"], delivery: days(5), revisions: "1 follow-up" },
        ],
      },
    ],
  },
];

// shown in this order on the Services page
const ORDER = ["ai-ml", "web", "data", "video"];
export const categories: Category[] = ORDER.map((id) => categoryList.find((c) => c.id === id)!);
export const allGigs: Gig[] = categories.flatMap((c) => c.gigs);

/** Finds the package (and tier, if given) for a code like "web-02" or "WEB-02-S". */
export function findByCode(code: string): { categoryIndex: number; gig: Gig; tierIndex: number | null } | null {
  const match = /^([a-z]+-\d{2})(?:-([bsp]))?$/i.exec(code.trim());
  if (!match) return null;
  const [, gigCode, letter] = match;
  const categoryIndex = categories.findIndex((c) => c.gigs.some((g) => g.code.toLowerCase() === gigCode.toLowerCase()));
  if (categoryIndex < 0) return null;
  const gig = categories[categoryIndex].gigs.find((g) => g.code.toLowerCase() === gigCode.toLowerCase())!;
  const tierIndex = letter ? TIER_LETTERS.indexOf(letter.toUpperCase() as (typeof TIER_LETTERS)[number]) : null;
  return { categoryIndex, gig, tierIndex };
}

export const CUSTOM_CODE = "CUSTOM";

export const pricingNote =
  `Prices in US dollars. Launch offer: every package is ${discountLabel} its regular price while I build up reviews. Everything is done over chat and email, no calls needed. Website packages (WEB-01 to WEB-05) are paid only after you've seen the finished work; for every other package, new clients pay half upfront and half on delivery.`;
