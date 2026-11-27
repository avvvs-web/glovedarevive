import Image from "next/image";
import Link from "next/link";
import { HeritageSeal } from "@/components/brand";
import { ConcernCounter } from "@/components/concern-counter";
import { JsonLd } from "@/components/json-ld";
import { FaqRows, VisitSection } from "@/components/sections";
import { TreatmentMenu } from "@/components/treatment-menu";
import { Section, SectionHead, TextLink } from "@/components/ui";
import { faqs } from "@/content/faq";
import { site, specialityClinics } from "@/content/site";
import { categories, concernMap, getTreatment, shortName, treatments, type TreatmentCategory } from "@/content/treatments";
import { faqLd } from "@/lib/seo";

const homeFaqs = faqs.slice(0, 5);

export default function HomePage() {
  const counter = concernMap.map(({ concern, slug }) => {
    const t = getTreatment(slug)!;
    return { concern, treatment: { slug: t.slug, name: t.name, summary: t.summary } };
  });
  const menu = (Object.keys(categories) as TreatmentCategory[]).map((key) => ({
    key,
    label: categories[key].label,
    items: treatments
      .filter((t) => t.category === key)
      .map((t) => ({ slug: t.slug, name: shortName(t), summary: t.summary, price: t.priceFrom })),
  }));

  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />

      {/* Hero: Counter: the booking is the visual */}
      <section className="on-ink" aria-labelledby="hero-title">
        <div className="container grid items-center gap-[var(--space-2xl)] pt-10 pb-[var(--section-gap-s)] lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-12">
          <div className="grid content-center gap-8">
            <h1 id="hero-title" className="text-on-ink">
              Ayurvedic skin and hair care in Kannur
            </h1>
            <p className="lead text-on-ink-muted">Doctor-led facials and scalp therapies from a 105-year-old Ayurveda house.</p>
            <HeritageSeal className="w-14" />
          </div>
          <ConcernCounter options={counter} whatsapp={site.whatsapp} />
        </div>
      </section>

      {/* The menu: Switcher */}
      <Section aria-labelledby="menu-title">
        <div className="grid gap-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <SectionHead
              id="menu-title"
              title={`${treatments.length} treatments, one house formulary`}
              lead="Every treatment is doctor-led and uses our own Ayurvedic formulations."
              className="lg:col-span-8"
            />
            <div className="lg:col-span-4 lg:text-right">
              <TextLink href="/treatments">See every treatment with photos</TextLink>
            </div>
          </div>
          <TreatmentMenu groups={menu} />
        </div>
      </Section>

      {/* The room: one photograph with its fact */}
      <section aria-label="Our formulations" className="pb-[var(--section-gap)]">
        <div className="container grid gap-6 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <figure className="photo-frame relative m-0 aspect-[3/2] overflow-hidden rounded-card bg-paper-3 lg:col-span-8">
            <Image
              src="/images/lotus-ritual.jpg"
              alt="Lotus flowers, brass lamps and Ayurvedic preparations on a ritual plate"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </figure>
          <div className="grid content-start gap-4 lg:col-span-4">
            <h2 className="text-section">Made in Kozhikode</h2>
            <p className="text-muted">
              Every formulation comes from the AVVS manufacturing unit in Kozhikode, which has made Ayurvedic medicines for over a century.
            </p>
          </div>
        </div>
      </section>

      {/* Speciality clinics: Rows */}
      <Section tone="paper-2" aria-labelledby="speciality-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <SectionHead
            id="speciality-title"
            title="Ayurveda beyond the face"
            lead="Speciality clinics run by our physicians."
            className="lg:col-span-4 lg:self-start"
          />
          <ul className="border-t border-rule lg:col-span-8">
            {specialityClinics.map((s) => (
              <li key={s.slug} className="grid gap-1 border-b border-rule py-6 md:grid-cols-8 md:gap-[var(--gap-columns)]">
                <h3 className="text-title md:col-span-3">
                  <Link href={`/ayurveda-centre#${s.slug}`} className="hover:text-accent">
                    {s.name}
                  </Link>
                </h3>
                <p className="text-muted md:col-span-5">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 lg:ml-[calc((100%+var(--gap-columns))/3)]">
          <TextLink href="/ayurveda-centre">Visit the Ayurveda centre</TextLink>
        </div>
      </Section>

      {/* Heritage: Statement */}
      <Section aria-labelledby="heritage-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid gap-8 lg:col-span-10 lg:col-start-3">
            <h2 id="heritage-title" className="max-w-[24ch] text-display-s text-ink">
              Arya Vaidya Vilasini Vaidya Sala has treated Kerala since 1921. Revive brings its medicines to your neighbourhood.
            </h2>
            <TextLink href="/about">Read the story of the Vaidya Sala</TextLink>
          </div>
        </div>
      </Section>

      {/* Questions: Rows */}
      <Section tone="paper-2">
        <FaqRows items={homeFaqs} />
        <div className="mt-10 lg:ml-[calc((100%+var(--gap-columns))/3)]">
          <TextLink href="/faq">Read all {faqs.length} questions</TextLink>
        </div>
      </Section>

      <VisitSection />
    </>
  );
}
