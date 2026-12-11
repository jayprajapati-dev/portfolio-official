"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { pageNav } from "@/data/nav";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Footer() {
  const year = new Date().getFullYear();
  const featured = projects.slice(0, 4);

  return (
    <footer className="relative border-t rule" aria-label="Site footer">
      <div className="shell grid gap-10 py-14 md:grid-cols-12 md:py-16">
        {/* brand */}
        <div className="md:col-span-5">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[0.22em] uppercase"
            aria-label="Jay Prajapati — home"
          >
            JP<span style={{ color: "#536DFF" }}>/</span>
          </Link>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed" style={{ color: "var(--t-muted)" }}>
            {profile.role}. {profile.supportingMessage}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime"
              style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
            >
              <Github size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime"
              style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Jay Prajapati"
              className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime"
              style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        {/* navigation */}
        <nav className="md:col-span-3" aria-label="Footer navigation">
          <div className="sec-label mb-4">Pages</div>
          <ul className="space-y-2.5">
            {pageNav.routes.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="text-[14px] transition-colors hover:text-cobalt"
                  style={{ color: "var(--t-muted)" }}
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* projects */}
        <nav className="md:col-span-3" aria-label="Featured projects">
          <div className="sec-label mb-4">Projects</div>
          <ul className="space-y-2.5">
            {featured.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/projects/${p.id}`}
                  className="text-[14px] transition-colors hover:text-cobalt"
                  style={{ color: "var(--t-muted)" }}
                >
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/projects"
                className="font-mono text-[11px] uppercase tracking-[0.16em] transition-colors"
                style={{ color: "#536DFF" }}
              >
                View all →
              </Link>
            </li>
          </ul>
        </nav>

        {/* meta */}
        <div className="md:col-span-1 md:text-right">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center border transition-colors hover:border-lime md:ml-auto"
            style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>

      <div className="border-t rule">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span style={{ color: "var(--t-faint)" }}>
            © {year} {pageNav.footerName}
          </span>
          <span style={{ color: "var(--t-faint)" }}>Kadi · Gujarat · India</span>
        </div>
      </div>
    </footer>
  );
}
