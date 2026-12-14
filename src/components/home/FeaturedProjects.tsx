"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import ProjectCard from "@/components/projects/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function FeaturedProjects() {
  // explicit, stable featured selection — the 4 core builds shown on Home
  const featuredIds = [
    "choosereview",
    "pg-manager",
    "offline-excel-voice-assistant",
    "metacleanr",
    "ai-creator-video-engine",
    "busyque",
    "mistakemaster",
  ];
  const featured = featuredIds
    .map((id) => projects.find((p: Project) => p.id === id))
    .filter((p): p is Project => Boolean(p));

  return (
    <section id="projects-preview" className="relative border-y rule py-24 md:py-32" aria-label="Featured projects">
      <div className="shell">
        <SectionHeading number="02" title="Selected work" kicker="Featured" />
        <Reveal>
          <p className="mb-14 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            Seven of ten builds — each with an honest status label and its own case study.
          </p>
        </Reveal>

        <div className="space-y-16 md:space-y-24">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex justify-center">
            <Link href="/projects" className="btn px-7 py-3.5">
              View All Projects <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
