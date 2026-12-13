import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All six verified projects by Jay Prajapati — ChooseReview.com, Paste-Docs, ChooseBed, AuraTools, Free Metadata Remover and the MERN College Academic Portal. Statuses, repositories and live links.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        number="02"
        label="Projects"
        title="Things I've built."
        lead="Six projects — from live privacy tools to an ongoing SaaS and a 274-tool utilities platform. Every status is stated honestly: ongoing or completed. Click any project for its full case study."
      />
      <ProjectsGallery />
    </>
  );
}
