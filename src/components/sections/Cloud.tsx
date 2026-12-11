"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cloudLayers } from "@/data/analytics";
import { cloudRoadmap } from "@/data/profile";

const LAYER_ACCENT = ["#536DFF", "#C8F36A", "#FF765E", "#536DFF"];

export default function Cloud() {
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="cloud" className="relative border-y rule py-24 md:py-36" aria-label="Cloud exploration">
      <div className="shell">
        <SectionHeading number="02" title="Cloud exploration" kicker="Learning area" />

        <Reveal>
          <p className="mb-12 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            I haven&apos;t worked as a cloud engineer — this is me learning how modern infrastructure fits
            together, one layer at a time. Click a layer to explore the concepts I&apos;m studying.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* architecture stack */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              {cloudLayers.map((layer, i) => {
                const accent = LAYER_ACCENT[i % LAYER_ACCENT.length];
                const isActive = active === layer.id;
                return (
                  <Reveal key={layer.id} delay={i * 0.08}>
                    <button
                      onClick={() => setActive(isActive ? null : layer.id)}
                      aria-expanded={isActive}
                      className="w-full text-left"
                    >
                      <motion.div
                        whileHover={reduced ? undefined : { x: 6 }}
                        className="relative border p-5 transition-colors duration-300"
                        style={{
                          borderColor: isActive ? accent : "var(--line)",
                          borderRadius: "var(--r-md)",
                          background: "var(--surface-raised)",
                        }}
                      >
                        {/* animated vertical rail */}
                        {i < cloudLayers.length - 1 && (
                          <motion.span
                            aria-hidden="true"
                            className="absolute left-6 bottom-[-12px] h-3 w-px"
                            style={{ background: "var(--line-strong)" }}
                            initial={reduced ? false : { scaleY: 0 }}
                            whileInView={reduced ? undefined : { scaleY: 1 }}
                            viewport={{ once: true }}
                          />
                        )}
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: accent }}>
                              L{i + 1}
                            </span>
                            <span className="font-display text-lg font-semibold tracking-tight">{layer.name}</span>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--t-faint)" }}>
                            {layer.nodes.length} nodes
                          </span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {layer.nodes.map((n) => (
                            <span
                              key={n}
                              className="chip"
                              style={{ borderColor: isActive ? accent : undefined }}
                            >
                              {n}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal>
              <div className="mt-6 flex items-center gap-3 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: "var(--t-faint)" }}>
                  Diagram is a study reference, not a deployed system
                </span>
              </div>
            </Reveal>
          </div>

          {/* roadmap side panel */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="border p-6 md:p-8" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}>
                <div className="sec-label mb-5">Cloud learning roadmap</div>
                <ol className="space-y-3.5">
                  {cloudRoadmap.map((topic, i) => (
                    <li key={topic} className="flex items-center gap-3">
                      <span
                        className="flex h-6 w-6 items-center justify-center border font-mono text-[10px]"
                        style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-[14px]">{topic}</span>
                      <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
                        planned
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 border-t pt-5 font-mono text-[10px] leading-relaxed uppercase tracking-[0.14em]" style={{ borderColor: "var(--line)", color: "var(--t-faint)" }}>
                  Status: exploring & studying.
                  <br />
                  Not professional cloud experience.
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
