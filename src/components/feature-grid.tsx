import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

type Surface = "tinted" | "raised" | "ink";

const surfaces: Record<Surface, { card: string; icon: string; title: string; text: string }> = {
  // On a paper section: soft grey tiles, no border
  tinted: { card: "bg-paper-2", icon: "bg-paper text-accent", title: "text-ink", text: "text-muted" },
  // On a paper-2 section: white tiles with a hairline and a resting shadow
  raised: { card: "border border-rule bg-paper shadow-card", icon: "bg-teal-soft text-accent", title: "text-ink", text: "text-muted" },
  // On the charcoal ground: a faint glass tile
  ink: { card: "border border-on-ink/10 bg-on-ink/[0.04]", icon: "bg-on-ink/10 text-teal", title: "text-on-ink", text: "text-on-ink-muted" },
};

const columns = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;

/** 2 items in two columns, 3, 5 or 6 in three, everything else in four. */
function fit(n: number): keyof typeof columns {
  if (n <= 2) return 2;
  return n === 3 || n === 5 || n === 6 ? 3 : 4;
}

/**
 * A grid of rounded feature cards: optional icon or label, a title and a line.
 * Replaces the hairline row lists so every set of points on the site reads the same way.
 */
export function FeatureGrid({
  items,
  icons,
  surface = "tinted",
  cols,
  ordered = false,
  className,
}: {
  items: readonly { title: string; text: string; label?: string }[];
  icons?: readonly LucideIcon[];
  surface?: Surface;
  /** Columns at full width. Defaults to what fills the rows evenly for the number of items. */
  cols?: keyof typeof columns;
  /** A sequence (like a timeline): renders an <ol> */
  ordered?: boolean;
  className?: string;
}) {
  const s = surfaces[surface];
  const List = ordered ? "ol" : "ul";
  return (
    <List className={clsx("grid gap-4", columns[cols ?? fit(items.length)], className)} data-reveal>
      {items.map((item, i) => {
        const Icon = icons?.[i];
        return (
          <li key={item.title} className={clsx("grid content-start gap-4 rounded-card p-6 md:p-7", s.card)}>
            {item.label && <p className={clsx("font-display text-2xl", surface === "ink" ? "text-teal" : "text-accent")}>{item.label}</p>}
            <div className="flex items-center gap-3">
              {Icon && (
                <span aria-hidden className={clsx("inline-flex size-10 shrink-0 items-center justify-center rounded-field", s.icon)}>
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
              )}
              <h3 className={clsx("text-title", s.title)}>{item.title}</h3>
            </div>
            <p className={s.text}>{item.text}</p>
          </li>
        );
      })}
    </List>
  );
}
