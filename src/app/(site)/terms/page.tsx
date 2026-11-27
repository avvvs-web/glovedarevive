import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui";
import { medicalDisclaimer, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms for using the Gloveda Revive website, booking requests and partnership enquiries.",
  path: "/terms",
});

/** A fact the business still has to supply: shows as a dashed blank, never as invented text. */
function Blank({ children }: { children: string }) {
  return <span className="fill">{children}</span>;
}

// DRAFT of 27 November 2026 for review by a qualified lawyer in India. Not legal advice.
// Blanks (<Blank>) are facts the business must supply before launch; see legal/compliance-gaps.md.
export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of use" trail={[{ name: "Terms", path: "/terms" }]} />
      <Section>
        <div className="grid max-w-[68ch] gap-4 text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mt-8 [&_h2]:text-title [&_h2]:text-ink">
          <p>
            These terms apply when you use this website. {site.name} is a brand of {site.legalParent} (&ldquo;we&rdquo;, &ldquo;us&rdquo;),
            registered at <Blank>registered address to be confirmed</Blank>. By using the website you agree to these terms.
          </p>

          <h2>Health information on this website</h2>
          <p>{medicalDisclaimer}</p>
          <p>Results differ from person to person. A treatment is recommended only after a doctor has assessed you at the clinic.</p>

          <h2>Booking requests</h2>
          <p>
            Sending a booking or call-back request does not confirm an appointment. A clinic will contact you to agree a time. Prices are
            confirmed by the clinic before your treatment.
          </p>

          <h2>Partnership enquiries</h2>
          <p>
            A partnership enquiry is the start of a conversation, not an offer or a franchise agreement. Any partnership is governed only
            by a separate written agreement signed by both sides.
          </p>

          <h2>Using the website fairly</h2>
          <p>
            Please give accurate details in our forms and use them only for genuine requests. Do not use the website for anything unlawful,
            try to break or overload it, or send automated form submissions.
          </p>

          <h2>Our names, logos and content</h2>
          <p>
            The Gloveda and Gloveda Revive names, logos, photographs and text on this website belong to {site.legalParent} or are used with
            permission. You may share links to our pages, but please do not copy or reuse our content or branding without written consent.
          </p>

          <h2>Other websites</h2>
          <p>
            Some links open services run by others, such as WhatsApp, Google Maps and our sister brand {site.sisterBrand.name}. Their own
            terms and privacy policies apply there.
          </p>

          <h2>Our responsibility</h2>
          <p>
            We work to keep this website accurate and available, but we cannot promise it will always be error-free or uninterrupted.
            Nothing in these terms limits any right you have, or any liability we have, that cannot be limited under Indian law.
          </p>

          <h2>Your information</h2>
          <p>
            Our <Link href="/privacy">privacy policy</Link> explains how we use the details you send us, and our{" "}
            <Link href="/cookies">cookie notice</Link> explains what this website stores on your device.
          </p>

          <h2>Changes to these terms</h2>
          <p>We may update these terms. The version on this page is the one that applies, and the date below shows when it last changed.</p>

          <h2>Law and disputes</h2>
          <p>
            These terms are governed by the laws of India. Disputes go to the courts at <Blank>city to be confirmed</Blank>.
          </p>

          <h2>Contact and grievances</h2>
          <p>
            For questions or complaints, call {site.phone}
            {site.email ? ` or email ${site.email}` : ""}. Grievance officer: <Blank>name and contact to be confirmed</Blank>.
          </p>

          <p className="mt-8 text-sm">Last updated: <Blank>date of publication</Blank></p>
        </div>
      </Section>
    </>
  );
}
