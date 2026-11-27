import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

/** The official stacked logo (g mark over GLOVEDA over revive), supplied by the client. */
export function Logo({ tone = "on-ink", size = "md", className }: { tone?: "on-ink" | "on-paper"; size?: "md" | "lg"; className?: string }) {
  const color = tone === "on-ink" ? "white" : "dark";
  const h = size === "lg" ? "h-14 sm:h-16" : "h-11";
  return (
    <Link href="/" aria-label="Gloveda Revive home" className={clsx("inline-flex items-center", className)}>
      <Image src={`/brand/logo-stacked-${color}.png`} alt="Gloveda Revive" width={262} height={168} className={clsx(h, "w-auto")} priority />
    </Link>
  );
}

/**
 * "Since 1921" heritage seal of Arya Vaidya Vilasini Vaidya Sala (AVVVS), traced to
 * vector from the brochure artwork (public/brand/since-1921.svg). It is drawn as a
 * mask, so it takes the text colour: white on charcoal, ink on paper.
 */
export function HeritageSeal({ className }: { className?: string }) {
  const mask = "url(/brand/since-1921.svg) center / contain no-repeat";
  return (
    <div
      role="img"
      aria-label="Since 1921, from the house of Arya Vaidya Vilasini Vaidya Sala"
      className={clsx("aspect-[0.6908] w-16 bg-current", className)}
      style={{ mask, WebkitMask: mask }}
    />
  );
}

/**
 * ISO certification mark, redrawn as vector from the brochure's badge. It shows only
 * what the original legibly says ("Certified company", "ISO"); add the standard
 * number (for example 9001:2015) once the business confirms it.
 */
export function IsoBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="ISO certified company" className={clsx("size-14", className)}>
      <defs>
        <path id="iso-top" d="M18 50a32 32 0 0 1 64 0" />
        <path id="iso-bottom" d="M14 50a36 36 0 0 0 72 0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g fill="currentColor" fontFamily="var(--font-body)" fontWeight="600" fontSize="10.5">
        <text>
          <textPath href="#iso-top" startOffset="50%" textAnchor="middle">
            CERTIFIED
          </textPath>
        </text>
        <text>
          <textPath href="#iso-bottom" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">
            COMPANY
          </textPath>
        </text>
      </g>
      <text x="50" y="50" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-body)" fontWeight="700" fontSize="15" fill="currentColor">
        ISO
      </text>
    </svg>
  );
}
