"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { ProjectScreenshot } from "@/types";
import Reveal from "@/components/ui/Reveal";

interface ProjectScreenshotsProps {
  shots: ProjectScreenshot[];
}

/**
 * Responsive gallery of real product screenshots.
 * Original proportions are preserved; clicking any shot opens a lightbox
 * with prev/next navigation, keyboard support (Esc / arrows) and captions.
 */
export default function ProjectScreenshots({ shots }: ProjectScreenshotsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => (i === null ? i : (i + dir + shots.length) % shots.length)),
    [shots.length]
  );

  // keyboard navigation + scroll lock while the lightbox is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, step]);

  if (!shots.length) return null;
  const [hero, ...rest] = shots;

  const Frame = ({
    shot,
    number,
    large,
  }: {
    shot: ProjectScreenshot;
    number: string;
    large?: boolean;
  }) => (
    <figure
      className="group relative border"
      style={{ borderColor: "var(--line)", borderRadius: "var(--r-lg)", background: "var(--surface-raised)" }}
    >
      <button
        type="button"
        onClick={() => setOpenIndex(shots.indexOf(shot))}
        aria-label={`Enlarge screenshot ${number}: ${shot.caption}`}
        className="relative block w-full cursor-zoom-in overflow-hidden"
        style={{ borderRadius: "var(--r-lg) var(--r-lg) 0 0" }}
        data-cursor="target"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={large ? "(max-width: 1200px) 100vw, 1100px" : "(max-width: 640px) 100vw, 50vw"}
          priority={large}
          className="h-auto w-full"
        />
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity duration-300 group-hover:bg-black/25 group-hover:opacity-100"
          style={{ color: "#fff" }}
          aria-hidden="true"
        >
          <Maximize2 size={22} />
        </span>
      </button>
      <figcaption
        className="flex items-start gap-3 border-t px-4 py-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]"
        style={{ borderColor: "var(--line)", color: "var(--t-muted)" }}
      >
        <span style={{ color: "#536DFF" }}>{number}</span>
        <span>{shot.caption}</span>
      </figcaption>
    </figure>
  );

  return (
    <div className="shell">
      <Reveal>
        <div className="mb-6 flex items-baseline justify-between">
          <span className="sec-label">
            <b style={{ color: "#536DFF" }}>Screens</b> Real product screenshots
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--t-faint)" }}>
            {shots.length} {shots.length === 1 ? "shot" : "shots"} — click to enlarge
          </span>
        </div>
      </Reveal>

      {/* hero shot at original aspect ratio */}
      <Reveal>
        <Frame shot={hero} number="01" large />
      </Reveal>

      {rest.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {rest.map((s, i) => (
            <Reveal key={s.src}>
              <Frame shot={s} number={String(i + 2).padStart(2, "0")} />
            </Reveal>
          ))}
        </div>
      )}

      {/* lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {openIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className="fixed inset-0 z-[90] flex flex-col"
                style={{ background: "rgba(16 19 25 / 0.94)", backdropFilter: "blur(6px)" }}
                onClick={close}
                role="dialog"
                aria-modal="true"
                aria-label="Screenshot viewer"
              >
                {/* top bar */}
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "#F1EFE8" }}>
                    {String(openIndex + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close screenshot viewer"
                    className="flex h-10 w-10 items-center justify-center border transition-colors"
                    style={{ borderColor: "rgba(241 239 232 / 0.35)", color: "#F1EFE8", borderRadius: "var(--r-sm)" }}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* image */}
                <div className="relative flex flex-1 items-center justify-center px-4 pb-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    aria-label="Previous screenshot"
                    className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center border bg-[#101319] md:left-6"
                    style={{ borderColor: "rgba(241 239 232 / 0.35)", color: "#F1EFE8", borderRadius: "var(--r-sm)" }}
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <motion.figure
                    key={openIndex}
                    initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="max-h-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={shots[openIndex].src}
                      alt={shots[openIndex].alt}
                      width={shots[openIndex].width}
                      height={shots[openIndex].height}
                      sizes="92vw"
                      className="max-h-[76vh] w-auto max-w-full border object-contain"
                      style={{ borderColor: "rgba(241 239 232 / 0.25)", borderRadius: "var(--r-md)" }}
                    />
                    <figcaption
                      className="mt-3 text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]"
                      style={{ color: "rgba(241 239 232 / 0.8)" }}
                    >
                      {shots[openIndex].caption}
                    </figcaption>
                  </motion.figure>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    aria-label="Next screenshot"
                    className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center border bg-[#101319] md:right-6"
                    style={{ borderColor: "rgba(241 239 232 / 0.35)", color: "#F1EFE8", borderRadius: "var(--r-sm)" }}
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
