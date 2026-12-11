"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { timeline } from "@/data/journey";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function JourneyPreview() {
  const milestones = timeline.filter(({ id }) => ["diploma", "internship", "be"].includes(id));

  return (
    <section id="journey-preview" className="relative border-y rule py-24 md:py-32" aria-label="Journey preview">
      <div className="shell">
        <SectionHeading number="04" title="The journey" kicker="2023 → Now" />

        <Reveal>
          <p className="mb-12 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            From a diploma in Palanpur to shipping products and turning towards data.
            The complete timeline and future roadmap live on the Journey page.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {milestones.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.08}>
              <div
                className="relative h-full border p-6"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-md)", background: "var(--surface-raised)" }}
              >
                <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#536DFF" }}>
                  {m.year}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight">
                  {m.title}
                </h3>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
                  {m.place}
                </div>
                <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  {m.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex justify-center">
            <Link href="/journey" className="btn px-7 py-3.5">
              Full Journey & Roadmap <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
