import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { ProjectList } from "@/components/sections/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AskDoc AI, the GreenWatch dashboard, Spark analytics, data mining, Power BI and computer vision projects by Hamza Azeem.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        id="projects"
        index="02"
        label="Projects"
        title={
          <>
            Things I&apos;ve <em className="text-accent-ink">built</em>.
          </>
        }
        intro={<p>Apps you can open right now, plus the data and analytics work behind my degree and freelance jobs.</p>}
      />
      <ProjectList />
      <CtaBand />
    </>
  );
}
