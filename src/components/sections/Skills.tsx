"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";
import type { SkillNode } from "@/types";

const LEVEL_STYLE: Record<string, { dot: string; label: string }> = {
  "Practical Experience": { dot: "var(--lime-ink)", label: "PRACTICAL" },
  Exposure: { dot: "#536DFF", label: "EXPOSURE" },
  "Basic Understanding": { dot: "#FF765E", label: "BASIC" },
  "Currently Learning": { dot: "#FF765E", label: "LEARNING" },
  "Want to Learn": { dot: "var(--t-faint)", label: "GOAL" },
};

function Node({ node, onSelect, active }: { node: SkillNode; onSelect: (n: SkillNode) => void; active: boolean }) {
  const style = LEVEL_STYLE[node.level];
  return (
    <button
      onClick={() => onSelect(node)}
      aria-pressed={active}
      className="group relative flex items-center gap-2.5 border px-3.5 py-2 text-left transition-all duration-300 hover:-translate-y-0.5"
      style={{
        borderColor: active ? style.dot : "var(--line-strong)",
        borderRadius: "var(--r-sm)",
        background: active ? "var(--surface-raised)" : "transparent",
      }}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: style.dot }} />
      <span className="text-[13px] font-medium">{node.name}</span>
    </button>
  );
}

export default function Skills() {
  const [selected, setSelected] = useState<SkillNode | null>(null);
  const [activeCat, setActiveCat] = useState<string>("programming");
  const [autoCycle, setAutoCycle] = useState<boolean>(true);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveCat((prev) => {
        const idx = skillCategories.findIndex((c) => c.id === prev);
        const next = (idx + 1) % skillCategories.length;
        return skillCategories[next].id;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  return (
    <section id="skills" className="relative py-16 md:py-24" aria-label="Skills constellation">
      <div className="shell">
        {/* legend */}
        <Reveal>
          <div className="mb-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--t-muted)" }}>
            {Object.entries(LEVEL_STYLE).map(([level, s]) => (
              <span key={level} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
                {level}
              </span>
            ))}
            <span style={{ color: "var(--t-faint)" }}>— no invented percentages, ever</span>
          </div>
        </Reveal>

        {/* category filter tabs */}
        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {skillCategories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={activeCat === c.id}
                onClick={() => {
                  setAutoCycle(false);
                  setActiveCat(c.id);
                  setSelected(null);
                }}
                className="border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300"
                style={{
                  borderColor: activeCat === c.id ? "#536DFF" : "var(--line-strong)",
                  color: activeCat === c.id ? "#536DFF" : "var(--t-muted)",
                  borderRadius: "var(--r-sm)",
                  background: activeCat === c.id ? "color-mix(in srgb, #536DFF 8%, transparent)" : "transparent",
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* constellation field */}
          <div className="lg:col-span-8">
            <div className="relative min-h-[260px] border p-6 tech-grid-fine" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCat}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-wrap gap-2.5"
                >
                  {skillCategories
                    .find((c) => c.id === activeCat)
                    ?.nodes.map((n) => (
                      <Node
                        key={n.id}
                        node={n}
                        onSelect={(node) => {
                          setAutoCycle(false);
                          setSelected(node);
                        }}
                        active={selected?.id === n.id}
                      />
                    ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* detail panel */}
          <div className="lg:col-span-4">
            <div
              className="sticky top-24 border p-6"
              style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}
              aria-live="polite"
            >
              {selected ? (
                <motion.div key={selected.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="sec-label mb-4">Skill detail</div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: LEVEL_STYLE[selected.level].dot }} />
                    <h3 className="font-display text-2xl font-semibold tracking-tight">{selected.name}</h3>
                  </div>
                  <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: LEVEL_STYLE[selected.level].dot }}>
                    {selected.level}
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                    {selected.usedFor}
                  </p>
                  {selected.project && (
                    <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--line)" }}>
                      <div className="sec-label mb-1.5">Seen in</div>
                      <div className="font-mono text-[12px]" style={{ color: "var(--t-body)" }}>
                        {selected.project}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (() => {
                const current = skillCategories.find((c) => c.id === activeCat);
                return current ? (
                  <motion.div key={current.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#536DFF" }}>
                        {current.short}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--t-faint)" }}>
                        {current.nodes.length} skills
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{current.name}</h3>
                    <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                      {current.description}
                    </p>
                    <div className="mt-5 border-t pt-4 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ borderColor: "var(--line)", color: "var(--t-faint)" }}>
                      Click any skill to inspect usage
                    </div>
                  </motion.div>
                ) : null;
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
