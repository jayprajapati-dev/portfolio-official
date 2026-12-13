"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const LEVEL_DOT: Record<string, string> = {
  "Practical Experience": "#C8F36A",
  Exposure: "#536DFF",
  "Basic Understanding": "#FF765E",
  "Currently Learning": "#FF765E",
  "Want to Learn": "var(--t-faint)",
};

export default function SkillsOverview() {
  return (
    <section id="skills-preview" className="relative py-24 md:py-32" aria-label="Skills overview">
      <div className="shell">
        <SectionHeading number="03" title="Technology constellation" kicker="Snapshot" />

        <Reveal>
          <p className="mb-12 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            Seven honest categories — from daily-driver skills to goals on the analytics roadmap.
            The full constellation with per-node detail lives on the Skills page.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <Link
                href="/skills"
                className="group block h-full border p-5 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-md)", background: "var(--surface-raised)" }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#536DFF" }}>
                    {c.short}
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: "var(--t-faint)" }}>
                    {c.nodes.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">{c.name}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.nodes.slice(0, 4).map((n) => (
                    <span key={n.id} className="inline-flex items-center gap-1.5 font-mono text-[10px]" style={{ color: "var(--t-muted)" }}>
                      <span className="h-1 w-1 rounded-full" style={{ background: LEVEL_DOT[n.level] }} />
                      {n.name}
                    </span>
                  ))}
                  {c.nodes.length > 4 && (
                    <span className="font-mono text-[10px]" style={{ color: "var(--t-faint)" }}>
                      +{c.nodes.length - 4}
                    </span>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] opacity-0 transition-opacity group-hover:opacity-100" style={{ color: "var(--lime-ink)" }}>
                  Explore <ArrowUpRight size={11} />
                </span>
              </Link>
            </Reveal>
          ))}

          {/* CTA tile completes the grid */}
          <Reveal delay={0.42}>
            <Link
              href="/skills"
              className="group flex h-full flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: "var(--lime-ink)", borderRadius: "var(--r-md)", background: "color-mix(in srgb, #C8F36A 6%, transparent)" }}
            >
              <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "var(--lime-ink)" }}>
                FULL MAP
              </span>
              <span className="mt-6 font-display text-lg font-semibold leading-snug tracking-tight">
                Explore every node —
                <br />
                what I used it for, and where.
              </span>
              <ArrowUpRight size={20} className="mt-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: "var(--lime-ink)" }} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
