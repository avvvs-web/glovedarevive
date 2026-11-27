import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { FaqRows, VisitSection } from "@/components/sections";
import { Section } from "@/components/ui";
import { faqs } from "@/content/faq";
import { faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Gloveda Revive: treatments, prices, booking, results, Ayurvedic formulations, Panchakarma and how Revive differs from Gloveda Experience.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <PageHero
        title="Questions people ask before their first visit"
        lead="Can't find yours? Call or WhatsApp the clinic."
        trail={[{ name: "FAQ", path: "/faq" }]}
      />
      <Section>
        <div className="lg:ml-[calc((100%+var(--gap-columns))/3)]">
          <FaqRows headless />
        </div>
      </Section>
      <VisitSection />
    </>
  );
}
