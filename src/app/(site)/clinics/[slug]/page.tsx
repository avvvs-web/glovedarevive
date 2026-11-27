import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeritageSeal } from "@/components/brand";
import { BookingBar } from "@/components/booking-bar";
import { ConcernCounter } from "@/components/concern-counter";
import { JsonLd } from "@/components/json-ld";
import { FaqRows, VisitSection } from "@/components/sections";
import { TreatmentMenu } from "@/components/treatment-menu";
import { Breadcrumbs, Section, SectionHead, TextLink, Words } from "@/components/ui";
import { faqs } from "@/content/faq";
import { site, specialityClinics } from "@/content/site";
import { categories, concernMap, getTreatment, shortName, treatments, type TreatmentCategory } from "@/content/treatments";
import { clinicWhatsapp, formatAddress, formatHours, getPublishedClinic, getPublishedClinics } from "@/lib/clinics";
import { breadcrumbLd, clinicLd, faqLd, pageMetadata } from "@/lib/seo";

// Unknown clinic slugs render on first visit (then cache), so this route may block.
export const instant = false;

export async function generateStaticParams() {
  const clinics = await getPublishedClinics();
  // At least one param is required to prerender; new clinics render on first visit, then cache.
  return clinics.length ? clinics.map((c) => ({ slug: c.slug })) : [{ slug: "kannur" }];
}

export async function generateMetadata({ params }: PageProps<"/clinics/[slug]">) {
  const { slug } = await params;
  const c = await getPublishedClinic(slug);
  if (!c) return {};
  return pageMetadata({
    title: `Ayurvedic Skin & Hair Clinic in ${c.city}`,
    description: `${c.name}: doctor-led Ayurvedic facials, hair fall and scalp treatments at ${formatAddress(c)}. Call ${c.phone} to book.`,
    path: `/clinics/${c.slug}`,
    image: c.imageUrl ?? undefined,
  });
}

/**
 * A clinic's own page: the concern counter books with this clinic's WhatsApp,
 * the menu shows only what this clinic offers, and the close carries its
 * address, hours and phone. Every clinic added in the admin gets this page.
 */
export default async function ClinicPage({ params }: PageProps<"/clinics/[slug]">) {
  const { slug } = await params;
  const c = await getPublishedClinic(slug);
  if (!c) notFound();

  const offered = c.services.length ? treatments.filter((t) => c.services.includes(t.slug)) : treatments;
  const offeredSlugs = new Set(offered.map((t) => t.slug));
  const whatsapp = clinicWhatsapp(c, site.whatsapp);
  const hours = formatHours(c.openingHours);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Clinics", path: "/clinics" },
    { name: c.city, path: `/clinics/${c.slug}` },
  ];

  const counter = concernMap
    .filter(({ slug: s }) => offeredSlugs.has(s))
    .map(({ concern, slug: s }) => {
      const t = getTreatment(s)!;
      return { concern, treatment: { slug: t.slug, name: t.name, summary: t.summary } };
    });
  const menu = (Object.keys(categories) as TreatmentCategory[])
    .map((key) => ({
      key,
      label: categories[key].label,
      items: offered.filter((t) => t.category === key).map((t) => ({ slug: t.slug, name: shortName(t), summary: t.summary, price: t.priceFrom })),
    }))
    .filter((g) => g.items.length > 0);

  const qa = [
    { q: `Where is ${c.name}?`, a: `${c.name} is at ${formatAddress(c)}.` },
    { q: `How do I book at ${c.name}?`, a: `Call or WhatsApp ${c.phone}, or send the booking form on this page and the clinic will call you back.` },
    {
      q: `What are the opening hours of ${c.name}?`,
      a: hours.length ? hours.map((h) => `${h.days}: ${h.time}`).join(". ") + "." : `Please call ${c.phone} to check today's timings.`,
    },
    ...faqs.filter((f) => /natural|perform|results/i.test(f.q)),
  ];

  return (
    <>
      <JsonLd data={[clinicLd(c), faqLd(qa), breadcrumbLd(trail)]} />

      {/* Hero: Counter, booking with this clinic is the visual */}
      <section className="on-ink" aria-labelledby="hero-title" data-hero>
        <div className="container grid items-center gap-[var(--space-2xl)] pt-8 pb-[var(--section-gap-s)] lg:min-h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="grid content-center gap-8">
            <Breadcrumbs trail={trail} />
            <h1 id="hero-title" className="text-on-ink" data-hero-item suppressHydrationWarning>
              <Words text={`Ayurvedic skin and hair care in ${c.city}`} />
            </h1>
            <p className="lead text-on-ink-muted" data-hero-item suppressHydrationWarning>{c.tagline ?? "Doctor-led facials and scalp therapies from a 105-year-old Ayurveda house."}</p>
            <HeritageSeal className="w-14" />
          </div>
          {counter.length > 0 && (
            <div data-hero-item suppressHydrationWarning>
              <ConcernCounter options={counter} whatsapp={whatsapp} />
            </div>
          )}
        </div>
      </section>

      {/* The menu: Switcher, only what this clinic offers */}
      <Section aria-labelledby="menu-title">
        <div className="grid gap-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-[var(--gap-columns)]">
            <SectionHead
              id="menu-title"
              title={`${offered.length} treatments in ${c.city}`}
              lead={c.description ?? "Every treatment is doctor-led and uses our own Ayurvedic formulations."}
              className="lg:col-span-8"
            />
            <div className="lg:col-span-4 lg:text-right">
              <TextLink href="/treatments">See every treatment with photos</TextLink>
            </div>
          </div>
          <TreatmentMenu groups={menu} />
        </div>
      </Section>

      {/* Formulations: one photograph with its fact */}
      <section aria-labelledby="formulations-title" className="pb-[var(--section-gap)]">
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
            <h2 id="formulations-title" className="text-section">
              Made in Kozhikode
            </h2>
            <p className="text-muted">
              Every formulation comes from the AVVS manufacturing unit in Kozhikode, which has made Ayurvedic medicines for over a century.
            </p>
          </div>
        </div>
      </section>

      {/* Speciality clinics: Rows */}
      <Section tone="paper-2" aria-labelledby="speciality-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <SectionHead id="speciality-title" title="Ayurveda beyond the face" lead="Speciality clinics run by our physicians." className="lg:col-span-4 lg:self-start" />
          <ul className="border-t border-rule lg:col-span-8" data-reveal>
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
      </Section>

      {/* Heritage: Statement */}
      <Section aria-labelledby="heritage-title">
        <div className="grid gap-8 lg:ml-[calc((100%+var(--gap-columns))/6)]">
          <h2 id="heritage-title" className="max-w-[24ch] text-display-s text-ink">
            Arya Vaidya Vilasini Vaidya Sala has treated Kerala since 1921. Revive brings its medicines to {c.city}.
          </h2>
          <TextLink href="/about">Read the story of the Vaidya Sala</TextLink>
        </div>
      </Section>

      {/* Questions: Rows */}
      <Section tone="paper-2">
        <FaqRows items={qa} title={`Before your visit in ${c.city}`} id="clinic-faq" />
      </Section>

      <VisitSection clinic={c} />
      <BookingBar clinicName={c.name} phone={c.phone} whatsapp={whatsapp} />
    </>
  );
}
