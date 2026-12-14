import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All twelve verified projects by Jay Prajapati — ChooseReview.com, Paste-Docs, AuraTools, Free Metadata Remover, PG & Hostel Management SaaS, Offline Excel Voice Assistant, AI Creator Video Engine, BusyQue, MistakeMaster, PDF Filter Tool, VMP Construction Management System and the MERN College Academic Portal. Statuses, repositories and live links.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        number="02"
        label="Projects"
        title="Things I've built."
        lead="Twelve projects — from live privacy tools and offline Python data engines to full-stack SaaS, EdTech, Gov utilities and offline PWAs. Click any project for its full case study."
      />
      <ProjectsGallery />
    </>
  );
}
