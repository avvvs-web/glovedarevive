import Image from "next/image";
import { HeritageSeal } from "@/components/brand";
import { FeatureGrid } from "@/components/feature-grid";
import { featureIcons, pillarIcons, reasonIcons } from "@/components/icon-sets";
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

      {/* A full-width photograph between the story and the timeline */}
      <section aria-label="Inside a Gloveda treatment room" className="pb-[var(--section-gap)]">
        <div className="container">
          <figure className="photo-frame relative m-0 aspect-[4/3] overflow-hidden rounded-card bg-paper-3 sm:aspect-[21/9]">
            <Image
              src="/images/facial-treatment-room.jpg"
              alt="A Gloveda doctor cleansing a client's face during a medi-facial"
              fill
              sizes="(min-width: 1440px) 1312px, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Timeline: a real ordered list */}
      <Section tone="paper-2" aria-labelledby="timeline-title">
        <div className="grid gap-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
            <div className="grid content-start gap-6 lg:col-span-4">
              <HeritageSeal className="w-24" />
              <SectionHead id="timeline-title" title="Since 1921, in Kozhikode" />
            </div>
            <blockquote className="max-w-[48ch] self-end border-l-2 border-accent pl-6 font-display text-title leading-snug text-ink lg:col-span-8">
              {heritage.quote}
            </blockquote>
          </div>
          <FeatureGrid items={heritage.timeline.map((s) => ({ title: s.when, text: s.text }))} surface="raised" ordered />
        </div>
      </Section>

      {/* What makes it work: two by two */}
      <Section aria-labelledby="features-title">
        <div className="grid gap-12">
          <SectionHead id="features-title" title="How a Revive visit works" lead={story.features.map((f) => f.title).join(", ") + "."} />
          <FeatureGrid items={story.features.map((f) => ({ title: f.subtitle, text: f.text }))} icons={featureIcons} />
        </div>
      </Section>

      {/* Reasons: rows */}
      <Section tone="paper-2" aria-labelledby="reasons-title">
        <div className="grid gap-12">
          <SectionHead id="reasons-title" title="Why people choose Revive" />
          <FeatureGrid items={reasons} icons={reasonIcons} surface="raised" />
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
          <FeatureGrid items={pillars} icons={pillarIcons} surface="ink" />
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
