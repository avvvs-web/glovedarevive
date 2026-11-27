import Image from "next/image";
import Link from "next/link";
import { categories, shortName, type Treatment } from "@/content/treatments";
import { formatAddress, kindLabel, type PublicClinic } from "@/lib/clinics";

/**
 * Catalogue card set in type: category, name, one line, price or the detail
 * link. The brochure has six photographs for thirteen treatments, so each
 * category shows one photograph beside its head instead of repeats in cards.
 */
export function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <article className="group relative grid min-h-60 border-t border-ink pt-5">
      <div className="grid content-start gap-3">
        <p className="text-sm text-muted">{categories[t.category].label}</p>
        <h3 className="text-title text-ink">
          <Link href={`/treatments/${t.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {shortName(t)}
          </Link>
        </h3>
        <p className="text-muted">{t.summary}</p>
        <p className="pt-1 text-sm font-semibold text-accent underline decoration-1 underline-offset-4">
          {t.priceFrom ? `From ₹${t.priceFrom.toLocaleString("en-IN")}` : "Treatment details"}
        </p>
      </div>
    </article>
  );
}

export function ClinicCard({ c }: { c: PublicClinic }) {
  return (
    <article className="group relative grid gap-8 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
      <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-card bg-paper-3 lg:col-span-5">
        {c.imageUrl && <Image src={c.imageUrl} alt={c.imageAlt ?? c.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />}
      </div>
      <div className="grid content-start gap-4 lg:col-span-7">
        <p className="text-sm text-muted">
          {kindLabel[c.kind]} in {c.city}
        </p>
        <h3 className="text-section text-ink">
          <Link href={`/clinics/${c.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
            {c.name}
          </Link>
        </h3>
        {c.tagline && <p className="lead text-muted">{c.tagline}</p>}
        <address className="not-italic text-ink">{formatAddress(c)}</address>
        <p className="text-sm font-semibold text-accent underline decoration-1 underline-offset-4">
          {c.priceFrom ? `Treatments from ₹${c.priceFrom.toLocaleString("en-IN")}, see the clinic` : "See the clinic"}
        </p>
      </div>
    </article>
  );
}
