"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="relative overflow-hidden py-24 md:py-32" aria-label="Contact call to action">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(560px 360px at 82% 20%, color-mix(in srgb, #C8F36A 10%, transparent), transparent 70%), radial-gradient(560px 360px at 12% 80%, color-mix(in srgb, #536DFF 8%, transparent), transparent 70%)",
        }}
      />
      <div className="shell relative z-10 text-center">
        <Reveal>
          <div className="mx-auto mb-6 inline-flex items-center gap-4">
            <span className="sec-label">
              <b>[07]</b>
            </span>
            <span className="h-px w-16" style={{ background: "var(--line)" }} />
            <span className="sec-label">Next step</span>
          </div>
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tightest sm:text-5xl text-balance">
            Have something interesting
            <span style={{ color: "var(--lime-ink)" }}> to build?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            An internship, a junior analytics role, a collaboration or just a good idea —
            my inbox is open and I reply in person.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <Magnetic>
              <Link href="/contact" className="btn btn-primary px-7 py-3.5">
                Contact Me <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-[12px] tracking-[0.06em] underline-offset-4 hover:underline"
              style={{ color: "var(--t-muted)" }}
            >
              {profile.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
