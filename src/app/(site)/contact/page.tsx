import { PageHero } from "@/components/page-hero";
import { VisitSection } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book an Appointment",
  description: "Book a Gloveda Revive Ayurvedic facial, hair or scalp treatment. Call or WhatsApp +91 90744 19074, or request a call back online.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book a visit"
        lead="Request a call back and the clinic will confirm a time. Not sure which treatment you need? Our doctor will advise."
        trail={[{ name: "Contact", path: "/contact" }]}
      />
      <VisitSection heading="Find the clinic" tone="paper" />
    </>
  );
}
