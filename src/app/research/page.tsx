import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { ResearchStudies } from "@/components/sections/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Two studies: a 108-run multi-seed evaluation of simple domain adaptation for cross-biome deforestation detection, and parameter-efficient fine-tuning of Prithvi-EO 2.0 for land-cover mapping in Punjab.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        id="research"
        index="01"
        label="Research"
        title={
          <>
            What happens when a model <em className="text-accent-ink">leaves home</em>?
          </>
        }
        intro={
          <p>
            Models trained on one region of the planet often fail on the next. My research measures that gap honestly and
            tests cheap ways to close it. Every number on this page is generated from the result files in my public repos,
            never typed by hand.
          </p>
        }
      />
      <ResearchStudies />
      <CtaBand />
    </>
  );
}
