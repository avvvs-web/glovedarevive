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

/** "Since 1921" heritage seal of Arya Vaidya Vilasini Vaidya Sala (AVVVS), from the brochure. */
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
