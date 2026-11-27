import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { JsonLd } from "@/components/json-ld";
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
    "Open a Gloveda Revive Ayur-Medi cosmetic clinic, or add a Revive treatment room to your salon, spa or Ayurveda centre. Proprietary formulations from Arya Vaidya Vilasini Vaidya Sala (est. 1921), doctor-supported protocols and training.",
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

      {/* Hero: Stage, the text beside a large photograph */}
      <section className="on-ink" aria-labelledby="hero-title" data-hero>
        <div className="container grid items-center gap-[var(--space-2xl)] pt-10 pb-[var(--section-gap-s)] lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="grid content-center gap-8">
            <h1 id="hero-title" className="text-on-ink" data-hero-item suppressHydrationWarning>
              <Words text="Bring Gloveda Revive to your town" />
            </h1>
            <p className="lead text-on-ink-muted" data-hero-item suppressHydrationWarning>A 105-year-old Ayurveda house, with formulations, protocols and training ready.</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4" data-hero-item suppressHydrationWarning>
              <ButtonLink href="#partner" variant="on-ink">
                Start a partnership
              </ButtonLink>
              <Link href="/clinics" className="font-semibold text-on-ink underline decoration-ink-rule underline-offset-4 hover:decoration-teal">
                Find a Revive clinic
              </Link>
            </div>
          </div>
          <figure className="photo-frame relative m-0 aspect-[4/3] overflow-hidden rounded-card bg-ink-2 lg:aspect-auto lg:h-[min(68dvh,40rem)]" data-hero-media suppressHydrationWarning>
            <Image
              src="/images/doctor-led-facial.jpg"
              alt="A Gloveda doctor treating a client's skin with a medi-facial wand"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </section>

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
              <Link href="/treatments" className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-accent underline underline-offset-4 hover:text-ink">
                See the treatment menu
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Who we partner with: Grid */}
      <Section aria-labelledby="pathways-title">
        <div className="grid gap-12">
          <SectionHead id="pathways-title" title="Four ways to partner" lead={partner.lead} />
          <ul className="grid gap-x-[var(--gap-columns)] gap-y-10 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {partner.pathways.map((p) => (
              <li key={p.title} className="grid content-start gap-3">
                <h3 className="text-title">{p.title}</h3>
                <p className="text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What partners get: Rows */}
      <Section tone="paper-2" aria-labelledby="benefits-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <SectionHead id="benefits-title" title="What every partner receives" className="lg:col-span-4 lg:self-start" />
          <ul className="border-t border-rule lg:col-span-8" data-reveal>
            {partner.benefits.map((b) => (
              <li key={b.title} className="grid gap-1 border-b border-rule py-6 md:grid-cols-8 md:gap-[var(--gap-columns)]">
                <h3 className="text-title md:col-span-3">{b.title}</h3>
                <p className="text-muted md:col-span-5">{b.text}</p>
              </li>
            ))}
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
              lead="Doctor-led Ayur-Medi facials, hair and scalp therapies and short revive rituals, with our own formulations."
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
                      {cat.title}
                    </Link>
                  </h3>
                  <p className="text-muted">
                    {cat.intro} <span className="num whitespace-nowrap">{count} treatments.</span>
                  </p>
                </li>
              );
            })}
          </ul>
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
          <ul className="grid gap-x-[var(--gap-columns)] gap-y-10 border-t border-ink-rule pt-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {pillars.map((p) => (
              <li key={p.title} className="grid content-start gap-3">
                <h3 className="text-title text-teal">{p.title}</h3>
                <p className="text-on-ink-muted">{p.text}</p>
              </li>
            ))}
          </ul>
          <TextLink href="/about" className="text-teal hover:text-on-ink">
            Read the story of the Vaidya Sala
          </TextLink>
        </div>
      </Section>

      {/* Questions: Rows */}
      <Section tone="paper-2">
        <FaqRows items={partnerFaqs} title="Partnership questions" id="home-faq" />
      </Section>

      {/* The close: the partner enquiry */}
      <section id="partner" aria-labelledby="partner-title" className="on-ink section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-8 lg:col-span-5">
            <h2 id="partner-title" className="text-on-ink">
              Start a partnership conversation
            </h2>
            <p className="lead text-on-ink-muted">Tell us about your location. We will share the partnership model, costs and timelines.</p>
            <dl className="grid gap-1 border-t border-ink-rule pt-4">
              <dt className="text-sm text-on-ink-muted">Prefer to talk? Call or WhatsApp</dt>
              <dd>
                <a href={`tel:${site.phoneE164}`} className="font-display text-section text-on-ink hover:text-teal">
                  {site.phone}
                </a>
              </dd>
            </dl>
          </div>
          <div className="on-paper rounded-card bg-paper p-6 text-ink sm:p-10 lg:col-span-7">
            <EnquiryForm kind="partner" />
          </div>
        </div>
      </section>
    </>
  );
}
