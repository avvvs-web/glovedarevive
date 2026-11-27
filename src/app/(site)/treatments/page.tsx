import Image from "next/image";
import { TreatmentCard } from "@/components/cards";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { VisitSection } from "@/components/sections";
import { categories, treatments, type TreatmentCategory } from "@/content/treatments";
import { itemListLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ayurvedic Facials, Hair Fall & Scalp Treatments",
  description:
    "Explore Gloveda Revive's doctor-led Ayur-Medi facials, hair fall and dandruff treatments, Eye Revive and Foot Revive. Natural Ayurvedic formulations at everyday prices in Kannur.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  const keys = Object.keys(categories) as TreatmentCategory[];
  return (
    <>
      <JsonLd data={itemListLd("Gloveda Revive treatments", treatments.map((t) => ({ name: t.name, path: `/treatments/${t.slug}` })))} />
      <PageHero
        title={`${treatments.length} treatments, one doctor's assessment first`}
        lead="Physician-formulated protocols with authentic Kerala ingredients, for face, hair, eyes and feet."
        trail={[{ name: "Treatments", path: "/treatments" }]}
      >
        <nav aria-label="Jump to category">
          <ul className="flex flex-wrap gap-2">
            {keys.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-pill border border-ink-rule px-5 text-sm text-on-ink transition-colors duration-[var(--dur-short)] hover:border-teal"
                >
                  {categories[key].label}
                  <span className="num text-on-ink-muted">{treatments.filter((t) => t.category === key).length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {keys.map((key, i) => {
        const cat = categories[key];
        const list = treatments.filter((t) => t.category === key);
        return (
          <section key={key} id={key} aria-labelledby={`${key}-title`} className={i % 2 ? "section bg-paper-2" : "section"}>
            <div className="container grid gap-12">
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
                <header className="grid content-start gap-6 lg:col-span-4">
                  <h2 id={`${key}-title`}>{cat.title}</h2>
                  <p className="lead text-muted">{cat.intro}</p>
                  <figure className="photo-frame relative m-0 aspect-[4/5] overflow-hidden rounded-card bg-paper-3">
                    <Image src={cat.image.src} alt={cat.image.alt} fill priority={i === 0} sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                  </figure>
                </header>
                <div data-reveal className={`grid content-start gap-x-[var(--gap-columns)] gap-y-12 lg:col-span-8 ${list.length % 3 === 0 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {list.map((t) => (
                    <TreatmentCard key={t.slug} t={t} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <VisitSection />
    </>
  );
}
