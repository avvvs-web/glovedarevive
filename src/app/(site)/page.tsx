import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { FeatureGrid } from "@/components/feature-grid";
import { benefitIcons, pathwayIcons, pillarIcons } from "@/components/icon-sets";
import { JsonLd } from "@/components/json-ld";
import { PhotoHero } from "@/components/photo-hero";
import { FaqRows } from "@/components/sections";
import { ButtonLink, Section, SectionHead, TextLink, Words } from "@/components/ui";
import { partnerFaqs } from "@/content/faq";
import { partner, pillars, site } from "@/content/site";
import { categories, treatments, type TreatmentCategory } from "@/content/treatments";
import { getPublishedClinics } from "@/lib/clinics";
import { faqLd, pageMetadata } from "@/lib/seo";

const homeMeta = pageMetadata({
  title: "Gloveda Revive | Partner With a 105-Year-Old Ayurveda House",
  description:
    "Open a Gloveda Revive Ayur-Medi cosmetic clinic, or add a Gloveda Revive treatment room to your premium Ayurvedic hospital and treatment centre. Proprietary formulations from Arya Vaidya Vilasini Vaidya Sala (est. 1921), doctor-supported protocols and training.",
  path: "/",
});
// The home title already carries the brand, so skip the "%s | Gloveda Revive" template.
export const metadata = { ...homeMeta, title: { absolute: homeMeta.title as string } };



