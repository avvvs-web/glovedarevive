import Image from "next/image";
import { notFound } from "next/navigation";
import { TreatmentMenu } from "@/components/treatment-menu";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { FaqRows, VisitSection } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { categories, shortName, treatments, type TreatmentCategory } from "@/content/treatments";
import { formatAddress, getPublishedClinic, getPublishedClinics, kindLabel } from "@/lib/clinics";
import { clinicLd, pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const clinics = await getPublishedClinics();
  // At least one param is required to prerender; unknown slugs render on demand.
  return clinics.length ? clinics.map((c) => ({ slug: c.slug })) : [{ slug: "kannur" }];
}

export async function generateMetadata({ params }: PageProps<"/clinics/[slug]">) {
  const { slug } = await params;
  const c = await getPublishedClinic(slug);
  if (!c) return {};
  return pageMetadata({
    title: `Ayurvedic Skin & Hair Clinic in ${c.city} | ${c.name}`,
    description: `${c.name}: doctor-led Ayurvedic facials, hair fall and scalp treatments at ${formatAddress(c)}. Call ${c.phone} to book.`,
    path: `/clinics/${c.slug}`,
    image: c.imageUrl ?? undefined,
  });
}

function formatHours(rows: { days: string[]; opens: string; closes: string }[]) {
  const fmt = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
  };
  return rows.map((r) => ({ days: r.days.length === 7 ? "Every day" : r.days.join(", "), time: `${fmt(r.opens)} to ${fmt(r.closes)}` }));
}

export default async function ClinicPage({ params }: PageProps<"/clinics/[slug]">) {
  const { slug } = await params;
  const c = await getPublishedClinic(slug);
  if (!c) notFound();

  const offered = c.services.length ? treatments.filter((t) => c.services.includes(t.slug)) : treatments;
  const hours = formatHours(c.openingHours);
  const tel = c.phone.replace(/\s/g, "");
  const qa = [
    { q: `Where is ${c.name}?`, a: `${c.name} is at ${formatAddress(c)}.` },
    { q: `How do I book at ${c.name}?`, a: `Call ${c.phone}${c.whatsapp ? " or message us on WhatsApp" : ""}, or use the booking form on this page.` },
    {
      q: `What are the opening hours of ${c.name}?`,
      a: hours.length ? hours.map((h) => `${h.days}: ${h.time}`).join(". ") + "." : `Please call ${c.phone} to check today's timings.`,
    },
    { q: `What treatments are available at ${c.name}?`, a: `${offered.length} doctor-led Ayurvedic treatments, including ${offered.slice(0, 4).map((t) => t.name).join(", ")}.` },
  ];

  return (
    <>
      <JsonLd data={clinicLd(c)} />
      <PageHero
        title={c.name}
        lead={c.tagline ?? `${kindLabel[c.kind]} in ${c.city}`}
        trail={[
          { name: "Clinics", path: "/clinics" },
          { name: c.city, path: `/clinics/${c.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`tel:${tel}`} variant="on-ink">
            Call {c.phone}
          </ButtonLink>
          {c.mapUrl && (
            <ButtonLink href={c.mapUrl} variant="on-ink-quiet" target="_blank" rel="noopener">
              Get directions
            </ButtonLink>
          )}
        </div>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid content-start gap-8">
            {c.description && <p className="text-lg text-fg-muted">{c.description}</p>}
            <dl className="grid border-t border-rule">
              <div className="border-b border-rule py-6">
                <dt className="text-sm font-semibold text-ink">Address</dt>
                <dd className="mt-2">
                  <address className="not-italic text-ink">{formatAddress(c)}</address>
                </dd>
              </div>
              <div className="border-b border-rule py-6">
                <dt className="text-sm font-semibold text-ink">Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${tel}`} className="font-display text-section text-ink hover:text-accent">
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-rule py-6">
                <dt className="text-sm font-semibold text-ink">Opening hours</dt>
                <dd className="mt-2 text-ink">
                  {hours.length ? (
                    <ul className="grid gap-1">
                      {hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-6">
                          <span>{h.days}</span>
                          <span className="tabular-nums">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "Call to check today's timings"
                  )}
                </dd>
              </div>
              {c.priceFrom != null && (
                <div className="border-b border-rule py-6">
                  <dt className="text-sm font-semibold text-ink">Prices</dt>
                  <dd className="mt-2 text-ink">Treatments from ₹{c.priceFrom.toLocaleString("en-IN")}</dd>
                </div>
              )}
            </dl>
          </div>
          {c.imageUrl && (
            <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-card bg-paper-3">
              <Image src={c.imageUrl} alt={c.imageAlt ?? c.name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      <section className="section bg-paper-2" aria-labelledby="menu-title">
        <div className="container grid gap-12">
          <h2 id="menu-title">Treatments at {c.name}</h2>
          <TreatmentMenu
            groups={(Object.keys(categories) as TreatmentCategory[])
              .map((key) => ({
                key,
                label: categories[key].label,
                items: offered.filter((t) => t.category === key).map((t) => ({ slug: t.slug, name: shortName(t), summary: t.summary, price: t.priceFrom })),
              }))
              .filter((g) => g.items.length > 0)}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="clinic-faq">
        <div className="container">
          <FaqRows items={qa} title={`Visiting ${c.city}`} id="clinic-faq" />
        </div>
      </section>

      <VisitSection heading={`Book at ${c.name}`} />
    </>
  );
}
