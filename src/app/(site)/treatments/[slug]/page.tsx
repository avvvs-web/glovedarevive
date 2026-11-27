import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TreatmentCard } from "@/components/cards";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { FaqRows, VisitSection } from "@/components/sections";
import { ButtonLink, CheckList, Tag, TextLink } from "@/components/ui";
import { site } from "@/content/site";
import { categories, getTreatment, shortName, treatments } from "@/content/treatments";
import { faqLd, pageMetadata, treatmentLd } from "@/lib/seo";


export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) return {};
  return pageMetadata({
    title: `${shortName(t)} in Kannur`,
    description: `${t.summary} Doctor-led Ayurvedic treatment at Gloveda Revive for ${t.concerns.join(", ").toLowerCase()}.`,
    path: `/treatments/${t.slug}`,
    image: t.image.src,
  });
}

async function TreatmentContent({ params }: Pick<PageProps<"/treatments/[slug]">, "params">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();

  const name = shortName(t);
  const related = treatments.filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 3);
  const qa = [
    { q: `What is the ${name}?`, a: t.description },
    {
      q: `Who is the ${name} for?`,
      a: `It is designed for people concerned about ${t.concerns.join(", ").toLowerCase()}. Your Gloveda Revive doctor will confirm it suits your skin or scalp before you start.`,
    },
    {
      q: `How much does the ${name} cost?`,
      a: t.priceFrom
        ? `The ${name} starts from ₹${t.priceFrom.toLocaleString("en-IN")} at Gloveda Revive. Course packages are available.`
        : `Gloveda Revive keeps prices accessible for regular care. Call or WhatsApp ${site.phone} for today's price.`,
    },
    { q: `Is the ${name} natural?`, a: "Yes. It uses 100% natural Ayurvedic formulations made in our own 100+ year-old manufacturing unit, applied under a doctor's supervision." },
  ];

  return (
    <>
      <JsonLd data={[treatmentLd(t), faqLd(qa)]} />
      <PageHero
        media={t.image}
        title={name}
        lead={t.summary}
        trail={[
          { name: "Treatments", path: "/treatments" },
          { name, path: `/treatments/${t.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, I'd like to book the ${name}.`)}`} variant="on-ink" target="_blank" rel="noopener">
            Book on WhatsApp
          </ButtonLink>
          <ButtonLink href="#book" variant="on-ink-quiet">
            Request a call back
          </ButtonLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-12 lg:col-span-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
            <p className="lead max-w-[62ch] text-ink lg:col-span-6">{t.description}</p>
            <dl className="grid gap-8 border-t border-rule pt-8 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:pt-0">
              <div className="grid content-start gap-3">
                <dt className="text-sm font-semibold text-ink">Helps with</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {t.concerns.map((c) => (
                      <li key={c}>
                        <Tag>{c}</Tag>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="grid content-start gap-3">
                <dt className="text-sm font-semibold text-ink">What it involves</dt>
                <dd>
                  <CheckList items={t.involves} />
                </dd>
              </div>
              <div className="grid content-start gap-1">
                <dt className="text-sm font-semibold text-ink">Category</dt>
                <dd className="text-muted">{categories[t.category].title}</dd>
              </div>
              <div className="grid content-start gap-1">
                <dt className="text-sm font-semibold text-ink">Price</dt>
                <dd className="text-muted">
                  {t.priceFrom ? <span className="num">From ₹{t.priceFrom.toLocaleString("en-IN")}</span> : "Call for today's price"}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-paper-2">
        <div className="container">
          <FaqRows items={qa} title={`About the ${name}`} id="qa-title" />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="container grid gap-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title">More {categories[t.category].label.toLowerCase()} treatments</h2>
              <TextLink href="/treatments">See all treatments</TextLink>
            </div>
            <div className="grid gap-x-[var(--gap-columns)] gap-y-16 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
              {related.map((r) => (
                <TreatmentCard key={r.slug} t={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <VisitSection defaultTreatment={name} heading={`Book the ${name}`} />
    </>
  );
}

/**
 * The URL is read inside Suspense, so an unlisted slug gets an instant shell
 * and then streams in (and is cached), per the Next 16 ISR guide.
 */
export default function Page(props: PageProps<"/treatments/[slug]">) {
  return (
    <Suspense fallback={<HeroFallback />}>
      <TreatmentContent params={props.params} />
    </Suspense>
  );
}

function HeroFallback() {
  return <div className="on-ink min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-5rem)]" aria-busy="true" />;
}
