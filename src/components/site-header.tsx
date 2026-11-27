"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/nav";
import { Logo } from "./brand";

/**
 * Masthead: the logo large and centred over a hairline, the clinic finder
 * and the partnership action at the edges, the page links in one row beneath.
 * Under 60rem the links go behind a menu button.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-ink relative z-[var(--z-sticky-nav)]" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <a
        href="#main"
        className="visually-hidden focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[var(--z-tooltip)] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="container grid grid-cols-[1fr_auto_1fr] items-center gap-6 py-4">
        <Link
          href="/clinics"
          className="hidden min-h-11 items-center justify-self-start rounded-card border border-ink-rule px-5 text-sm font-semibold text-on-ink transition-colors duration-[var(--dur-short)] hover:border-teal lg:inline-flex"
        >
          Book a treatment
        </Link>
        <Logo size="lg" className="col-start-1 justify-self-start lg:col-start-2 lg:justify-self-center" />
        <div className="col-start-3 flex items-center justify-end gap-3">
          <Link
            href="/#partner"
            className="hidden min-h-11 items-center rounded-card border border-teal px-5 text-sm font-semibold text-on-ink transition-colors duration-[var(--dur-short)] hover:bg-teal hover:text-ink focus-visible:outline-teal sm:inline-flex"
          >
            Partner with us
          </Link>
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-card border border-ink-rule transition-colors duration-[var(--dur-short)] hover:border-teal active:translate-y-px lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-t border-ink-rule lg:block">
        <ul className="container flex items-center justify-center gap-10 py-3 text-sm">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-on-ink-muted transition-colors duration-[var(--dur-short)] hover:text-on-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-ink-rule lg:hidden">
        <ul className="container grid py-2">
          {[...nav, { href: "/#partner", label: "Partner with us" }].map((item) => (
            <li key={item.href} className="border-b border-ink-rule last:border-0">
              <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl text-on-ink">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="py-4">
            <Link href="/clinics" onClick={() => setOpen(false)} className="text-on-ink-muted">
              Book a treatment at a clinic near you
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
