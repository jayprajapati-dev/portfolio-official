import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="tech-grid flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <span className="sec-label">
        <b>[404]</b> Route not found
      </span>
      <h1 className="mt-5 font-display text-6xl font-bold tracking-tightest sm:text-7xl">
        Off the map<span style={{ color: "var(--lime-ink)" }}>.</span>
      </h1>
      <p className="mt-4 max-w-sm text-[15px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
        This route doesn&apos;t exist — but everything worth seeing is one click away.
      </p>
      <Link href="/" className="btn btn-primary mt-9 px-7 py-3.5">
        <ArrowLeft size={14} /> Back to Home
      </Link>
    </div>
  );
}
