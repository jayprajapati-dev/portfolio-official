"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { education, internship, identityInterests, analyticsRoadmap } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-36" aria-label="About me">
      <div className="shell">
        <SectionHeading number="08" title="About" kicker="The person" />

        <div className="grid gap-14 lg:grid-cols-12">
          {/* editorial main column */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-xl font-medium leading-[1.35] tracking-tight text-balance md:text-2xl">
                I&apos;m Jay Prajapati — a final-stage IT engineering student in Gujarat who has spent the
                last few years shipping real software, and is now pointing the same energy at data.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-5 text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                <p>
                  What I enjoy building: tools that remove daily friction — a formatter that keeps
                  people&apos;s IDs off random servers, a platform that replaces a PG owner&apos;s paper
                  register, a portal that gathers a college&apos;s scattered notices into one place. Small
                  scope, finished properly.
                </p>
                <p>
                  My learning mindset is straightforward: build the real thing, break it, read the error,
                  understand it. AI tools accelerate that loop massively — but I stay the engineer inside
                  it, because the judgment of what to build and whether it actually works can&apos;t be
                  delegated.
                </p>
                <p>
                  The long game: deep data analytics skills on top of my development base, cloud
                  infrastructure knowledge to deploy and scale, and eventually my own products —
                  SaaS and AI-automation businesses built on affordable tools. Financial independence,
                  built with technology.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-2">
                {identityInterests.map((i) => (
                  <span key={i} className="chip">
                    {i}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* fact sheet */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="space-y-6">
                {/* education */}
                <div className="border p-6" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
                  <div className="sec-label mb-4">Education</div>
                  {education.map((e) => (
                    <div key={e.degree} className="mb-4 last:mb-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[15px] font-semibold">{e.degree}</h3>
                        <span
                          className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em]"
                          style={{ color: e.status === "Pursuing" ? "#FF765E" : "#536DFF" }}
                        >
                          {e.status}
                        </span>
                      </div>
                      <div className="mt-1 text-[13px]" style={{ color: "var(--t-muted)" }}>{e.institution}</div>
                      <div className="mt-1 font-mono text-[11px]" style={{ color: "var(--t-faint)" }}>{e.period}</div>
                      <p className="mt-2 text-[13px] leading-relaxed" style={{ color: "var(--t-muted)" }}>{e.detail}</p>
                    </div>
                  ))}
                </div>

                {/* internship */}
                <div className="border p-6" style={{ borderColor: "#C8F36A", borderRadius: "var(--r-lg)" }}>
                  <div className="sec-label mb-4" style={{ color: "#C8F36A" }}>Internship — the one that&apos;s real</div>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-lg font-semibold">{internship.role}</h3>
                    <span className="font-mono text-[11px]" style={{ color: "var(--t-faint)" }}>{internship.period}</span>
                  </div>
                  <div className="mt-1 text-[13px]" style={{ color: "var(--t-muted)" }}>{internship.company}</div>
                  <ul className="mt-4 space-y-2">
                    {internship.focus.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "#C8F36A" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* roadmap mini */}
                <div className="border p-6" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
                  <div className="sec-label mb-4">Analytics roadmap — in progress</div>
                  <div className="flex flex-wrap gap-2">
                    {analyticsRoadmap.map((r, i) => (
                      <span key={r} className="chip">
                        <span style={{ color: "#536DFF" }}>{String(i + 1).padStart(2, "0")}</span>&nbsp;{r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
