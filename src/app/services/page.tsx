import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { ServiceList } from "@/components/sections/services";
import { categories, discountLabel } from "@/data/services";
import { pagePreview } from "@/lib/page-preview";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fixed-price packages in USD, 50% off as a launch offer: AI chatbots, ML and computer vision, satellite imagery analysis, websites, online stores and web apps, Excel and Power BI dashboards, Python data work, web scraping, AI video editing with Claude Code, podcast editing and animated explainer videos.",
  alternates: { canonical: "/services" },
  ...pagePreview({
    path: "/services",
    title: "Services and prices · Hamza Azeem",
    description: `Fixed-price packages, ${discountLabel} as a launch offer: websites for small businesses, online stores, web apps, AI chatbots, dashboards, data work and video editing. Websites are paid only after you've seen the finished site.`,
  }),
};

export default function ServicesPage() {
  const gigCount = categories.reduce((n, c) => n + c.gigs.length, 0);
  return (
    <>
      <PageHeader
        id="services"
        index="04"
        label="Services"
        title={
          <>
            Hire me for <em className="text-accent-ink">focused</em> work.
          </>
        }
        intro={
          <p>
            {gigCount} fixed-price packages in US dollars, all <b className="font-semibold text-accent-ink">{discountLabel}</b> while I
            build up reviews. Each one has a code: send it to me and I know the scope and price straight away.
          </p>
        }
      />
      <ServiceList />
      <CtaBand />
    </>
  );
}
