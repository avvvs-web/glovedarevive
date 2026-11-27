"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Lenis inertial scrolling for the public site. Skipped entirely for users
 * who ask for reduced motion, and for touch devices (native scroll is better there).
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -88 }, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
