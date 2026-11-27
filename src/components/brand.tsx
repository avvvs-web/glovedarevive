import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";

/** Full logo lockup: the "g" mark and the GLOVEDA revive wordmark, from the brochure artwork. */
export function Logo({ tone = "on-ink", size = "md", className }: { tone?: "on-ink" | "on-paper"; size?: "md" | "lg"; className?: string }) {
  const color = tone === "on-ink" ? "white" : "dark";
  const h = size === "lg" ? "h-12 sm:h-14" : "h-9";
  return (
    <Link href="/" aria-label="Gloveda Revive home" className={clsx("inline-flex items-center gap-3", className)}>
      <Image src={`/brand/g-mark-${color}.png`} alt="" width={394} height={644} className={clsx(h, "w-auto")} priority />
      <Image src={`/brand/wordmark-${color}.png`} alt="Gloveda Revive" width={241} height={88} className={clsx(h, "w-auto")} priority />
    </Link>
  );
}

/** "Since 1921, from the house of AVVS" heritage seal from the brochure. */
export function HeritageSeal({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/since-1921.png"
      alt="Since 1921, from the house of Arya Vaidya Vilasini Vaidya Sala"
      width={139}
      height={186}
      className={clsx("h-auto w-16", className)}
    />
  );
}
