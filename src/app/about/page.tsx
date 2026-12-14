import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProfilePortrait from "@/components/ui/ProfilePortrait";
import Reveal from "@/components/ui/Reveal";
import { profile, education, internship, identityInterests, analyticsRoadmap, cloudRoadmap } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jay Prajapati: IT engineering student from Gujarat, React.js intern at Sparks To Ideas, transitioning into Data Analytics. Education, experience, mindset and long-term goals.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        number="01"
        label="About"
        title="The person behind the code."
        lead="An IT engineering student in Gujarat who spent the last few years shipping real software, and is now pointing the same energy at data."
        media={<ProfilePortrait variant="about" />}
      />

      {/* Introduction */}
      <section className="py-20 md:py-28" aria-label="Personal introduction">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-2xl font-medium leading-[1.3] tracking-tight text-balance md:text-[1.7rem]">
                I&apos;m Jay Prajapati, a final-stage IT engineering student who has spent the last few
                years shipping real software, and is now steering everything I learn towards data
                analytics and cloud.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-9 space-y-5 text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                <p>
                  What I enjoy building: tools that remove daily friction, a formatter that keeps
                  people&apos;s IDs off random servers, a platform that replaces a PG owner&apos;s paper
                  register, a portal that gathers a college&apos;s scattered notices into one place.
                  Small scope, finished properly.
                </p>
                <p>
                  My learning mindset is straightforward: build the real thing, break it, read the
                  error, understand it. AI tools accelerate that loop massively, but I stay the
                  engineer inside it, because the judgment of what to build and whether it actually
                  works can&apos;t be delegated.
                </p>
                <p>
                  The long game: deep data analytics skills on top of my development base, cloud
                  infrastructure knowledge to deploy and scale, and eventually my own products:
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

                <div className="border p-6" style={{ borderColor: "var(--lime-ink)", borderRadius: "var(--r-lg)" }}>
                  <div className="sec-label mb-4" style={{ color: "var(--lime-ink)" }}>Internship: professional experience</div>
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

                <div className="border p-6" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
                  <div className="sec-label mb-4">Analytics roadmap: current direction</div>
                  <div className="flex flex-wrap gap-2">
                    {analyticsRoadmap.map((r, i) => (
                      <span key={r} className="chip">
                        <span style={{ color: "#536DFF" }}>{String(i + 1).padStart(2, "0")}</span>&nbsp;{r}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
                    Status: Excel, SQL, Python & Power BI at basic introductory understanding,
                    the structured roadmap is ahead, not behind me.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mindset & entrepreneurship */}
      <section className="border-y rule py-20 md:py-28" aria-label="Engineering mindset and entrepreneurship">
        <div className="shell">
          <div className="mb-10 flex items-center gap-4">
            <span className="sec-label"><b>[02]</b></span>
            <span className="h-px flex-1" style={{ background: "var(--line)" }} />
            <span className="sec-label">Mindset & Goals</span>
          </div>
          <div className="grid gap-10 lg:grid-cols-3">
            <Reveal>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#536DFF" }}>MINDSET</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">Build, break, understand</h3>
                <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  I learn by shipping. Every project on this site started as a real problem: mine or
                  someone else&apos;s, and every one of them taught me more than any tutorial could.
                  AI tools speed up the loop; understanding the output is still my job.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "var(--lime-ink)" }}>ENTREPRENEURSHIP</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">Products, not just code</h3>
                <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  I&apos;m drawn to SaaS, AI automation and affordable technology products: tools a
                  small business owner in Gujarat could actually use. ChooseReview, ChooseBed and
                  AuraTools are all attempts at that: real problems turned into software.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "#FF765E" }}>TRANSITION</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">Development → Data</h3>
                <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  Building software taught me how data moves through systems. Now I want to understand
                  what that data means: Excel, SQL, Python, Power BI, then EDA and statistics on real
                  datasets. The development experience isn&apos;t being left behind; it&apos;s the
                  foundation.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-12 border p-6" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
              <div className="sec-label mb-4">Cloud exploration: secondary interest</div>
              <div className="flex flex-wrap gap-2">
                {cloudRoadmap.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
                Exploration area, not professional experience.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <Link href="/journey" className="btn px-6">
                See the full journey <ArrowUpRight size={13} />
              </Link>
              <Link href="/projects" className="btn px-6">
                Browse the work <ArrowUpRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
