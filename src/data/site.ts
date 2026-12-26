// Everything a visitor reads on the site lives here, so it can be edited in one place.
// Research numbers are NOT typed here: they come from paper-a.json and prithvi.json,
// which scripts/build_research_data.py generates from the original result files.

export const site = {
  name: "Muhammad Hamza Azeem",
  shortName: "Hamza Azeem",
  role: "Data Scientist & ML Engineer",
  url: "https://www.hamzaazeem.page",
  email: "hamzabizi602@gmail.com",
  location: "Gujranwala, Pakistan",
  timeZone: "Asia/Karachi",
  resume: "/resume.pdf",
  description:
    "Data scientist and ML engineer from Gujranwala, Pakistan. Research on domain adaptation, uncertainty and foundation-model fine-tuning for satellite imagery, plus RAG apps, data pipelines and dashboards.",
};

export const socials = {
  github: { label: "GitHub", handle: "ZentaCros", href: "https://github.com/ZentaCros" },
  linkedin: {
    label: "LinkedIn",
    handle: "Hamza Azeem",
    href: "https://www.linkedin.com/in/hamza-azeem-data-scientist-86a99925a/",
  },
  x: { label: "X", handle: "@zenta_cross", href: "https://x.com/zenta_cross" },
  instagram: { label: "Instagram", handle: "@hamza_azeem_rjpt", href: "https://www.instagram.com/hamza_azeem_rjpt/" },
  discord: { label: "Discord", handle: "zentacross" },
  youtube: {
    label: "YouTube",
    handle: "Hamza Azeem",
    href: "https://www.youtube.com/channel/UC9XgvgF50mK-dTKuKoN50og",
  },
  youtubeGaming: {
    label: "YouTube (gaming)",
    handle: "ZentaCross",
    href: "https://www.youtube.com/channel/UCrqNV54uXmU0PmtUUyFkUpg",
  },
} as const;

export const nav = [
  { href: "/research", label: "Research", blurb: "Two studies on what happens when a model meets data from somewhere new." },
  { href: "/projects", label: "Projects", blurb: "Apps you can open, and the data and analytics work behind them." },
  { href: "/websites", label: "Websites", blurb: "Seven live concept sites for local businesses, plus my audit script." },
  { href: "/services", label: "Services", blurb: "Fixed-price packages, 50% off for now, and reviews from my Fiverr clients." },
  { href: "/about", label: "About", blurb: "Background, experience, the tools I use, and life off the clock." },
  { href: "/contact", label: "Contact", blurb: "Email, LinkedIn, GitHub and the rest. Based in Gujranwala." },
];

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  kicker: string;
  /** One line for the closed list row. */
  tagline: string;
  description: string;
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
  stat?: { value: string; label: string };
  links: Link[];
  note?: string;
};

export const featuredProjects: Project[] = [
  {
    id: "askdoc-ai",
    title: "AskDoc AI",
    kicker: "RAG app · 2026",
    tagline: "Upload a PDF, ask it questions, and get answers taken from its own pages.",
    description:
      "Upload a PDF and ask it questions. I wrote the retrieval myself: sentence-aware chunks, TF-IDF with cosine similarity and query synonym expansion, and short documents passed to the model whole. A vision model reads the charts and images inside the PDF, and GPT-OSS 120B on Groq answers from the passages it retrieved.",
    stack: ["FastAPI", "TF-IDF retrieval", "PyPDF2", "Groq", "Vercel"],
    image: { src: "/images/askdoc.webp", alt: "AskDoc AI chat screen with a PDF upload panel", width: 929, height: 917 },
    links: [
      { label: "Live demo", href: "https://askdoc-ai-pi.vercel.app/" },
      { label: "Code", href: "https://github.com/ZentaCros/askdoc-ai" },
    ],
  },
  {
    id: "greenwatch",
    title: "GreenWatch",
    kicker: "Geospatial dashboard · 2026",
    tagline: "An interactive map of my land-cover predictions for Lahore and Gujranwala, 2018 to 2026.",
    description:
      "An interactive map of my Prithvi-EO 2.0 land-cover predictions for Lahore and Gujranwala in 2018, 2021 and 2026, with change statistics, class shares and the model's accuracy numbers. Plain JavaScript with Leaflet and Chart.js, deployed on Vercel.",
    stack: ["Leaflet.js", "Chart.js", "JavaScript", "Vercel"],
    image: {
      src: "/images/greenwatch.webp",
      alt: "GreenWatch dashboard showing the Lahore land-cover map and change statistics",
      width: 1200,
      height: 750,
    },
    links: [
      { label: "Live dashboard", href: "https://greenwatch-dashboard.vercel.app" },
      { label: "Code", href: "https://github.com/ZentaCros/greenwatch-dashboard" },
    ],
  },
];

