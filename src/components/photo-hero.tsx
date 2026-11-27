import clsx from "clsx";
import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Full photo hero (Poster posture): the photograph fills the hero, a charcoal
 * scrim sits behind the text side (bottom-up on phones), and the content
 * stays readable at 4.5:1 or better. The photo is visible at first paint;
 * motion only eases its scale (src/components/motion.tsx).
 */
export function PhotoHero({
  src,
  alt,
  side = "left",
  position = "50% 50%",
  labelledBy,
  className,
  children,
}: {
  src: string;
  alt: string;
  side?: "left" | "right";
  position?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={labelledBy} className={clsx("on-ink relative isolate overflow-hidden", className)} data-hero>
      <div className="absolute inset-0 -z-10" data-hero-media suppressHydrationWarning>
        <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
        <div
          aria-hidden
          className={clsx(
            "absolute inset-0 bg-linear-to-t from-ink via-ink/80 to-ink/25",
            side === "left" ? "lg:bg-linear-to-r lg:from-ink lg:via-ink/75 lg:to-ink/5" : "lg:bg-linear-to-l lg:from-ink lg:via-ink/75 lg:to-ink/5",
          )}
        />
      </div>
      {children}
    </section>
  );
}
