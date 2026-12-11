import Reveal from "@/components/ui/Reveal";

interface PageHeroProps {
  label: string;
  number: string;
  title: string;
  lead: string;
}

/** Consistent editorial page header for sub-pages. */
export default function PageHero({ label, number, title, lead }: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b rule tech-grid pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="sec-label">
              <b>[{number}]</b>
            </span>
            <span className="h-px w-16" style={{ background: "var(--line-strong)" }} />
            <span className="sec-label">{label}</span>
          </div>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-tightest sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed md:text-base" style={{ color: "var(--t-muted)" }}>
            {lead}
          </p>
        </Reveal>
      </div>
    </header>
  );
}
