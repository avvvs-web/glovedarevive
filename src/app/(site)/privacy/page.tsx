import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Gloveda Revive collects and uses the details you share when you request an appointment or partnership.",
  path: "/privacy",
});

// DRAFT: review with a lawyer for India's DPDP Act before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" trail={[{ name: "Privacy", path: "/privacy" }]} />
      <Section>
        <div className="grid max-w-[68ch] gap-4 text-muted [&_h2]:mt-8 [&_h2]:text-title [&_h2]:text-ink">
          <p>
            This policy explains what {site.name} ({site.legalParent}) does with the information you give us on this website.
          </p>
          <h2>What we collect</h2>
          <p>
            When you request an appointment or a partnership call, we collect your name, phone number and, if you choose, your email,
            preferred clinic, treatment and message. We do not ask for medical records through this website.
          </p>
          <h2>How we use it</h2>
          <p>We use these details only to contact you about your request and to arrange your visit. We do not sell your information.</p>
          <h2>Analytics</h2>
          <p>We use privacy-friendly, cookie-free analytics from Vercel to understand which pages are useful. It does not identify you.</p>
          <h2>How long we keep it</h2>
          <p>Enquiries are kept for up to 24 months and then deleted, unless you become a client.</p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete the details you sent us, call {site.phone}
            {site.email ? ` or email ${site.email}` : ""}.
          </p>
        </div>
      </Section>
    </>
  );
}
