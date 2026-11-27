"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";

/**
 * The sticky booking bar (the draw's action placement for a "book" page):
 * call or WhatsApp the clinic from anywhere on the page. It slides in once
 * the first screen has scrolled past, so it never covers the hero's own booking.
 */
export function BookingBar({ clinicName, phone, whatsapp }: { clinicName: string; phone: string; whatsapp: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShown(window.scrollY > window.innerHeight * 0.8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const text = encodeURIComponent(`Hi ${clinicName}, I'd like to book a treatment.`);
  const tel = phone.replace(/\s/g, "");
  return (
    <aside
      aria-label="Book a visit"
      className={clsx(
        // A floating frosted capsule, lifted off the bottom edge
        "on-ink fixed inset-x-3 bottom-3 z-[var(--z-sticky)] mx-auto max-w-3xl rounded-sheet border border-on-ink/10 bg-ink/90 shadow-lift backdrop-blur-xl backdrop-saturate-150 transition-[transform,opacity] duration-[var(--dur-long)] ease-[var(--ease-out)]",
        !shown && "pointer-events-none translate-y-[calc(100%+1rem)] opacity-0",
      )}
      inert={!shown}
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center justify-between gap-4 p-2 sm:pl-6">
        <p className="hidden text-sm text-on-ink-muted sm:block">Book a doctor-led treatment at {clinicName}.</p>
        <div className="flex w-full gap-3 sm:w-auto">
          <a
            href={`tel:${tel}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-pill border border-ink-rule px-5 text-sm font-semibold text-on-ink transition-colors duration-[var(--dur-short)] hover:border-teal active:scale-[0.97] sm:flex-none"
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">Call {phone}</span>
          </a>
          <a
            href={`https://wa.me/${whatsapp}?text=${text}`}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-pill border border-teal bg-teal whitespace-nowrap px-5 text-sm font-semibold text-ink transition-colors duration-[var(--dur-short)] hover:bg-on-ink active:scale-[0.97] sm:flex-none"
          >
            <svg viewBox="0 0 24 24" className="size-4" aria-hidden fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.36-.5.06-1.13.09-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18.01.41-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.58 1.97 1.09.97 2 1.27 2.29 1.42.29.14.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.37Z" />
            </svg>
            WhatsApp us
          </a>
        </div>
      </div>
    </aside>
  );
}
