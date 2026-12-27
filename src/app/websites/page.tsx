import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { WebsiteMaker } from "@/components/sections/website-maker";
import { WebsiteList } from "@/components/sections/websites";
import { pagePreview } from "@/lib/page-preview";

export const metadata: Metadata = {
  title: "Websites",
  description: "Seven live concept websites for local businesses, and a Python script that audits a business website.",
  alternates: { canonical: "/websites" },
  ...pagePreview({
    path: "/websites",
    title: "Websites for small businesses · Hamza Azeem",
    description:
      "I design websites for small businesses. Open the live concept sites and try them on your phone. You pay only after you've seen your finished site.",
    image: {
      url: "/images/preview-websites.jpg",
      alt: "Hamza Azeem: websites for small businesses, made for phones. You pay only after you've seen your finished site. Three concept sites shown on phones.",
    },
  }),
};

export default function WebsitesPage() {
  return (
    <>
      <PageHeader
        id="websites"
        index="03"
        label="Websites"
        title={
          <>
            Concept sites for <em className="text-accent-ink">local businesses</em>.
          </>
        }
        intro={
          <p>
            Seven one-page websites for local businesses, each in a different style, and every one of them live: open
            them, tap around, try them on your phone. Plus the Python script I use to audit a business&apos;s current site.
          </p>
        }
      />
      <WebsiteMaker />
      <WebsiteList />
      <CtaBand />
    </>
  );
}
