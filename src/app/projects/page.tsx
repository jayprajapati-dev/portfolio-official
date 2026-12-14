import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All ten verified projects by Jay Prajapati — ChooseReview.com, Paste-Docs, AuraTools, Free Metadata Remover, PG & Hostel Management SaaS, Offline Excel Voice Assistant, AI Creator Video Engine, BusyQue, MistakeMaster and the MERN College Academic Portal. Statuses, repositories and live links.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        number="02"
        label="Projects"
        title="Things I've built."
        lead="Ten projects — from live privacy tools and offline Python data engines to full-stack SaaS, EdTech and programmatic video automation. Click any project for its full case study."
      />
      <ProjectsGallery />
    </>
  );
}
