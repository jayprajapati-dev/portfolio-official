"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  title: ReactNode;
  kicker?: string;
  className?: string;
}

/** Numbered editorial section header: [01] ——— TITLE */
export default function SectionHeading({ number, title, kicker, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-16", className)}>
      <div className="flex items-center gap-4">
        <span className="sec-label">
          <b>[{number}]</b>
        </span>
        <span className="h-px flex-1" style={{ background: "var(--line)" }} />
        {kicker && (
          <span className="sec-label">{kicker}</span>
        )}
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tightest sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
