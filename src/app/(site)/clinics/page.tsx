import { ClinicCard, FeaturedClinicCard } from "@/components/cards";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { FaqRows } from "@/components/sections";
import { faqs } from "@/content/faq";
import { ButtonLink, Section } from "@/components/ui";
import { getPublishedClinics, type PublicClinic } from "@/lib/clinics";
import { faqLd, itemListLd, pageMetadata } from "@/lib/seo";

const clientFaqs = faqs.filter((f) => /book an appointment|natural|perform|results|cost/i.test(f.q));

export const metadata = pageMetadata({
  title: "Find a Gloveda Revive Clinic Near You",
  description:
    "Choose your nearest Gloveda Revive Ayur-Medi cosmetic clinic. Addresses, phone numbers, opening hours and booking for every location, starting in South Bazar, Kannur, Kerala.",
  path: "/clinics",
});

/** Groups clinics by state, then city, keeping the admin's sort order inside each. */
function groupByPlace(clinics: PublicClinic[]) {
  const byState = new Map<string, Map<string, PublicClinic[]>>();
  for (const c of clinics) {
    const cities = byState.get(c.state) ?? new Map<string, PublicClinic[]>();
    cities.set(c.city, [...(cities.get(c.city) ?? []), c]);
    byState.set(c.state, cities);
  }
  return [...byState.entries()].map(([state, cities]) => ({ state, cities: [...cities.entries()].map(([city, list]) => ({ city, list })) }));
}

export default async function ClinicsPage() {
  const clinics = await getPublishedClinics();
  const groups = groupByPlace(clinics);
  const cityCount = new Set(clinics.map((c) => c.city)).size;

  return (
    <>
      <JsonLd data={[itemListLd("Gloveda Revive clinics", clinics.map((c) => ({ name: c.name, path: `/clinics/${c.slug}` }))), faqLd(clientFaqs)]} />
      <PageHero
        title="Choose your Revive clinic"
        lead={`${clinics.length === 1 ? `Our first clinic is in ${clinics[0].city}.` : `${clinics.length} clinics in ${cityCount} towns.`} Every clinic has the same doctor-led protocols and our own formulations.`}
        trail={[{ name: "Clinics", path: "/clinics" }]}
      >
        {groups.length > 0 && (
          <nav aria-label="Jump to a town">
            <ul className="flex flex-wrap gap-2">
              {groups.flatMap((g) =>
                g.cities.map(({ city }) => (
                  <li key={city}>
                    <a
                      href={`#${city.toLowerCase().replace(/\s+/g, "-")}`}
                      className="inline-flex min-h-11 items-center rounded-pill border border-rule bg-paper px-5 text-sm text-ink transition-colors duration-[var(--dur-short)] hover:border-ink"
                    >
                      {city}
                    </a>
                  </li>
                )),
              )}
            </ul>
          </nav>
        )}
      </PageHero>

      <Section className="!pt-[var(--space-2xl)]">
        {clinics.length === 0 ? (
          <p className="lead text-muted">Our first clinics are opening soon.</p>
        ) : clinics.length === 1 ? (
          <FeaturedClinicCard c={clinics[0]} />
        ) : (
          <div className="grid gap-20">
            {groups.map((g) => (
              <div key={g.state} className="grid gap-10">
                {groups.length > 1 && <h2>{g.state}</h2>}
                <div className="grid gap-6 md:grid-cols-2">
                {g.cities.map(({ city, list }) => (
                  <section key={city} id={city.toLowerCase().replace(/\s+/g, "-")} aria-label={city} className="grid scroll-mt-28 gap-6" data-reveal>
                    {list.map((c) => (
                      <ClinicCard key={c.id} c={c} />
                    ))}
                  </section>
                ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section tone="paper-2">
        <FaqRows items={clientFaqs} title="Before you book" id="clients-faq" />
      </Section>

      <Section tone="ink" size="s">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-[var(--gap-columns)]">
          <h2 className="text-section text-on-ink lg:col-span-8">No Revive clinic in your town yet?</h2>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href="/#partner" variant="on-ink">
              Open one with us
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
