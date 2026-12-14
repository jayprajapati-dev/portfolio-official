import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Journey from "@/components/sections/Journey";
import Cloud from "@/components/sections/Cloud";
import Reveal from "@/components/ui/Reveal";
import { analyticsRoadmap, cloudRoadmap } from "@/data/profile";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Jay Prajapati's learning and career journey: diploma at Government Polytechnic Palanpur, React.js internship, B.E. IT, product building, and the transition towards Data Analytics and Cloud.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <>
      <PageHero
        number="04"
        label="Journey"
        title="Learning & career path."
        lead="From a diploma in Palanpur through a React internship and product building: to a deliberate turn towards data analytics and cloud engineering."
      />
      <Journey />
      <Cloud />

      {/* future roadmap */}
      <section className="border-t rule py-20 md:py-28" aria-label="Future roadmap">
        <div className="shell">
          <div className="mb-12 flex items-center gap-4">
            <span className="sec-label"><b>[03]</b></span>
            <span className="h-px flex-1" style={{ background: "var(--line)" }} />
            <span className="sec-label">Future Roadmap</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="h-full border p-6 md:p-8" style={{ borderColor: "var(--lime-ink)", borderRadius: "var(--r-lg)" }}>
                <div className="flex items-center justify-between">
                  <div className="sec-label" style={{ color: "var(--lime-ink)" }}>Primary direction</div>
                  <span className="chip">In progress</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">Data Analytics</h3>
                <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  Current truth: Excel, SQL, Python and Power BI at basic introductory understanding.
                  The structured roadmap below is the direction, not a completed curriculum. No
                  finished courses or certificates claimed yet.
                </p>
                <ol className="mt-6 space-y-3">
                  {analyticsRoadmap.map((r, i) => (
                    <li key={r} className="flex items-center gap-3 border-b pb-3 last:border-b-0" style={{ borderColor: "var(--line)" }}>
                      <span
                        className="flex h-6 w-6 items-center justify-center border font-mono text-[10px]"
                        style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-[14px]">{r}</span>
                      <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: i < 4 ? "#FF765E" : "var(--t-faint)" }}>
                        {i < 4 ? "getting started" : "planned"}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="h-full border p-6 md:p-8" style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)" }}>
                <div className="flex items-center justify-between">
                  <div className="sec-label">Secondary exploration</div>
                  <span className="chip">Exploring</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">Cloud Engineering</h3>
                <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  Understanding how modern infrastructure works so analytics and products can be
                  deployed and scaled: AWS, Linux, Docker, networking. Exploration, not professional
                  experience.
                </p>
                <ol className="mt-6 space-y-3">
                  {cloudRoadmap.map((c, i) => (
                    <li key={c} className="flex items-center gap-3 border-b pb-3 last:border-b-0" style={{ borderColor: "var(--line)" }}>
                      <span
                        className="flex h-6 w-6 items-center justify-center border font-mono text-[10px]"
                        style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-[14px]">{c}</span>
                      <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
                        planned
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-12 flex flex-wrap gap-5">
              <Link href="/skills" className="btn px-6">
                See the skills map <ArrowUpRight size={13} />
              </Link>
              <Link href="/contact" className="btn px-6">
                Talk about opportunities <ArrowUpRight size={13} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
