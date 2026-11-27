import type { ReactNode } from "react";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./json-ld";
import { PhotoHero } from "./photo-hero";
import { Breadcrumbs, Words } from "./ui";

/**
 * Inner-page hero: breadcrumbs, the h1, one line, optional actions.
 * With `media` it becomes a full photo hero (Poster posture); without, a
 * light banner with large type, so dark and light sections alternate.
 */
export function PageHero({
  title,
  lead,
  trail,
  media,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  trail: { name: string; path: string }[];
  media?: { src: string; alt: string; position?: string };
  children?: ReactNode;
}) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  const content = (
    <>
      <Breadcrumbs trail={full} tone={media ? "ink" : "paper"} />
      <h1 className={media ? "text-on-ink" : "text-ink"} data-hero-item suppressHydrationWarning>
        {typeof title === "string" ? <Words text={title} /> : title}
      </h1>
      {lead && (
        <p className={media ? "lead text-on-ink" : "lead max-w-[56ch] text-muted"} data-hero-item suppressHydrationWarning>
          {lead}
        </p>
      )}
      {children && (
        <div data-hero-item suppressHydrationWarning>
          {children}
        </div>
      )}
    </>
  );

  if (media) {
    return (
      <>
        <JsonLd data={breadcrumbLd(full)} />
        <PhotoHero src={media.src} alt={media.alt} position={media.position} side="left">
          <div className="container grid min-h-[min(46rem,calc(100svh-5rem))] content-end pt-24 pb-[var(--section-gap-s)] lg:min-h-[min(48rem,calc(100svh-5rem))] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
            <div className="grid content-end gap-6 lg:col-span-7">{content}</div>
          </div>
        </PhotoHero>
      </>
    );
  }

  return (
    <section className="bg-paper-2" data-hero>
      <JsonLd data={breadcrumbLd(full)} />
      <div className="container grid gap-6 pt-10 pb-[var(--space-2xl)] sm:pt-14 sm:pb-[var(--section-gap-s)]">{content}</div>
    </section>
  );
}
