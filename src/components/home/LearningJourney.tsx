"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  Code2,
  Sparkles,
  Cloud,
  Table,
  Database,
  LineChart,
  Braces,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const LIME = "#C8F36A";
const COBALT = "#536DFF";
const CORAL = "#FF765E";

/** Data Analytics — currently learning (indeterminate bars: no level claimed). */
const currentFocus = [
  { name: "Advanced Excel", icon: Table },
  { name: "SQL", icon: Database },
  { name: "Power BI", icon: LineChart },
  { name: "Python (Pandas / NumPy)", icon: Braces },
];

/** Development foundation — real, used stack. */
const techFoundation = ["React.js", "Next.js", "Node.js", "MongoDB", "Git / GitHub"];

/** Cloud — exploring stage. */
const cloudExploring = ["AWS", "Docker", "Linux"];

function CardShell({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div
        className="group h-full border p-6 transition-all duration-300 hover:-translate-y-1 md:p-8"
        style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}
      >
        {children}
      </div>
    </Reveal>
  );
}

function CardHeader({
  icon: Icon,
  kicker,
  title,
  accent,
  badge,
}: {
  icon: LucideIcon;
  kicker: string;
  title: string;
  accent: string;
  badge?: string;
}) {
  // Lime reads faintly on the light paper theme — deepen it for small text while
  // keeping the pure brand hue for icons, borders and status dots.
  const textAccent = accent === LIME ? "color-mix(in srgb, #C8F36A 52%, #101319)" : accent;
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
      <div className="flex min-w-0 items-center gap-4">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center border"
          style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
        >
          <Icon size={17} strokeWidth={1.75} style={{ color: accent }} />
        </span>
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: textAccent }}>
            {kicker}
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight md:text-2xl">{title}</h3>
        </div>
      </div>
      {badge && (
        <span
          className="inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em]"
          style={{ borderColor: accent, color: textAccent, borderRadius: "var(--r-sm)" }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: accent }} />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          </span>
          {badge}
        </span>
      )}
    </div>
  );
}

/** Indeterminate shimmer bar — "in progress", no percentage or level claimed. */
function LearningBar({
  name,
  icon: Icon,
  animate,
  delay,
}: {
  name: string;
  icon: LucideIcon;
  animate: boolean;
  delay: number;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex min-w-0 flex-1 items-center gap-2.5 font-mono text-[11px] tracking-[0.08em] md:w-60 md:flex-none" style={{ color: "var(--t-muted)" }}>
        <Icon size={13} strokeWidth={1.75} style={{ color: COBALT }} className="shrink-0" />
        <span className="truncate">{name}</span>
      </span>
      <div
        className="relative h-1.5 w-16 shrink-0 overflow-hidden rounded-full md:w-auto md:flex-1"
        style={{ background: "color-mix(in srgb, currentColor 10%, transparent)" }}
        aria-hidden="true"
      >
        {animate ? (
          <motion.span
            className="absolute inset-y-0 w-1/3 rounded-full"
            style={{ background: `linear-gradient(90deg, transparent, ${LIME}, transparent)` }}
            initial={{ x: "-120%" }}
            animate={{ x: "320%" }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay }}
          />
        ) : (
          <span
            className="absolute inset-y-0 left-0 w-1/3 rounded-full opacity-40"
            style={{ background: `linear-gradient(90deg, transparent, ${LIME}, transparent)` }}
          />
        )}
      </div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
      style={{ borderColor: "var(--line-strong)", color: "var(--t-muted)", borderRadius: "var(--r-sm)" }}
    >
      {label}
    </span>
  );
}

export default function LearningJourney() {
  const reduced = useReducedMotion();

  return (
    <section id="learning-journey" className="relative py-24 md:py-32" aria-label="My data and tech journey">
      <div className="shell">
        <SectionHeading number="05" title="My data & tech journey" kicker="Learning · Building" />

        <Reveal>
          <p className="mb-12 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            Where I am right now — one honest snapshot: a development foundation I build with every
            day, a data analytics focus I&apos;m actively learning, AI-assisted workflows I direct,
            and cloud I&apos;m beginning to explore.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Current focus — data analytics */}
          <CardShell className="lg:col-span-7">
            <CardHeader
              icon={BarChart3}
              kicker="Current Focus"
              title="Data Analytics"
              accent={LIME}
              badge="Currently Learning / Building"
            />
            <div className="space-y-5">
              {currentFocus.map((s, i) => (
                <LearningBar
                  key={s.name}
                  name={s.name}
                  icon={s.icon}
                  animate={!reduced}
                  delay={i * 0.35}
                />
              ))}
            </div>
            <p className="mt-6 text-[12.5px] leading-relaxed" style={{ color: "var(--t-faint)" }}>
              Learning in public — real-world analytics projects come next on this roadmap.
            </p>
          </CardShell>

          {/* Tech foundation — development */}
          <CardShell className="lg:col-span-5" delay={0.08}>
            <CardHeader icon={Code2} kicker="Foundation" title="Development Stack" accent={COBALT} />
            <div className="flex flex-wrap gap-2">
              {techFoundation.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
            <p className="mt-6 text-[12.5px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
              The stack behind every project on this site — from MERN college portals to
              Next.js SaaS builds.
            </p>
          </CardShell>

          {/* AI-assisted workflow */}
          <CardShell className="lg:col-span-5" delay={0.05}>
            <CardHeader icon={Sparkles} kicker="Workflow" title="AI-Assisted" accent={CORAL} />
            <p className="text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
              I leverage AI coding agents <span style={{ color: "var(--t-body)" }}>(Cursor, Antigravity)</span>{" "}
              to architect, build, and deploy full-stack SaaS applications.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                "Detailed prompts over blind generation",
                "Every output reviewed and owned by me",
                "Agents for speed — judgement stays human",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5 font-mono text-[11px] tracking-[0.04em]" style={{ color: "var(--t-muted)" }}>
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: CORAL }} />
                  {line}
                </li>
              ))}
            </ul>
          </CardShell>

          {/* Cloud — exploring */}
          <CardShell className="lg:col-span-7" delay={0.12}>
            <CardHeader icon={Cloud} kicker="Next Horizon" title="Cloud Engineering" accent={COBALT} badge="Exploring" />
            <div className="flex flex-wrap gap-2">
              {cloudExploring.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
            <p className="mt-6 text-[12.5px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
              Starting with the fundamentals — how modern infrastructure actually works:
              compute, storage, networking and deployment for products and analytics at scale.
            </p>
          </CardShell>
        </div>
      </div>
    </section>
  );
}
