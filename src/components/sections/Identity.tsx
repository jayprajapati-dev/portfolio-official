"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { identityInterests } from "@/data/profile";

export default function Identity() {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % identityInterests.length), 2200);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <section id="identity" className="relative py-24 md:py-36" aria-label="Personal identity">
      <div className="shell">
        <SectionHeading number="01" title="Who is Jay?" kicker="Identity" />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Oversized editorial statement */}
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-display text-2xl font-medium leading-[1.25] tracking-tight text-balance sm:text-3xl md:text-[2.6rem] md:leading-[1.18]">
                I&apos;m an IT student from Gujarat who fell in love with
                <span className="mx-2 inline-block border-b-2 border-lime pb-0.5" style={{ borderColor: "#C8F36A" }}>
                  building software
                </span>
                — then looked at all that data moving through it and got curious about
                <span className="mx-2 inline-block border-b-2 pb-0.5" style={{ borderColor: "#536DFF" }}>
                  what it means.
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 max-w-xl space-y-5 text-base leading-relaxed" style={{ color: "var(--t-muted)" }}>
                <p>
                  I started with a Diploma in Information Technology at Government Polytechnic Palanpur,
                  finished it with an 8.14 CGPA, and carried that momentum into a B.E. at VSITR Kadi.
                  In between, I spent a summer as a React.js intern at Sparks To Ideas — my first taste
                  of shipping real software with a team.
                </p>
                <p>
                  Along the way I built products: a review-generation SaaS, a privacy-first document
                  formatter, a PG management platform. I build heavily with AI tools — not as a shortcut,
                  but as a workflow I&apos;ve learned to direct, prompt and verify.
                </p>
                <p>
                  Now I&apos;m steering towards data analytics — because the questions I most want to
                  answer live in the data, not just the interface.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Rotating interest word block */}
          <div className="lg:col-span-4">
            <div
              className="border p-6 md:p-8"
              style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}
            >
              <div className="sec-label mb-6">Currently orbiting</div>
              <div className="flex h-28 items-center overflow-hidden" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={identityInterests[idx]}
                    initial={reduced ? undefined : { y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? undefined : { y: -40, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl font-semibold tracking-tight md:text-4xl"
                  >
                    {identityInterests[idx]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                {identityInterests.map((name, i) => (
                  <span
                    key={name}
                    className="h-1 flex-1 rounded-full transition-colors duration-300"
                    style={{ background: i === idx ? "#C8F36A" : "var(--line-strong)" }}
                  />
                ))}
              </div>
              <div className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em]" style={{ color: "var(--t-faint)" }}>
                Developer → data-curious.
                <br />
                The transition is the story.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
