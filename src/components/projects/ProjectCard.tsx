"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";
import ProjectVisual from "@/components/projects/ProjectVisual";

const STATUS_COLOR: Record<string, string> = {
  Ongoing: "var(--lime-ink)",
  "In Development": "#D97706",
  Completed: "#536DFF",
  Experiment: "#FF765E",
  Concept: "var(--t-faint)",
};

interface ProjectCardProps {
  project: Project;
  flip?: boolean;
}

export default function ProjectCard({ project, flip }: ProjectCardProps) {
  const reduced = useReducedMotion();
  const color = STATUS_COLOR[project.status];

  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Visual */}
        <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
          <Link
            href={`/projects/${project.id}`}
            aria-label={`Open case study: ${project.name}`}
            className="group relative block w-full"
            data-cursor="target"
          >
            <motion.div
              whileHover={reduced ? undefined : { rotateY: flip ? -4 : 4, rotateX: 2, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative border"
              style={{
                borderColor: "var(--line)",
                borderRadius: "var(--r-lg)",
                background: "var(--surface-raised)",
                transformStyle: "preserve-3d",
                perspective: 800,
              }}
            >
              {project.screenshots?.length ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--r-lg)]">
                  <Image
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain p-1.5"
                  />
                </div>
              ) : (
                <ProjectVisual kind={project.visual} className="aspect-[16/10]" />
              )}
              {/* animated project number */}
              <span
                className="absolute -top-3 left-6 border px-2.5 py-1 font-mono text-[11px] tracking-[0.2em]"
                style={{ borderColor: color, color, background: "rgb(var(--c-paper))" }}
              >
                {project.index}
              </span>
            </motion.div>
          </Link>
        </div>

        {/* Copy */}
        <div className={cn("lg:col-span-7", flip && "lg:order-1")}>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 border px-2.5 py-1" style={{ borderColor: color, color }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              {project.status}
            </span>
            <span style={{ color: "var(--t-faint)" }}>{project.type}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {project.name}
          </h3>
          <div className="mt-1 font-display text-lg" style={{ color: "#536DFF" }}>
            {project.tagline}
          </div>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="chip">+{project.technologies.length - 5}</span>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={`/projects/${project.id}`}
              className="btn px-5"
              aria-label={`Read the ${project.name} case study`}
            >
              Case Study
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn px-5"
                aria-label={`${project.liveLabel ?? "Live"} — opens in a new tab`}
              >
                <Globe size={14} /> {project.liveLabel ?? "Live"}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn px-5"
                aria-label={`${project.name} repository on GitHub`}
              >
                <Github size={14} /> {project.repoLabel ?? "Repo"}
              </a>
            )}
          </div>
          {project.accessNote && (
            <p className="mt-4 max-w-lg font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]" style={{ color: "var(--t-faint)" }}>
              ⓘ {project.accessNote}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
