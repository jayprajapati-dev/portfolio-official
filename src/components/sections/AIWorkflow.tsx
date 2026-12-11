"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { aiWorkflowSteps } from "@/data/analytics";

export default function AIWorkflow() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section id="ai-workflow" className="relative py-24 md:py-36" aria-label="AI workflow">
      <div className="shell">
        <SectionHeading number="06" title="How I build with AI" kicker="Workflow" />

        <Reveal>
          <p className="mb-12 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            I&apos;m an AI-assisted developer — I direct the tools, they generate, I verify. This is the
            honest loop behind every project on this page. The skill I&apos;ve sharpened most isn&apos;t
            typing code — it&apos;s writing prompts precise enough to be worth executing, then reviewing
            what comes back like a real engineer.
          </p>
        </Reveal>

        {/* horizontal pipeline */}
        <div ref={trackRef} className="relative">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [scrollbar-width:thin] md:grid md:grid-cols-4 md:gap-4 md:overflow-visible lg:grid-cols-7" role="list">
            {aiWorkflowSteps.map((step, i) => (
              <motion.div
                key={step.id}
                role="listitem"
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative min-w-[210px] snap-start border p-5 transition-all duration-300 hover:-translate-y-1 md:min-w-0"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-md)", background: "var(--surface-raised)" }}
              >
                {/* connector */}
                {i < aiWorkflowSteps.length - 1 && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute -right-2 top-1/2 hidden h-px w-4 origin-left md:block"
                    style={{ background: "var(--line-strong)" }}
                    initial={reduced ? false : { scaleX: 0 }}
                    whileInView={reduced ? undefined : { scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.3, duration: 0.4 }}
                  />
                )}
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#536DFF" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background: i === 3 ? "#C8F36A" : "var(--t-faint)",
                      boxShadow: i === 3 ? "0 0 12px #C8F36A" : undefined,
                    }}
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">{step.label}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* the human-in-loop banner */}
          <Reveal>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-l-2 pl-4" style={{ borderColor: "#C8F36A" }}>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                <span style={{ color: "#C8F36A" }}>Human in the loop</span>
                <span style={{ color: "var(--t-faint)" }}> — every output reviewed, every bug owned by me.</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
