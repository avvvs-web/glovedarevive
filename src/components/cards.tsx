import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categories, shortName, type Treatment } from "@/content/treatments";
import { formatAddress, formatHours, kindLabel, type PublicClinic } from "@/lib/clinics";
import { ButtonLink, MoreChevron, moreLinkClass } from "./ui";

/**
 * Catalogue card set in type: category, name, one line, price or the detail
 * link. The brochure has six photographs for thirteen treatments, so each
 * category shows one photograph beside its head instead of repeats in cards.
 */
export function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <article className="group relative grid min-h-64 grid-rows-[1fr_auto] gap-6 rounded-tile border border-rule bg-paper p-6 shadow-card transition-[transform,box-shadow,border-color] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-1 hover:border-transparent hover:shadow-lift focus-within:border-accent md:p-7">
      <div className="grid content-start gap-3">
        <p className="text-sm text-muted">{categories[t.category].label}</p>
        <h3 className="text-title text-ink">
          <Link href={`/treatments/${t.slug}`} className="after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none">
            {shortName(t)}
          </Link>
        </h3>
        <p className="text-muted">{t.summary}</p>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-rule pt-4">
        <p className="text-sm font-semibold text-accent">
          {t.priceFrom ? <span className="num">From ₹{t.priceFrom.toLocaleString("en-IN")}</span> : "Treatment details"}
        </p>
        <span aria-hidden className="inline-flex size-10 items-center justify-center rounded-pill bg-teal-soft text-accent transition-colors duration-[var(--dur-short)] group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowUpRight className="size-5" strokeWidth={1.75} />
        </span>
      </div>
    </article>
  );
}

/**
 * Featured clinic: used on the hub while there is a single clinic, so one card
 * fills the page with its photo, phone, hours and a clear booking action.
 */
export function FeaturedClinicCard({ c }: { c: PublicClinic }) {
  const hours = formatHours(c.openingHours);
  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-[var(--gap-columns)]">
      <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-card bg-paper-3 lg:col-span-7">
        <Image src={c.imageUrl ?? "/images/facial-treatment-room.jpg"} alt={c.imageAlt ?? `Inside ${c.name}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
      </div>
      <div className="grid content-start gap-6 lg:col-span-5">
        <p className="text-sm text-muted">
          {kindLabel[c.kind]} in {c.city}
        </p>
        <h2 className="text-section text-ink">{c.name}</h2>
        {c.tagline && <p className="lead text-muted">{c.tagline}</p>}
        <dl className="grid gap-4 border-t border-rule pt-6">
          <div className="grid gap-1">
            <dt className="text-sm font-semibold text-ink">Address</dt>
            <dd>
              <address className="not-italic text-ink">{formatAddress(c)}</address>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-sm font-semibold text-ink">Call or WhatsApp</dt>
            <dd>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center font-display text-title text-ink transition-colors hover:text-accent">
                {c.phone}
              </a>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-sm font-semibold text-ink">Opening hours</dt>
            <dd className="text-ink">
              {hours.length ? (
                hours.map((h) => (
                  <span key={h.days} className="num block">
                    {h.days}: {h.time}
                  </span>
                ))
              ) : (
                <span className="fill" data-fill="hours">
                  To be confirmed, please call
                </span>
              )}
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={`/clinics/${c.slug}`}>Book in {c.city}</ButtonLink>
          {c.mapUrl && (
            <a href={c.mapUrl} target="_blank" rel="noopener" className={moreLinkClass}>
              Get directions
              <MoreChevron />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ClinicCard({ c }: { c: PublicClinic }) {
  return (
    <article className="group relative grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-card border border-rule bg-paper shadow-card transition-[transform,box-shadow] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-paper-3">
        {c.imageUrl && (
          <Image
            src={c.imageUrl}
            alt={c.imageAlt ?? c.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="grid content-start gap-4 p-6 md:p-8">
        <p className="text-sm text-muted">
          {kindLabel[c.kind]} in {c.city}
        </p>
        <h2 className="text-3xl text-ink">
          <Link href={`/clinics/${c.slug}`} className="after:absolute after:inset-0">
            {c.name}
          </Link>
        </h2>
        {c.tagline && <p className="lead text-muted">{c.tagline}</p>}
        <address className="not-italic text-ink">{formatAddress(c)}</address>
        <p className="inline-flex items-center gap-0.5 pt-2 font-semibold text-accent">
          {c.priceFrom ? `Treatments from ₹${c.priceFrom.toLocaleString("en-IN")}, see the clinic` : "See the clinic"}
          <MoreChevron />
        </p>
      </div>
    </article>
  );
}
