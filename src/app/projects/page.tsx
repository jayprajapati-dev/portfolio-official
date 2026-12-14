import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All seven verified projects by Jay Prajapati — ChooseReview.com, Paste-Docs, AuraTools, Free Metadata Remover, Haveli, Offline Excel Voice Assistant and the MERN College Academic Portal. Statuses, repositories and live links.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        number="02"
        label="Projects"
        title="Things I've built."
        lead="Seven projects — from live privacy tools and offline Python data engines to SaaS platforms in development. Every status is stated honestly: in development, ongoing or completed. Click any project for its full case study."
      />
      <ProjectsGallery />
    </>
  );
}
