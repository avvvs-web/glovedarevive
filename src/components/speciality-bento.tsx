import clsx from "clsx";
import { Bone, Brain, Droplets, HeartPulse, Scale, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { specialityClinics } from "@/content/site";

const icons: Record<(typeof specialityClinics)[number]["slug"], LucideIcon> = {
  headache: Brain,
  "pain-management": Bone,
  "womens-health": HeartPulse,
  "skin-hair-care": Sparkles,
  "obesity-management": Scale,
  panchakarma: Droplets,
};

/**
 * Bento of the speciality clinics: the first leads as a large ink tile, the
 * rest fill the grid beside and below it. On the Ayurveda centre page the
 * tiles are the page's own sections (h2 with anchors); elsewhere they link there.
 */
export function SpecialityBento({ asSections = false }: { asSections?: boolean }) {
  const Heading = asSections ? "h2" : "h3";
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:auto-rows-[minmax(12rem,auto)] md:grid-cols-6" data-reveal>
      {specialityClinics.map((s, i) => {
        const Icon = icons[s.slug];
        const lead = i === 0;
        return (
          <li
            key={s.slug}
            id={asSections ? s.slug : undefined}
            className={clsx(
              "group relative grid scroll-mt-28 grid-rows-[auto_1fr] gap-6 rounded-tile p-6 md:p-8",
              !asSections && "transition-transform duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5",
              lead ? "on-ink min-h-72 bg-ink sm:col-span-2 md:col-span-4 md:row-span-2" : "border border-rule bg-paper md:col-span-2",
              !asSections && !lead && "hover:border-ink",
              i === specialityClinics.length - 1 && "sm:col-span-2 md:col-span-2",
            )}
          >
            <span
              aria-hidden
              className={clsx(
                "inline-flex items-center justify-center rounded-tile",
                lead ? "size-14 bg-ink-rule text-teal" : "size-12 bg-teal-soft text-accent",
              )}
            >
              <Icon className={lead ? "size-7" : "size-6"} strokeWidth={1.5} />
            </span>
            <div className="grid content-end gap-2">
              <Heading className={lead ? "text-3xl" : "text-title"}>
                {asSections ? (
                  s.name
                ) : (
                  <Link href={`/ayurveda-centre#${s.slug}`} className="after:absolute after:inset-0 after:rounded-tile group-hover:text-teal">
                    {s.name}
                  </Link>
                )}
              </Heading>
              <p className={lead ? "max-w-[40ch] text-lg text-on-ink-muted" : "text-muted"}>{s.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
