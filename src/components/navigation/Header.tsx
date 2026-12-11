"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { pageNav } from "@/data/nav";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "backdrop-blur-md" : ""
        )}
        style={{
          background: scrolled ? "color-mix(in srgb, rgb(var(--c-paper)) 82%, transparent)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        }}
      >
        <nav className="shell flex h-16 items-center justify-between" aria-label="Primary">
          <Link
            href="/"
            className="font-display text-sm font-semibold tracking-[0.22em] uppercase"
            aria-label="Jay Prajapati — home"
          >
            JP<span style={{ color: "#536DFF" }}>/</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {pageNav.routes.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  aria-current={isActive(r.href) ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors",
                    isActive(r.href) ? "font-medium" : ""
                  )}
                  style={{ color: isActive(r.href) ? "#536DFF" : "var(--t-muted)" }}
                >
                  {r.label}
                  {isActive(r.href) && (
                    <span
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                      style={{ background: "#C8F36A" }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-9 w-9 items-center justify-center border transition-colors"
              style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center border md:hidden"
              style={{ borderColor: "var(--line-strong)", borderRadius: "var(--r-sm)" }}
            >
              <Menu size={15} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col"
          style={{ background: "rgb(var(--c-paper))" }}
        >
          <div className="shell flex h-16 items-center justify-between">
            <span className="font-display text-sm font-semibold tracking-[0.22em] uppercase">Menu</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center border"
              style={{ borderColor: "var(--line-strong)" }}
            >
              <X size={15} />
            </button>
          </div>
          <ul className="shell mt-8 flex flex-1 flex-col">
            {pageNav.routes.map((r, i) => (
              <li key={r.href} style={{ borderBottom: "1px solid var(--line)" }}>
                <Link
                  href={r.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(r.href) ? "page" : undefined}
                  className="flex items-baseline gap-4 py-4 font-display text-3xl font-medium tracking-tight"
                  style={{ color: isActive(r.href) ? "#536DFF" : undefined }}
                >
                  <span className="font-mono text-xs" style={{ color: "#536DFF" }}>
                    0{i + 1}
                  </span>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="shell pb-10 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--t-faint)" }}>
            Gujarat · India
          </div>
        </div>
      )}
    </>
  );
}