export default async function PartnershipHome() {
  const clinics = await getPublishedClinics();
  const keys = Object.keys(categories) as TreatmentCategory[];

  return (
    <>
      <JsonLd data={faqLd(partnerFaqs)} />

      {/* Hero: Poster, the photograph fills the screen; text on its darker right side */}
      <PhotoHero src="/images/doctor-led-facial.jpg" alt="A Gloveda doctor treating a client's skin with a medi-facial wand" side="right" position="35% 50%" labelledBy="hero-title">
        <div className="container grid min-h-[calc(100svh-5rem)] content-end pt-24 pb-[var(--section-gap-s)] lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:content-center lg:gap-[var(--gap-columns)]">
          <div className="grid gap-8 lg:col-span-6 lg:col-start-7">
            <h1 id="hero-title" className="text-on-ink" data-hero-item suppressHydrationWarning>
              <Words text="Bring Gloveda Revive to your town" />
            </h1>
            <p className="lead text-on-ink" data-hero-item suppressHydrationWarning>
              A 105-year Ayurvedic legacy, equipped with time tested formulations, protocols and training.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4" data-hero-item suppressHydrationWarning>
              <ButtonLink href="#partner" variant="on-ink">
                Start a partnership
              </ButtonLink>
              <TextLink href="/clinics" className="text-on-ink">
                Find a Revive clinic
              </TextLink>
            </div>
          </div>
        </div>
      </PhotoHero>

      {/* Client door: anyone here for a treatment leaves in one click */}
      <section aria-labelledby="client-door-title" className="border-b border-rule bg-paper-2">
        <div className="container flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="client-door-title" className="font-body text-md font-semibold text-ink">
            Here for a treatment?
          </h2>
          <ul className="flex flex-wrap items-center gap-2">
            {clinics.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/clinics/${c.slug}`}
                  className="inline-flex min-h-11 items-center rounded-pill border border-ink px-5 text-sm font-semibold text-ink transition-colors duration-[var(--dur-short)] hover:bg-ink hover:text-paper"
                >
                  Book in {c.city}
                </Link>
              </li>
            ))}
            <li>
              <TextLink href="/treatments" className="px-3 text-sm">
                See the treatment menu
              </TextLink>
            </li>
          </ul>
        </div>
      </section>

      {/* Who we partner with: Grid */}
      <Section aria-labelledby="pathways-title">
        <div className="grid gap-12">
          <SectionHead id="pathways-title" title="Three ways to partner" lead={partner.lead} />
          <FeatureGrid items={partner.pathways} icons={pathwayIcons} />
        </div>
      </Section>

      {/* The brand partners carry: Statement and pillars on the charcoal ground */}
      <Section tone="ink" aria-labelledby="heritage-title">
        <div className="grid gap-16">
          <div className="grid gap-8">
            <h2 id="heritage-title" className="max-w-[26ch] text-display-s text-on-ink">
              Your centre carries a name Kerala has trusted since 1921.
            </h2>
            <p className="lead text-on-ink-muted">
              Gloveda comes from {site.legalParent}, Kozhikode. Every formulation is made in its own manufacturing unit.
            </p>
          </div>
          <FeatureGrid items={pillars} icons={pillarIcons} surface="ink" />
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href="#partner" className="text-teal hover:text-on-ink">
              Start a partnership conversation
            </TextLink>
            <TextLink href={site.parentUrl} className="text-teal hover:text-on-ink">
              Read the story of the Vaidya Sala
            </TextLink>
          </div>
        </div>
      </Section>

      {/* What partners get: Rows */}
      <Section tone="paper-2" aria-labelledby="benefits-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-8 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <SectionHead id="benefits-title" title="What every partner receives" />
            <figure className="photo-frame relative m-0 hidden aspect-[4/5] overflow-hidden rounded-card bg-paper-3 lg:block">
              <Image
                src="/images/ayurvedic-formulations.jpg"
                alt="Gloveda Ayurvedic oils and formulations in clay vessels on a brass plate"
                fill
                sizes="(min-width: 1024px) 30vw, 0px"
                className="object-cover"
              />
            </figure>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8" data-reveal>
            {partner.benefits.map((b, i) => {
              const Icon = benefitIcons[i];
              return (
                <li
                  key={b.title}
                  className={`grid content-start gap-4 rounded-tile border border-rule bg-paper p-6 md:p-8${i === partner.benefits.length - 1 && partner.benefits.length % 2 ? " sm:col-span-2" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-field bg-teal-soft text-accent">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="text-title">{b.title}</h3>
                  </div>
                  <p className="text-muted">{b.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* The portfolio: Grid of the three categories with their photographs */}
      <Section aria-labelledby="portfolio-title">
        <div className="grid gap-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <SectionHead
              id="portfolio-title"
              title={`${treatments.length} treatments, ready to run`}
              lead="Doctor-led Ayur-Medi facial treatments, hair and scalp therapies and revive therapies, with our own formulations."
              className="lg:col-span-8"
            />
            <div className="lg:col-span-4 lg:text-right">
              <TextLink href="/treatments">See the full treatment menu</TextLink>
            </div>
          </div>
          <ul className="grid gap-x-[var(--gap-columns)] gap-y-12 md:grid-cols-3" data-reveal>
            {keys.map((key) => {
              const cat = categories[key];
              const count = treatments.filter((t) => t.category === key).length;
              return (
                <li key={key} className="group relative grid content-start gap-4">
                  <figure className="photo-frame relative m-0 aspect-[4/5] overflow-hidden rounded-card bg-paper-3">
                    <Image src={cat.image.src} alt={cat.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </figure>
                  <h3 className="text-title">
                    <Link href={`/treatments#${key}`} className="after:absolute after:inset-0 group-hover:text-accent">
                      {cat.pitch.title}
                    </Link>
                  </h3>
                  <p className="text-muted">
                    {cat.pitch.intro} <span className="num whitespace-nowrap">{count} treatments.</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* Questions: Rows */}
      <Section tone="paper-2">
        <FaqRows items={partnerFaqs} title="Partnership questions" id="home-faq" />
      </Section>

      {/* The close: the partner enquiry */}
      <section id="partner" aria-labelledby="partner-title" className="section bg-paper">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-8 lg:col-span-5">
            <h2 id="partner-title" className="text-ink">
              Start a partnership conversation
            </h2>
            <p className="lead text-muted">Tell us about your location. We will share the partnership model, costs and timelines.</p>
            <dl className="grid gap-1 border-t border-rule pt-4">
              <dt className="text-sm text-muted">Prefer to talk? Call or WhatsApp</dt>
              <dd>
                <a href={`tel:${site.partnerPhoneE164}`} className="font-display text-section text-ink transition-colors hover:text-accent">
                  {site.partnerPhone}
                </a>
              </dd>
            </dl>
          </div>
          <div className="rounded-sheet border border-rule bg-paper p-6 text-ink shadow-lift sm:p-10 lg:col-span-7">
            <EnquiryForm kind="partner" />
          </div>
        </div>
      </section>
    </>
  );
}
