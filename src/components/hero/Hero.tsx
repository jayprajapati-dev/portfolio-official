"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import OrbitalHero from "@/components/three/OrbitalHero";
import SplitText from "@/components/ui/SplitText";
import Magnetic from "@/components/ui/Magnetic";
import ProfilePortrait from "@/components/ui/ProfilePortrait";
import { profile } from "@/data/profile";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden tech-grid"
      aria-label="Introduction"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 md:z-0" aria-hidden="true">
        <OrbitalHero className="absolute right-[-8%] top-[0%] h-[62%] w-[52%] opacity-10 md:right-[-4%] md:top-[4%] md:h-[110%] md:w-[54%] md:opacity-40 lg:w-[46%]" />
      </div>

      <div className="shell relative z-10 grid gap-6 pt-24 pb-16 md:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)] lg:items-center lg:gap-10 lg:py-24 xl:gap-16">
        <div className="lg:col-start-2 lg:row-start-1 lg:w-full lg:max-w-[19rem] lg:justify-self-end">
          <ProfilePortrait variant="hero" />
        </div>
        <div className="min-w-0 max-w-3xl lg:col-start-1 lg:row-start-1">
          {/* availability label */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: "#C8F36A" }}
              />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "#C8F36A" }} />
            </span>
            <span className="font-mono text-[10px] uppercase leading-[1.7] tracking-[0.18em] md:text-[11px] md:tracking-[0.24em]" style={{ color: "var(--t-muted)" }}>
              {profile.available}
            </span>
          </motion.div>

          <SplitText
            as="h1"
            text="Building beyond"
            className="font-display font-bold leading-[0.95] tracking-tightest text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[clamp(4.75rem,8vw,6.8rem)]"
            delay={0.25}
            stagger={0.09}
          />
          <SplitText
            as="h2"
            text="the ordinary."
            className="font-display font-bold leading-[0.95] tracking-tightest text-[13.5vw] sm:text-7xl md:text-8xl lg:text-[clamp(4.75rem,8vw,6.8rem)]"
            delay={0.45}
            stagger={0.09}
            wordClassName=""
          />

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-7 max-w-md text-balance text-base leading-relaxed md:text-lg"
            style={{ color: "var(--t-muted)" }}
          >
            {profile.supportingMessage}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="max-w-[26rem] py-1 pr-2 font-mono text-[10px] uppercase leading-[1.8] tracking-[0.18em] md:text-[12px] md:tracking-[0.2em]"
            style={{ color: "#536DFF" }}
          >
            {profile.role}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4"
          >
            <Magnetic>
              <Link href="/projects" className="btn btn-primary px-7 py-3.5">
                View My Work
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/contact" className="btn px-7 py-3.5">
                Contact Me
              </Link>
            </Magnetic>

            {/* Social icons: below the buttons and centered on mobile,
                inline beside them from md up. Solid raised surface so they
                never get lost in the background. */}
            <div className="order-last flex w-full items-center justify-center gap-3 md:order-none md:ml-1 md:w-auto md:justify-start">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)", background: "var(--surface-raised)" }}
              >
                <Github size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)", background: "var(--surface-raised)" }}
              >
                <Linkedin size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-14 flex items-center gap-4"
          >
            <a
              href="#identity"
              aria-label="Scroll to identity section"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "var(--t-faint)" }}
            >
              <motion.span
                animate={reduced ? undefined : { y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="inline-block"
              >
                <ArrowDown size={13} />
              </motion.span>
              Scroll
            </a>
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors"
              style={{ color: "var(--t-muted)" }}
            >
              About me
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--lime-ink)" }} />
            </Link>
            <span className="hidden h-px w-24 sm:block" style={{ background: "var(--line)" }} />
          </motion.div>
        </div>
      </div>

      {/* technical corner marks */}
      <div className="pointer-events-none absolute bottom-6 right-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] md:block" style={{ color: "var(--t-faint)" }}>
        Gujarat · IN · 23.2°N
      </div>
    </section>
  );
}
