"use client";

import { animate, stagger } from "animejs";
import { useEffect } from "react";

/**
 * Page motion with anime.js.
 *
 * Markup opts in with data attributes, so pages stay server components:
 * - `data-hero`        a hero; its `data-hero-item` children enter in sequence
 *                      (an h1's server-rendered `data-word` spans rise one by one)
 *                      and `data-hero-media` unmasks from the bottom.
 * - `data-reveal`      a group; its direct children rise in with a stagger
 *                      when the group scrolls into view.
 *
 * A MutationObserver picks up heroes and groups as they stream in or arrive on
 * client navigation, so nothing is missed. Animation starts after the page has
 * loaded (so React has hydrated what it touches), and a safety net shows any
 * hero element still hidden after a few seconds.
 *
 * Content is visible by default: the boot script in <head> adds `js-motion`
 * (which hides opted-in elements) only when motion is allowed, and removes it
 * if this component never mounts.
 */

const EASE = "out(4)";

function runHero(hero: HTMLElement) {
  const items = [...hero.querySelectorAll<HTMLElement>("[data-hero-item]")];
  items.forEach((item, i) => {
    const delay = 80 + i * 110;
    const words = item.querySelectorAll<HTMLElement>("[data-word]");
    if (words.length) {
      item.style.opacity = "1";
      animate(words, { opacity: [0, 1], y: ["0.45em", "0em"], duration: 900, delay: stagger(45, { start: delay }), ease: EASE });
    } else {
      animate(item, { opacity: [0, 1], y: [18, 0], duration: 900, delay, ease: EASE });
    }
  });
  hero.querySelectorAll<HTMLElement>("[data-hero-media]").forEach((media) => {
    media.style.opacity = "1";
    animate(media, { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"], duration: 1300, delay: 150, ease: "inOut(3)" });
    const img = media.querySelector("img");
    if (img) animate(img, { scale: [1.12, 1], duration: 1800, delay: 150, ease: EASE });
  });
}

function revealGroup(group: HTMLElement) {
  const children = [...group.children] as HTMLElement[];
  animate(children, { opacity: [0, 1], y: [28, 0], duration: 850, delay: stagger(80), ease: EASE });
}

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js-motion")) return;
    root.classList.add("motion-ready");

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          revealGroup(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-hero]").forEach((hero) => {
        if (seen.has(hero)) return;
        seen.add(hero);
        runHero(hero);
      });
      if (!revealsReady) return;
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((group) => {
        if (seen.has(group)) return;
        seen.add(group);
        io.observe(group);
      });
    };

    let raf = 0;
    let safety = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
      // Safety net: never leave a hero blank if an entrance did not reach it.
      clearTimeout(safety);
      safety = window.setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-hero-item], [data-hero-media]").forEach((el) => {
          if (!el.style.opacity && getComputedStyle(el).opacity === "0") el.style.opacity = "1";
        });
      }, 3000);
    };

    // Heroes start at once (their nodes suppress hydration warnings), so the
    // first screen is never held back by slow images. Scroll reveals wait for
    // the page to load, or one second, so React has hydrated what they touch.
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, { childList: true, subtree: true });
    let revealsReady = false;
    const enableReveals = () => {
      if (revealsReady) return;
      revealsReady = true;
      schedule();
    };
    const revealTimer = window.setTimeout(enableReveals, 1000);
    if (document.readyState === "complete") enableReveals();
    else window.addEventListener("load", enableReveals, { once: true });
    schedule();

    return () => {
      window.removeEventListener("load", enableReveals);
      clearTimeout(revealTimer);
      mutations.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, []);

  return null;
}

/** Animate a block that just changed (the counter's answer, a menu panel). */
export function animateSwap(el: HTMLElement | null, rows = false) {
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = rows ? ([...el.children] as HTMLElement[]) : el;
  animate(targets, { opacity: [0, 1], y: [10, 0], duration: 500, delay: rows ? stagger(40) : 0, ease: EASE });
}
