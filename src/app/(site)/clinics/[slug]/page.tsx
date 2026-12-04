import Image from "next/image";
import { notFound } from "next/navigation";
import { SpecialityBento } from "@/components/speciality-bento";
import { Suspense } from "react";
import { HeritageSeal } from "@/components/brand";
import { BookingBar } from "@/components/booking-bar";
import { ConcernCounter } from "@/components/concern-counter";
import { JsonLd } from "@/components/json-ld";
import { PhotoHero } from "@/components/photo-hero";
import { FaqRows, VisitSection } from "@/components/sections";
import { TreatmentMenu } from "@/components/treatment-menu";
import { Breadcrumbs, ButtonLink, MoreChevron, moreLinkClass, Section, SectionHead, TextLink, Words } from "@/components/ui";
import { faqs } from "@/content/faq";
import { site } from "@/content/site";
import { categories, concernMap, getTreatment, shortName, treatments, type TreatmentCategory } from "@/content/treatments";
import { clinicWhatsapp, formatAddress, formatHours, getPublishedClinic, getPublishedClinics } from "@/lib/clinics";
import { breadcrumbLd, clinicLd, faqLd, pageMetadata } from "@/lib/seo";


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
    description: `${c.name}: doctor-led Ayurvedic facials, hair fall and scalp treatments, eye, hand and feet relaxation therapies at ${formatAddress(c)}. Call ${c.phone} to book.`,
    path: `/clinics/${c.slug}`,
    image: c.imageUrl ?? undefined,
  });
}

/**
 * A clinic's own page: the concern counter books with this clinic's WhatsApp,
 * the menu shows only what this clinic offers, and the close carries its
 * address, hours and phone. Every clinic added in the admin gets this page.
 */
async function ClinicContent({ params }: Pick<PageProps<"/clinics/[slug]">, "params">) {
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

      {/* Hero: Poster with the clinic's own photo; the counter panel books with this clinic */}
      <PhotoHero
        src={c.imageUrl ?? "/images/facial-treatment-room.jpg"}
        alt={c.imageAlt ?? `Inside ${c.name}`}
        side="left"
        position="60% 50%"
        labelledBy="hero-title"
      >
        <div className="container grid items-center gap-x-[var(--space-2xl)] gap-y-10 pt-8 pb-[var(--section-gap-s)] lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_auto]">
          <div className="grid content-end gap-7 lg:col-start-1 lg:row-start-1">
            <Breadcrumbs trail={trail} />
            <h1 id="hero-title" className="text-on-ink" data-hero-item suppressHydrationWarning>
              <Words text={`Ayurvedic skin and hair care in ${c.city}`} />
            </h1>
            <p className="lead text-on-ink" data-hero-item suppressHydrationWarning>
              {c.tagline ?? "Doctor-led facials and scalp therapies from a 105-year-old Ayurveda house."}
            </p>
            <HeritageSeal className="hidden w-14 lg:block" />
          </div>
          {counter.length > 0 && (
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1" data-hero-item suppressHydrationWarning>
              <ConcernCounter options={counter} whatsapp={whatsapp} />
            </div>
          )}
          {/* Fact strip: where, how to call, when */}
          <dl className="grid content-start gap-4 border-t border-ink-rule pt-5 text-sm sm:grid-cols-3 lg:col-start-1 lg:row-start-2 lg:grid-cols-1 xl:grid-cols-3" data-hero-item suppressHydrationWarning>
            <div className="grid content-start gap-1">
              <dt className="text-on-ink-muted">Address</dt>
              <dd className="text-on-ink">
                <span className="block">
                  {c.addressLine1}, {c.city}
                </span>
                {c.mapUrl && (
                  <a href={c.mapUrl} target="_blank" rel="noopener" className={`${moreLinkClass} text-teal`}>
                    Get directions
                    <MoreChevron />
                  </a>
                )}
              </dd>
            </div>
            <div className="grid content-start gap-1">
              <dt className="text-on-ink-muted">Call or WhatsApp</dt>
              <dd>
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center whitespace-nowrap text-on-ink transition-colors hover:text-teal">
                  {c.phone}
                </a>
              </dd>
            </div>
            <div className="grid content-start gap-1">
              <dt className="text-on-ink-muted">Opening hours</dt>
              <dd className="text-on-ink">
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
        </div>
      </PhotoHero>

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
              Every formulation comes from the AVVVS GMP-certified manufacturing unit in Kozhikode, which has been making Ayurvedic medicines for over a century.
            </p>
            <div>
              <ButtonLink href="#book" variant="secondary">
                Book at {c.name}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Speciality clinics: Rows */}
      <Section tone="paper-2" aria-labelledby="speciality-title">
        <div className="grid gap-10">
          <SectionHead id="speciality-title" title="Ayurveda beyond the face" lead="Speciality clinics run by our physicians at AVVVS Ayur Speciality Clinic, Kozhikode." />
          <SpecialityBento />
          <div>
            <TextLink href={site.specialityClinicUrl}>Visit AVVVS Ayur Speciality Clinic</TextLink>
          </div>
        </div>
      </Section>

      {/* Heritage: Statement */}
      <Section aria-labelledby="heritage-title">
        <div className="grid gap-8 lg:ml-[calc((100%+var(--gap-columns))/6)]">
          <h2 id="heritage-title" className="max-w-[24ch] text-display-s text-ink">
            Arya Vaidya Vilasini Vaidya Sala has treated Kerala since 1921. Revive brings its medicines and expertise to {c.city}.
          </h2>
          <TextLink href={site.parentUrl}>Read the story of the Vaidya Sala</TextLink>
        </div>
      </Section>

      {/* Questions: Rows */}
      <Section tone="paper-2">
        <FaqRows items={qa} title={`Before your visit in ${c.city}`} id="clinic-faq" />
      </Section>

      <VisitSection clinic={c} tone="paper" />
      <BookingBar clinicName={c.name} phone={c.phone} whatsapp={whatsapp} />
    </>
  );
}

/**
 * The URL is read inside Suspense, so an unlisted slug gets an instant shell
 * and then streams in (and is cached), per the Next 16 ISR guide.
 */
export default function Page(props: PageProps<"/clinics/[slug]">) {
  return (
    <Suspense fallback={<HeroFallback />}>
      <ClinicContent params={props.params} />
    </Suspense>
  );
}

function HeroFallback() {
  return <div className="on-ink min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-5rem)]" aria-busy="true" />;
}
