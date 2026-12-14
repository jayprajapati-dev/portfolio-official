"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/types";
import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/ui/Reveal";

const FILTERS: Array<ProjectStatus | "All"> = ["All", "In Development", "Ongoing", "Completed"];

const STATUS_COLOR: Record<string, string> = {
  Ongoing: "var(--lime-ink)",
  "In Development": "#D97706",
  Completed: "#536DFF",
};

export default function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section className="py-16 md:py-24" aria-label="All projects">
      <div className="shell">
        {/* filters */}
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by status">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className="border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300"
                style={{
                  borderColor: filter === f ? "#536DFF" : "var(--line-strong)",
                  color: filter === f ? "#536DFF" : "var(--t-muted)",
                  borderRadius: "var(--r-sm)",
                  background: filter === f ? "color-mix(in srgb, #536DFF 8%, transparent)" : "transparent",
                }}
              >
                {f}
                <span className="ml-2" style={{ color: "var(--t-faint)" }}>
                  {f === "All" ? projects.length : projects.filter((p) => p.status === f).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--t-muted)" }}>
            {Object.entries(STATUS_COLOR).map(([s, c]) => (
              <span key={s} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
                {s}
              </span>
            ))}
            <span style={{ color: "var(--t-faint)" }}>— statuses stated honestly, no inflated claims</span>
          </div>
        </Reveal>

        {visible.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm" style={{ color: "var(--t-faint)" }}>
            No projects with this status.
          </p>
        ) : (
          <div className="space-y-20 md:space-y-28">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} flip={i % 2 === 1} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
