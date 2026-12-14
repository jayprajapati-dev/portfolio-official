"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Custom cursor — dot + trailing ring.
 *
 * Positioning contract (fixes the "stuck ring" bug):
 * - the cursor root and both children are `position: fixed; top: 0; left: 0;
 *   pointer-events: none; z-index: 9999` — viewport coordinates, scroll-proof.
 * - the dot follows the mouse instantly: `mousemove` → `e.clientX / e.clientY`
 *   written straight into `transform: translate(x, y)`.
 * - the ring eases towards the mouse in a rAF loop that NEVER stops while the
 *   cursor is enabled, so it can never freeze mid-page (during scrolling or
 *   otherwise).
 *
 * Desktop fine-pointer only; disabled under reduced motion.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.innerWidth >= 1024;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !wide || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-enabled");

    // Target (live mouse position) and current ring position — viewport coords.
    let tx = 0;
    let ty = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;
    let seen = false;
    let isVisible = false;

    const show = () => {
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
    };

    const hide = () => {
      if (isVisible) {
        isVisible = false;
        setVisible(false);
      }
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      // First real movement (or returning from another window/tab):
      // snap the ring to the pointer if hidden and reveal the cursor.
      if (!seen || !isVisible) {
        seen = true;
        rx = e.clientX;
        ry = e.clientY;
      }
      show();
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    // Continuous easing loop — runs every frame while the cursor is enabled.
    const step = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const onOut = (e: MouseEvent) => {
      // Pointer left the window — hide the custom cursor.
      if (!e.relatedTarget) hide();
    };

    const onOver = (e: Event) => {
      const el = e.target as HTMLElement;
      setHovering(!!el.closest("a, button, [role='button'], input, textarea, [data-cursor='target']"));
    };

    const onVisibility = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("blur", hide);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      id="cursor-root"
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={ring}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border",
          "transition-[width,height,border-color] duration-200"
        )}
        style={{
          borderColor: hovering ? "var(--lime-ink)" : "var(--line-strong)",
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
        }}
      />
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full"
        style={{ background: hovering ? "var(--lime-ink)" : "rgb(var(--c-ink))" }}
      />
    </div>
  );
}
