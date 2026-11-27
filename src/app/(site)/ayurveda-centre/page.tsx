import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { VisitSection } from "@/components/sections";
import { CheckList, Section, SectionHead } from "@/components/ui";
import { clinicOffers, specialityClinics } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ayurveda Centre: Panchakarma, Pain, Headache & Women's Health",
  description:
    "Gloveda Revive's Ayurvedic centre runs speciality clinics for headache, pain management, women's health, skin and hair care, obesity management and Panchakarma therapies.",
  path: "/ayurveda-centre",
});

export default function AyurvedaCentrePage() {
  return (
    <>
      <PageHero
        title="Speciality Ayurveda clinics"
        lead="Our physicians treat everyday health concerns with classical Ayurveda and medicines from our own 100+ year-old manufacturing unit."
        trail={[{ name: "Ayurveda centre", path: "/ayurveda-centre" }]}
      />
      <Section>
        <ul className="grid border-t border-rule" data-reveal>
          {specialityClinics.map((s) => (
            <li key={s.slug} id={s.slug} className="grid gap-2 border-b border-rule py-8 md:grid-cols-12 md:gap-[var(--gap-columns)]">
              <h2 className="text-section md:col-span-5">{s.name}</h2>
              <p className="lead text-muted md:col-span-6 md:col-start-7 md:self-center">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="paper-2">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <figure className="photo-frame relative m-0 aspect-[2/3] max-h-[40rem] overflow-hidden rounded-card bg-paper-3 lg:col-span-5">
            <Image src="/images/ayurvedic-formulations.jpg" alt="Gloveda Ayurvedic oils and formulations in clay vessels on a brass plate" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </figure>
          <div className="grid gap-8 lg:col-span-6 lg:col-start-7">
            <SectionHead title="Medicines from our own unit" lead="Quality Ayurvedic medicines from our 100+ year-old trusted manufacturing unit, for purity, authenticity and consistency." />
            <CheckList items={clinicOffers} />
          </div>
        </div>
      </Section>
      <VisitSection heading="Book a consultation" />
    </>
  );
}
