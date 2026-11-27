"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { nav } from "@/content/nav";
import { site } from "@/content/site";
import { Logo } from "./brand";

const linkBase =
  "inline-flex min-h-11 items-center whitespace-nowrap transition-colors duration-[var(--dur-short)] hover:text-on-ink";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Page links with the current page marked. Reads the URL, so it renders inside Suspense. */
function NavLinks({ className, linkClassName, onNavigate }: { className?: string; linkClassName?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {nav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={clsx(linkBase, linkClassName ?? "rounded-pill px-3", current ? "text-on-ink" : "text-on-ink-muted", current && !linkClassName && "bg-on-ink/12")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function NavLinksFallback({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={className}>
      {nav.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={clsx(linkBase, linkClassName ?? "rounded-pill px-3", "text-on-ink-muted")}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * One-row header, always reachable: logo left, page links centre, actions
 * right. Its layout never changes; after the first scroll it condenses with
 * motion only (background, hairline and logo scale ease over --dur-long),
 * so there is no jump. A spacer of the same height holds the page.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCondensed(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = condensed || open;

  return (
    <>
      <header
        className={clsx(
          "on-ink fixed inset-x-0 top-0 z-[var(--z-sticky-nav)] transition-[background-color,transform] duration-[var(--dur-long)] ease-[var(--ease-out)]",
          // Condensing: the bar slides up 16px (its top edge leaves the screen) and the row below slides down 8px,
          // so 80px reads as 64px with transforms only, no reflow
          condensed && !open && "-translate-y-4",
          // Frosted glass once the page moves under it; solid while the menu is open
          open ? "bg-ink" : "bg-ink/90 backdrop-blur-xl backdrop-saturate-150",
        )}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        {/* On scroll a hairline and soft shadow fade in as one layer: opacity only, no layout change */}
        <div
          aria-hidden
          className={clsx(
            "pointer-events-none absolute inset-0 border-b border-on-ink/10 transition-opacity duration-[var(--dur-long)] ease-[var(--ease-out)]",
            solid ? "opacity-100" : "opacity-0",
          )}
        />
        <a
          href="#main"
          className="visually-hidden focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[var(--z-tooltip)] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>

        <div
          className={clsx(
            "container flex h-20 items-center justify-between gap-6 transition-transform duration-[var(--dur-long)] ease-[var(--ease-out)]",
            condensed && !open && "translate-y-2",
          )}
        >
          <span
            className={clsx(
              "inline-flex origin-left transition-transform duration-[var(--dur-long)] ease-[var(--ease-out)]",
              condensed ? "scale-[0.82]" : "scale-100",
            )}
          >
            <Logo size="md" />
          </span>

          <nav aria-label="Main" className="hidden lg:block">
            <Suspense fallback={<NavLinksFallback className="flex items-center gap-1 text-sm" />}>
              <NavLinks className="flex items-center gap-1 text-sm" />
            </Suspense>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/clinics"
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-pill bg-on-ink px-5 text-sm font-semibold text-ink transition-[background-color,transform] duration-[var(--dur-short)] hover:bg-teal active:scale-[0.97] focus-visible:outline-teal"
            >
              Book a treatment
            </Link>
            <Link
              href="/#partner"
              className="hidden min-h-11 items-center whitespace-nowrap rounded-pill border border-on-ink/25 px-5 text-sm font-semibold text-on-ink transition-[border-color,transform] duration-[var(--dur-short)] hover:border-teal active:scale-[0.97] focus-visible:outline-teal xl:inline-flex"
            >
              Partner with us
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-on-ink/25 transition-[border-color,transform] duration-[var(--dur-short)] hover:border-teal focus-visible:outline-teal active:scale-[0.95] lg:hidden"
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

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          hidden={!open}
          data-lenis-prevent
          className={clsx(
            "overflow-y-auto border-t border-on-ink/10 lg:hidden",
            "h-[calc(100dvh-5rem)]",
          )}
        >
          {/* Full-screen sheet: large page names, then the two actions as pills */}
          <div className="container grid min-h-full content-between gap-10 py-8">
            <Suspense fallback={<NavLinksFallback className="grid gap-1" linkClassName="w-full py-2 font-display text-3xl" />}>
              <NavLinks className="grid gap-1" linkClassName="w-full py-2 font-display text-3xl" onNavigate={() => setOpen(false)} />
            </Suspense>
            <div className="grid gap-3 pb-[env(safe-area-inset-bottom,0px)]">
              <Link
                href="/#partner"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-pill bg-teal px-6 font-semibold text-ink transition-transform active:scale-[0.97]"
              >
                Partner with us
              </Link>
              <a
                href={`tel:${site.phoneE164}`}
                className="inline-flex min-h-12 items-center justify-center rounded-pill border border-on-ink/25 px-6 font-semibold text-on-ink transition-transform active:scale-[0.97]"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </nav>
      </header>
      {/* Holds the header's constant height so it never covers or shifts content */}
      <div aria-hidden className="on-ink h-20" style={{ marginTop: "env(safe-area-inset-top, 0px)" }} />
    </>
  );
}
