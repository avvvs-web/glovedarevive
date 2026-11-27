"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Lenis inertial scrolling for the public site. Skipped for visitors who ask
 * for reduced motion and on touch devices, where native scrolling is better.
 *
 * On a route change Lenis jumps to the top (or glides to the #section in the
 * URL, e.g. "Partner with us" -> /#partner from another page), so its eased
 * position never fights Next.js navigation.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      anchors: { offset: -88, duration: 1.3 },
      autoRaf: true,
      // Let native scrolling work inside dropdown lists, text areas and marked panels.
      prevent: (node: HTMLElement) => Boolean(node.closest?.("select, textarea, [data-lenis-prevent]")),
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    lenis.resize();
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (target) lenis.scrollTo(target, { offset: -88, duration: 1.3 });
    else lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
