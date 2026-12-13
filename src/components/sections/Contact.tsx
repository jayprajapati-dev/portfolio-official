"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const copyEmail = async () => {
    if (!profile.email) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      // legacy fallback for permission-denied contexts
      try {
        const ta = document.createElement("textarea");
        ta.value = profile.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    setCopied(ok);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t py-24 md:py-36"
      aria-label="Contact"
    >
      {/* subtle closing glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(560px 360px at 82% 24%, color-mix(in srgb, #C8F36A 12%, transparent), transparent 70%), radial-gradient(560px 360px at 12% 84%, color-mix(in srgb, #536DFF 10%, transparent), transparent 70%)",
        }}
      />

      <div className="shell relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="sec-label">
            <b>[09]</b>
          </span>
          <span className="h-px flex-1" style={{ background: "var(--line)" }} />
          <span className="sec-label">Contact</span>
        </div>

        <Reveal>
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tightest sm:text-6xl lg:text-7xl text-balance">
            Have something
            <br />
            interesting
            <span style={{ color: "var(--lime-ink)" }}> to build?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            An internship, a junior analytics role, a collaboration or just a good idea —
            my inbox is open and I reply in person, not with a bot.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn btn-lime px-7 py-3.5">
                <Mail size={15} /> Email Me
              </a>
            </Magnetic>

            <button onClick={copyEmail} className="btn px-5 py-3.5" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={reduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -4 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check size={14} style={{ color: "var(--lime-ink)" }} /> Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={reduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -4 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy size={14} /> {profile.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center border transition-colors hover:border-lime"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
              >
                <Github size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center border transition-colors hover:border-lime"
                style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </Reveal>

        {/* memorable closing line */}
        <Reveal delay={0.4}>
          <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t pt-8" style={{ borderColor: "var(--line)" }}>
            <motion.div
              aria-hidden="true"
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={reduced ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-1 w-24 origin-left rounded-full"
              style={{ background: "linear-gradient(to right, #536DFF, #C8F36A)" }}
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--t-faint)" }}>
              {profile.supportingMessage}
            </p>
            <span className="font-display text-2xl font-semibold tracking-tightest">
              — Jay<ArrowUpRight size={18} className="ml-1 inline" style={{ color: "var(--lime-ink)" }} />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
