import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { Section, Tag } from "@/components/ui";
import { partner } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Partner with Gloveda Revive: Open an Ayurvedic Clinic",
  description:
    "Open a Gloveda Revive Ayur-Medi cosmetic clinic or add a Revive treatment room to your salon, spa or wellness centre. Proven formulations, doctor-supported SOPs and training.",
  path: "/partner",
});

export default function PartnerPage() {
  return (
    <>
      <PageHero title={partner.title} lead={partner.lead} trail={[{ name: "Partner", path: "/partner" }]}>
        <ul className="flex flex-wrap gap-2" aria-label="Who we partner with">
          {partner.pathways.map((p) => (
            <li key={p}>
              <Tag tone="ink">{p}</Tag>
            </li>
          ))}
        </ul>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="grid content-start gap-8 lg:col-span-5">
            <h2>What you get</h2>
            <ul className="grid border-t border-rule">
              {partner.benefits.map((b) => (
                <li key={b.title} className="grid gap-1 border-b border-rule py-5">
                  <h3 className="text-title">{b.title}</h3>
                  <p className="text-muted">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div id="enquire" className="rounded-card bg-paper-2 p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-section">Start a conversation</h2>
            <p className="mt-3 mb-8 text-muted">Tell us about your location and we will share the partnership model, costs and timelines.</p>
            <EnquiryForm kind="partner" />
          </div>
        </div>
      </Section>
    </>
  );
}
