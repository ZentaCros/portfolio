import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { AboutContent } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience, education and toolbox of Muhammad Hamza Azeem, data scientist and ML engineer from Gujranwala.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        id="about"
        index="05"
        label="About"
        title={
          <>
            The <em className="text-accent-ink">longer</em> version.
          </>
        }
        intro={<p>Where I studied, what I have worked on, the tools I use every day, and what I do when I am not coding.</p>}
      />
      <AboutContent />
      <CtaBand />
    </>
  );
}
