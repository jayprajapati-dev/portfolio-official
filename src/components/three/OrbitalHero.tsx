"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const OrbitalScene = dynamic(() => import("@/components/three/OrbitalScene"), { ssr: false });

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/** Non-WebGL / reduced-motion fallback: static orbital SVG emblem. */
function FallbackEmblem({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 320 320" fill="none" className="h-full w-full">
        <circle cx="160" cy="160" r="46" stroke="#536DFF" strokeWidth="1" opacity="0.7" />
        <circle cx="160" cy="160" r="58" stroke="#536DFF" strokeWidth="0.5" opacity="0.35" strokeDasharray="3 6" />
        <ellipse cx="160" cy="160" rx="120" ry="44" stroke="#C8F36A" strokeWidth="1" opacity="0.5" transform="rotate(-18 160 160)" />
        <ellipse cx="160" cy="160" rx="120" ry="44" stroke="#536DFF" strokeWidth="1" opacity="0.4" transform="rotate(24 160 160)" />
        <circle cx="160" cy="160" r="30" fill="#1c2230" stroke="#C8F36A" strokeWidth="1" />
        <rect x="270" y="118" width="8" height="8" fill="#C8F36A" transform="rotate(45 274 122)" />
        <rect x="46" y="196" width="7" height="7" fill="#FF765E" transform="rotate(45 49 199)" />
        <rect x="232" y="216" width="6" height="6" fill="#536DFF" transform="rotate(45 235 219)" />
        <circle cx="66" cy="88" r="3" fill="#C8F36A" />
        <line x1="160" y1="160" x2="274" y2="122" stroke="#C8F36A" strokeWidth="0.5" opacity="0.5" />
        <line x1="160" y1="160" x2="49" y2="199" stroke="#536DFF" strokeWidth="0.5" opacity="0.5" />
      </svg>
    </div>
  );
}

export default function OrbitalHero(props: { className?: string }) {
  const [ready, setReady] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setOk(false);
      return;
    }
    // Idle-time init: don't compete with first paint
    const raf = requestAnimationFrame(() => {
      setOk(webglAvailable());
      setReady(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  if (reduced || ok === false || !ready) return <FallbackEmblem {...props} />;
  return <OrbitalScene {...props} />;
}
