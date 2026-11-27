import { ClinicCard } from "@/components/cards";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { VisitSection } from "@/components/sections";
import { ButtonLink, Section } from "@/components/ui";
import { getPublishedClinics } from "@/lib/clinics";
import { itemListLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clinics & Locations",
  description:
    "Find a Gloveda Revive Ayur-Medi cosmetic clinic near you. Addresses, phone numbers and directions for our clinics, starting in South Bazar, Kannur, Kerala.",
  path: "/clinics",
});

export default async function ClinicsPage() {
  const clinics = await getPublishedClinics();
  const cities = [...new Set(clinics.map((c) => c.city))];

  return (
    <>
      <JsonLd data={itemListLd("Gloveda Revive clinics", clinics.map((c) => ({ name: c.name, path: `/clinics/${c.slug}` })))} />
      <PageHero
        title={clinics.length === 1 ? `Our clinic in ${cities[0]}` : `Clinics in ${cities.join(", ")}`}
        lead="Every Revive clinic offers the same doctor-led menu and Ayurvedic formulations. More are opening across Kerala."
        trail={[{ name: "Clinics", path: "/clinics" }]}
      />
      <Section>
        {clinics.length === 0 ? (
          <p className="lead text-muted">Our first clinics are opening soon. Call us to book in the meantime.</p>
        ) : (
          <div className="grid gap-16">
            {clinics.map((c) => (
              <ClinicCard key={c.id} c={c} />
            ))}
          </div>
        )}
      </Section>
      <Section tone="paper-2" size="s">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-[var(--gap-columns)]">
          <h2 className="text-section lg:col-span-8">Want a Revive clinic in your town?</h2>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/partner" variant="secondary">
              Partner with us
            </ButtonLink>
          </div>
        </div>
      </Section>
      <VisitSection />
    </>
  );
}
