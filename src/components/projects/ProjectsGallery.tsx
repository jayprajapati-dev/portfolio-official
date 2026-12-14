"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/types";
import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/ui/Reveal";

const FILTERS: Array<ProjectStatus | "All" | "Full-Stack" | "Data Analytics" | "Student & Gov Utilities"> = [
  "All",
  "Full-Stack",
  "Data Analytics",
  "Student & Gov Utilities",
  "Completed",
];

const STATUS_COLOR: Record<string, string> = {
  Completed: "#536DFF",
};

function matchesFilter(p: (typeof projects)[number], f: (typeof FILTERS)[number]) {
  if (f === "All") return true;
  if (f === "Full-Stack") {
    return p.type.toLowerCase().includes("full-stack") || p.id === "mistakemaster";
  }
  if (f === "Data Analytics") {
    return p.type.toLowerCase().includes("data analytics");
  }
  if (f === "Student & Gov Utilities") {
    return ["pdf-filter-tool", "pastedocs", "mistakemaster", "college-portal"].includes(p.id);
  }
  return p.status === f;
}

export default function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible = projects.filter((p) => matchesFilter(p, filter));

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
                  {projects.filter((p) => matchesFilter(p, f)).length}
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
