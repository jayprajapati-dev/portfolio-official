"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { timeline } from "@/data/journey";
import { profile } from "@/data/profile";

const KIND_COLOR: Record<string, string> = {
  education: "#536DFF",
  internship: "#FF765E",
  building: "var(--lime-ink)",
  direction: "var(--lime-ink)",
};

export default function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="journey" className="relative py-16 md:py-24" aria-label="Professional journey">
      <div className="shell">

        <div className="relative" ref={lineRef}>
          {/* progress rail */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px md:left-1/2" style={{ background: "var(--line)" }} aria-hidden="true">
            <motion.div
              className="w-full origin-top"
              style={{
                scaleY: reduced ? 1 : scaleY,
                height: "100%",
                background: "linear-gradient(to bottom, #536DFF, #C8F36A)",
              }}
            />
          </div>

          <ol className="space-y-14 md:space-y-20">
            {timeline.map((entry, i) => {
              const left = i % 2 === 0;
              const color = KIND_COLOR[entry.kind];
              return (
                <li key={entry.id} className="relative">
                  {/* node */}
                  <span
                    className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 md:left-1/2 md:-translate-x-1/2"
                    style={{ borderColor: color, background: "rgb(var(--c-paper))" }}
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                  </span>

                  <div className={`pl-10 md:w-1/2 md:pl-0 ${left ? "md:pr-14" : "md:ml-auto md:pl-14"}`}>
                    <Reveal y={36}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] tracking-[0.2em]" style={{ color }}>
                          {entry.year}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--t-faint)" }}>
                          {entry.index} / {timeline.length}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                        {entry.title}
                      </h3>
                      <div className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em]" style={{ color: "var(--t-muted)" }}>
                        {entry.place}
                      </div>
                      <p className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                        {entry.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {entry.tags.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* terminal node */}
          <Reveal>
            <div className="mt-16 pl-10 md:pl-0 md:text-center">
              <div className="inline-block border px-6 py-4" style={{ borderColor: "var(--lime-ink)", borderRadius: "var(--r-md)" }}>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: "var(--t-muted)" }}>
                  Next chapter → <span style={{ color: "var(--lime-ink)" }}>Data Analytics</span> · {profile.location}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
