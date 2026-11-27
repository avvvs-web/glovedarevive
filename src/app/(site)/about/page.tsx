import Image from "next/image";
import { HeritageSeal } from "@/components/brand";
import { PageHero } from "@/components/page-hero";
import { VisitSection } from "@/components/sections";
import { CheckList, Section, SectionHead } from "@/components/ui";
import { heritage, pillars, promise, reasons, site, story } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Heritage: 105 Years of Kerala Ayurveda",
  description:
    "Gloveda Revive comes from Arya Vaidya Vilasini Vaidya Sala, Kozhikode, an Ayurvedic practice founded in 1921. Learn how a century of Ayurveda became an everyday skin and hair clinic.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero title={story.title} lead={story.lead} trail={[{ name: "Our heritage", path: "/about" }]} />

      {/* The story: prose beside the one photograph */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-8 lg:col-span-6">
            <div className="grid gap-4 text-lead text-ink">
              {story.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <CheckList items={story.points} />
          </div>
          <figure className="photo-frame relative m-0 aspect-[3/2] overflow-hidden rounded-card bg-paper-3 lg:col-span-6">
            <Image src="/images/lotus-ritual.jpg" alt="Lotus flowers and Ayurvedic preparations on a brass plate" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </figure>
        </div>
      </Section>

      {/* Timeline: a real ordered list */}
      <Section tone="paper-2" aria-labelledby="timeline-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-6 lg:col-span-4">
            <HeritageSeal className="w-24" />
            <SectionHead id="timeline-title" title="From Vaidya Sala to your street" />
          </div>
          <div className="grid gap-10 lg:col-span-8">
            <blockquote className="font-display text-display-s leading-tight text-ink">{heritage.quote}</blockquote>
            <ol className="grid border-t border-rule" data-reveal>
              {heritage.timeline.map((step) => (
                <li key={step.when} className="grid gap-1 border-b border-rule py-6 md:grid-cols-8 md:gap-[var(--gap-columns)]">
                  <h3 className="text-title md:col-span-3">{step.when}</h3>
                  <p className="text-muted md:col-span-5">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* What makes it work: two by two */}
      <Section aria-labelledby="features-title">
        <div className="grid gap-12">
          <SectionHead id="features-title" title="How a Revive visit works" lead={story.features.map((f) => f.title).join(", ") + "."} />
          <div className="grid gap-x-[var(--gap-columns)] gap-y-12 border-t border-ink pt-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {story.features.map((f) => (
              <div key={f.title} className="grid content-start gap-3">
                <h3 className="text-title">{f.subtitle}</h3>
                <p className="text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Reasons: rows */}
      <Section tone="paper-2" aria-labelledby="reasons-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <SectionHead id="reasons-title" title="Why people choose Revive" className="lg:col-span-4 lg:self-start" />
          <ul className="grid border-t border-rule lg:col-span-8" data-reveal>
            {reasons.map((r) => (
              <li key={r.title} className="grid gap-1 border-b border-rule py-6 md:grid-cols-8 md:gap-[var(--gap-columns)]">
                <h3 className="text-title md:col-span-3">{r.title}</h3>
                <p className="text-muted md:col-span-5">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Promise and pillars: on the charcoal ground */}
      <Section tone="ink" aria-labelledby="promise-title">
        <div className="grid gap-16">
          <div className="grid gap-6">
            <h2 id="promise-title" className="max-w-[18ch] text-display-s text-on-ink">
              {promise.title[0]}
              <br />
              {promise.title[1]}
            </h2>
            <p className="lead text-on-ink-muted">{promise.text}</p>
          </div>
          <div className="grid gap-x-[var(--gap-columns)] gap-y-10 border-t border-ink-rule pt-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {pillars.map((p) => (
              <div key={p.title} className="grid content-start gap-3">
                <h3 className="text-title text-teal">{p.title}</h3>
                <p className="text-on-ink-muted">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="max-w-[60ch] text-on-ink-muted">
            {site.sisterBrand.name} brings our Ayurvedic cosmetology to luxury resorts. {site.name} brings the same doctors, formulations and
            protocols to everyday clinics.
          </p>
        </div>
      </Section>
      <VisitSection />
    </>
  );
}
