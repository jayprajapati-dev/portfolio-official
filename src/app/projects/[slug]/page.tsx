import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectVisual from "@/components/projects/ProjectVisual";
import ProjectScreenshots from "@/components/projects/ProjectScreenshots";
import Reveal from "@/components/ui/Reveal";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} | Case Study`,
    description: `${project.tagline}. ${project.description}`,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${project.name} · Jay Prajapati`,
      description: project.description,
      type: "article",
      ...(project.screenshots?.[0]
        ? {
            images: [
              {
                url: project.screenshots[0].src,
                width: project.screenshots[0].width,
                height: project.screenshots[0].height,
                alt: project.screenshots[0].alt,
              },
            ],
          }
        : {}),
    },
  };
}

const STATUS_COLOR: Record<string, string> = {
  Ongoing: "var(--lime-ink)",
  "In Development": "#D97706",
  Completed: "#536DFF",
  Experiment: "#FF765E",
  Concept: "var(--t-faint)",
};

function Field({ number, label, children }: { number: string; label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="grid gap-3 border-t pt-7 md:grid-cols-12" style={{ borderColor: "var(--line)" }}>
        <div className="md:col-span-3">
          <span className="sec-label">
            <b style={{ color: "#536DFF" }}>{number}</b> {label}
          </span>
        </div>
        <div className="md:col-span-9 text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
          {children}
        </div>
      </div>
    </Reveal>
  );
}

export default async function ProjectCaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.id === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const color = STATUS_COLOR[project.status];
  const cs = project.caseStudy;

  return (
    <article className="pt-24 md:pt-28">
      {/* header */}
      <header className="shell pb-12">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
            style={{ color: "var(--t-muted)" }}
          >
            <ArrowLeft size={13} /> Back to Projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 border px-2.5 py-1" style={{ borderColor: color, color }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
              {project.status}
            </span>
            <span style={{ color: "var(--t-faint)" }}>{project.type}</span>
            <span style={{ color: "var(--t-faint)" }}>Case Study {project.index}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tightest sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
          <div className="mt-2 font-display text-xl" style={{ color: "#536DFF" }}>
            {project.tagline}
          </div>
        </Reveal>
      </header>

      {/* visual / screenshot slot */}
      {project.screenshots?.length ? (
        <div className="shell pb-6">
          <ProjectScreenshots shots={project.screenshots} />
        </div>
      ) : (
        <div className="shell">
          <Reveal>
            <div
              className="border"
              style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}
            >
              <ProjectVisual kind={project.visual} className="aspect-[21/9] max-h-[420px] w-full" />
            </div>
            {/* no real screenshot on file yet — a stylised composition is shown and labelled as such */}
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--t-faint)" }}>
              Stylised visual composition, a real product screenshot will replace this once captured.
            </p>
          </Reveal>
        </div>
      )}

      {/* meta bar */}
      <div className="shell mt-10">
        <Reveal>
          <div className="flex flex-wrap gap-x-10 gap-y-6 border-y py-6" style={{ borderColor: "var(--line)" }}>
            <div>
              <div className="sec-label mb-2">Role</div>
              <div className="max-w-xs text-[13px]" style={{ color: "var(--t-muted)" }}>{project.contribution}</div>
            </div>
            <div>
              <div className="sec-label mb-2">Stack</div>
              <div className="flex max-w-md flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="sec-label mb-2">Links</div>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-lime px-4 py-2.5">
                    <Globe size={13} /> {project.liveLabel ?? "Live"}
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn px-4 py-2.5">
                    <Github size={13} /> {project.repoLabel ?? "Repository"}
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {!project.repoUrl && !project.liveUrl && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--t-faint)" }}>
                    No public repository
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
        {project.accessNote && (
          <Reveal>
            <div className="mt-4 border p-4 font-mono text-[11px] leading-relaxed tracking-[0.04em]" style={{ borderColor: "#FF765E", borderRadius: "var(--r-md)" }}>
              <span style={{ color: "#FF765E" }}>ACCESS NOTE</span>
              <span style={{ color: "var(--t-muted)" }}>: {project.accessNote}</span>
            </div>
          </Reveal>
        )}
      </div>

      {/* case study body */}
      <div className="shell mt-14 space-y-7 pb-16">
        <Field number="01" label="Introduction">{cs.introduction}</Field>
        <Field number="02" label="Problem">{cs.problem}</Field>
        <Field number="03" label="Objective">{cs.objective}</Field>
        <Field number="04" label="My Approach">{cs.approach}</Field>
        <Reveal>
          <div className="grid gap-3 border-t pt-7 md:grid-cols-12" style={{ borderColor: "var(--line)" }}>
            <div className="md:col-span-3">
              <span className="sec-label">
                <b style={{ color: "#536DFF" }}>05</b> Key Features
              </span>
            </div>
            <ul className="md:col-span-9 space-y-2.5">
              {cs.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "#C8F36A" }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Field number="06" label="Challenges">{cs.challenges}</Field>
        <Field number="07" label="Lessons Learned">{cs.lessons}</Field>
        <Field number="08" label="Current Status">{cs.statusNote}</Field>
      </div>

      {/* prev / next */}
      <nav className="border-t rule" aria-label="Project navigation">
        <div className="shell grid md:grid-cols-2">
          <Link
            href={`/projects/${prev.id}`}
            className="group flex items-center gap-4 border-b py-8 transition-colors md:border-b-0 md:border-r md:pr-10"
            style={{ borderColor: "var(--line)" }}
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" style={{ color: "#536DFF" }} />
            <span>
              <span className="sec-label block">Previous project</span>
              <span className="mt-1 block font-display text-xl font-semibold tracking-tight">{prev.name}</span>
            </span>
          </Link>
          <Link
            href={`/projects/${next.id}`}
            className="group flex items-center justify-end gap-4 py-8 text-right"
          >
            <span>
              <span className="sec-label block">Next project</span>
              <span className="mt-1 block font-display text-xl font-semibold tracking-tight">{next.name}</span>
            </span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" style={{ color: "var(--lime-ink)" }} />
          </Link>
        </div>
      </nav>
    </article>
  );
}
