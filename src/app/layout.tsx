import type { Metadata, Viewport } from "next";
import { Geist_Mono, Mona_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/nav";
import { RevealObserver } from "@/components/reveal-observer";
import { Footer } from "@/components/sections/footer";
import { site, socials } from "@/data/site";

const sans = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.shortName}` },
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Hamza Azeem",
    "Muhammad Hamza Azeem",
    "data scientist",
    "machine learning engineer",
    "domain adaptation",
    "remote sensing",
    "foundation models",
    "Prithvi-EO",
    "deforestation detection",
    "land cover mapping",
    "RAG",
    "Gujranwala",
    "Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.shortName,
    title,
    description: site.description,
    locale: "en_US",
    firstName: "Muhammad Hamza",
    lastName: "Azeem",
  },
  twitter: { card: "summary_large_image", title, description: site.description, creator: socials.x.handle },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  image: `${site.url}/images/profile.webp`,
  jobTitle: "Data Scientist",
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Gujranwala", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "GIFT University" },
  knowsAbout: [
    "Machine learning",
    "Domain adaptation",
    "Remote sensing",
    "Computer vision",
    "Foundation models",
    "Retrieval-augmented generation",
    "Data analysis",
  ],
  sameAs: [socials.github.href, socials.linkedin.href, socials.x.href, socials.instagram.href, socials.youtube.href],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} antialiased`}
    >
      <head>
        <script
          // marks JS as available so scroll reveals never hide content for no-JS visitors
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
