"use client";

import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/** Per-project bespoke visual composition (pure SVG, no fake screenshots). */
export default function ProjectVisual({ kind, className }: { kind: Project["visual"]; className?: string }) {
  const stroke = "var(--line-strong)";
  switch (kind) {
    case "qr":
      return (
        <div className={cn("relative overflow-hidden", className)} aria-hidden="true">
          <svg viewBox="0 0 200 200" className="h-full w-full p-8">
            {Array.from({ length: 8 }).map((_, r) =>
              Array.from({ length: 8 }).map((_, c) => {
                if ((r * 8 + c) % 7 > 4) return null;
                if ((r < 2 && c < 2) || (r < 2 && c > 5) || (r > 5 && c < 2)) return null;
                return <rect key={`${r}-${c}`} x={c * 24 + 4} y={r * 24 + 4} width="16" height="16" fill="currentColor" opacity="0.75" />;
              })
            )}
            <rect x="4" y="4" width="42" height="42" fill="none" stroke="#C8F36A" strokeWidth="3" />
            <rect x="156" y="4" width="40" height="40" fill="none" stroke="#C8F36A" strokeWidth="3" />
            <rect x="4" y="156" width="40" height="40" fill="none" stroke="#C8F36A" strokeWidth="3" />
            <line x1="70" y1="100" x2="130" y2="100" stroke="#536DFF" strokeWidth="2" />
            <circle cx="100" cy="100" r="14" fill="none" stroke="#536DFF" strokeWidth="2" />
          </svg>
          <div className="absolute inset-0 tech-grid opacity-60" />
        </div>
      );
    case "privacy":
      return (
        <div className={cn("relative flex items-center justify-center overflow-hidden", className)} aria-hidden="true">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <path d="M100 30 L160 60 V110 C160 145 130 165 100 172 C70 165 40 145 40 110 V60 Z" fill="none" stroke="#C8F36A" strokeWidth="2.5" />
            <path d="M100 55 L138 78 V112 C138 136 118 152 100 158 C82 152 62 136 62 112 V78 Z" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
            <path d="M85 100 L96 112 L118 88" stroke="#536DFF" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="100" cy="100" r="64" fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 8" />
          </svg>
          <span className="absolute font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: "var(--t-faint)" }}>
            zero-upload
          </span>
        </div>
      );
    case "property":
      return (
        <div
          className={cn("relative overflow-hidden tech-grid-fine p-6", className)}
          style={{ background: "color-mix(in srgb, #134E4A 8%, transparent)" }}
          aria-hidden="true"
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-1.5" style={{ color: "#134E4A" }}>
              <span className="h-2 w-2 rounded-full" style={{ background: "#134E4A" }} />
              PG &amp; Hostel · Bed &amp; Ledger Map
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: "#D97706" }}>
              <span className="h-2 w-2 rounded-full" style={{ background: "#F59E0B" }} />
              Completed
            </span>
          </div>
          <div className="grid h-[calc(100%-3.2rem)] grid-cols-4 grid-rows-3 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => {
              const occupied = [0, 1, 2, 4, 5, 8, 9].includes(i);
              const settling = [3, 7].includes(i);
              return (
                <div
                  key={i}
                  className="border transition-colors"
                  style={{
                    borderColor: settling ? "#F59E0B" : occupied ? "#134E4A" : "var(--line-strong)",
                    background: settling
                      ? "color-mix(in srgb, #F59E0B 24%, transparent)"
                      : occupied
                        ? "color-mix(in srgb, #134E4A 28%, transparent)"
                        : "color-mix(in srgb, #FAF9F6 45%, transparent)",
                  }}
                />
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
            <span style={{ color: "#134E4A" }}>7 occupied · 2 settling</span>
            <span style={{ color: "var(--t-faint)" }}>#134E4A · #FAF9F6 · #F59E0B</span>
          </div>
        </div>
      );
    case "academic":
      return (
        <div className={cn("relative overflow-hidden tech-grid-fine p-6", className)} aria-hidden="true">
          <div className="space-y-2">
            {["BRANCH › SEM 03", "SUBJECT › DBMS", "TASK › ASSIGNMENT 02", "NOTICE › EXAM FORMS"].map((row, i) => (
              <div key={row} className="flex items-center gap-3 border px-3 py-2" style={{ borderColor: "var(--line-strong)" }}>
                <span className="font-mono text-[9px]" style={{ color: i === 3 ? "#FF765E" : "#536DFF" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em]" style={{ color: "var(--t-muted)" }}>
                  {row}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case "tools":
      return (
        <div className={cn("relative overflow-hidden tech-grid-fine p-6", className)} aria-hidden="true">
          <div className="space-y-2">
            {[
              { row: ["PDF", "IMG", "TXT", "DEV"], accent: "#536DFF" },
              { row: ["CALC", "SEO", "AI-IMG", "AI-VID"], accent: "#C8F36A" },
              { row: ["PROMPT", "SOCIAL", "FILE", "GEN"], accent: "#FF765E" },
            ].map(({ row, accent }) => (
              <div key={row[0]} className="grid grid-cols-4 gap-1.5">
                {row.map((t) => (
                  <div key={t} className="border px-1.5 py-1.5 text-center" style={{ borderColor: "var(--line-strong)" }}>
                    <span className="font-mono text-[8px] tracking-[0.1em]" style={{ color: accent }}>
                      {t}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
            <span style={{ color: "#C8F36A" }}>274+ tools</span>
            <span style={{ color: "var(--t-faint)" }}>13 categories · client-side</span>
          </div>
        </div>
      );
    case "desktop":
    default:
      return (
        <div className={cn("relative flex items-center justify-center overflow-hidden", className)} aria-hidden="true">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <rect x="40" y="30" width="120" height="84" rx="4" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
            <rect x="52" y="44" width="48" height="10" fill="#536DFF" opacity="0.7" />
            <rect x="52" y="62" width="82" height="4" fill="var(--line-strong)" />
            <rect x="52" y="72" width="70" height="4" fill="var(--line-strong)" />
            <rect x="52" y="84" width="56" height="4" fill="var(--line-strong)" />
            <rect x="96" y="130" width="8" height="20" fill="var(--line-strong)" />
            <rect x="82" y="150" width="36" height="6" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
            <circle cx="160" cy="44" r="12" fill="none" stroke="#C8F36A" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        </div>
      );
  }
}
