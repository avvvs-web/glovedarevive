import type { ReactNode } from "react";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { Breadcrumbs, Words } from "./ui";

/** Banner hero for inner pages: breadcrumbs, the h1, one line, optional actions. */
export function PageHero({
  title,
  lead,
  trail,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  trail: { name: string; path: string }[];
  children?: ReactNode;
}) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return (
    <section className="on-ink" data-hero>
      <JsonLd data={breadcrumbLd(full)} />
      <div className="container grid gap-6 pt-12 pb-[var(--space-2xl)] sm:pt-16">
        <Breadcrumbs trail={full} />
        <h1 className="text-on-ink" data-hero-item suppressHydrationWarning>
          {typeof title === "string" ? <Words text={title} /> : title}
        </h1>
        {lead && (
          <p className="lead text-on-ink-muted" data-hero-item suppressHydrationWarning>
            {lead}
          </p>
        )}
        {children && <div data-hero-item suppressHydrationWarning>{children}</div>}
      </div>
    </section>
  );
}