export const moreProjects: Project[] = [
  {
    id: "nyc-taxi-spark",
    title: "NYC taxi trips with Spark",
    kicker: "Big data · 2026",
    tagline: "About 3 million taxi trips cleaned, engineered and queried in PySpark.",
    description:
      "About 3 million January 2024 trips processed in PySpark: cleaning, feature engineering, 10 Spark SQL queries and window functions. Separately set up a 3-node Apache Cassandra cluster.",
    stack: ["PySpark", "Spark SQL", "Cassandra"],
    stat: { value: "11.68×", label: "faster aggregations after caching, 10.5 s to 0.9 s in my run" },
    links: [{ label: "Code", href: "https://github.com/ZentaCros/pyspark-taxi-analysis" }],
  },
  {
    id: "market-basket",
    title: "Market basket analysis",
    kicker: "Data mining · 2025 · team of 4",
    tagline: "Which products sell together, found in 540k+ online retail transactions.",
    description:
      "Purchasing patterns in the UCI Online Retail dataset, found with Apriori and FP-Growth association rules.",
    stack: ["Python", "Pandas", "MLxtend"],
    stat: { value: "540k+", label: "transactions mined" },
    links: [],
  },
  {
    id: "data-warehouse-power-bi",
    title: "Data warehouse & Power BI",
    kicker: "BI · 2025 · team of 4",
    tagline: "Two data warehouses modelled in SQL and reported in Power BI.",
    description:
      "A sales warehouse on AdventureWorks reported in Power BI, plus a Kimball model of the Global Terrorism Database with SQL and OLAP reports (team of 3).",
    stack: ["SQL", "Power BI", "Kimball modelling"],
    links: [],
  },
  {
    id: "computer-vision-from-scratch",
    title: "Computer vision from scratch",
    kicker: "Coursework · 2025",
    tagline: "Edge detection and thresholding written by hand, plus CUDA C kernels.",
    description:
      "Canny edge detection and Otsu's thresholding written from scratch, and CUDA C kernels for vector and matrix addition.",
    stack: ["Python", "NumPy", "OpenCV", "CUDA C"],
    links: [{ label: "Otsu code", href: "https://github.com/ZentaCros/otsu-thresholding" }],
  },
  {
    id: "web-data-pipelines",
    title: "Web data pipelines",
    kicker: "Freelance · 2025",
    tagline: "E-commerce product data collected with Playwright and served through REST APIs.",
    description:
      "Automated extraction of e-commerce product data with Node.js and Playwright, cleaned and served through REST APIs for analysis.",
    stack: ["Node.js", "Playwright", "REST APIs"],
    links: [],
  },
];

export const concepts = [
  { slug: "ridgeline", name: "Ridgeline Tree Co.", style: "Poster type on black, lime accents" },
  { slug: "oakpine", name: "Oak & Pine Tree Care", style: "Friendly bento grid, reviews as chat bubbles" },
  { slug: "holloway", name: "Holloway Tree Service", style: "Newspaper masthead, services as work tickets" },
  { slug: "stillwater", name: "Stillwater Stoneworks", style: "Magazine serif, an arched photo and a patio mosaic" },
  { slug: "ironside", name: "Ironside Septic", style: "Tap a symptom and a cutaway shows the part to check" },
  { slug: "summitpines", name: "Summit Pines Tree Service", style: "National-park poster with a trail of six jobs" },
  { slug: "kestrel", name: "Kestrel GPU Lab", style: "Bright lab look, probe-shaped buttons and a monitor that shows the fault" },
];

export const timeline = [
  {
    when: "2025 to now",
    what: "Freelance AI & data developer",
    where: "Independent",
    detail: "RAG apps, automated web-data pipelines with Node.js and Playwright, and REST APIs.",
  },
  {
    when: "Sep 2025 to Jun 2026",
    what: "Final-year project lead",
    where: "GIFT University",
    detail:
      "Led a team of five on deforestation detection and land-cover mapping. I built the domain adaptation, the model comparison, the Prithvi fine-tuning, zero-shot inference, change detection and the dashboard. Graded A.",
  },
  {
    when: "2022 to 2026",
    what: "BS (Hons) Data Science",
    where: "GIFT University, Gujranwala",
    detail:
      "Deep learning, computer vision, machine learning, data mining, big data analytics, data warehousing, parallel and distributed computing.",
  },
];

export const toolbox = [
  {
    group: "Machine learning",
    items: ["PyTorch", "scikit-learn", "Hugging Face", "PEFT / LoRA", "TerraTorch", "segmentation-models-pytorch", "OpenCV"],
  },
  {
    group: "Methods",
    items: [
      "Domain adaptation (FDA, BN-TTA)",
      "Evidential deep learning",
      "Foundation-model fine-tuning",
      "Semantic segmentation",
      "Change detection",
      "Retrieval-augmented generation",
    ],
  },
  {
    group: "Data & BI",
    items: ["Python", "Pandas", "NumPy", "SQL", "PySpark", "Cassandra", "Power BI", "Excel / Google Sheets"],
  },
  {
    group: "Geospatial",
    items: ["Sentinel-2", "Landsat-8", "Google Earth Engine", "GeoTIFF / raster processing", "ESA WorldCover"],
  },
  {
    group: "Engineering",
    items: ["TypeScript", "Next.js", "FastAPI", "Node.js", "Playwright", "Git", "LaTeX"],
  },
  {
    group: "AI tools",
    items: ["Claude Code", "Cursor", "Codex"],
  },
];
