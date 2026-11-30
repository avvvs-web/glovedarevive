import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Gloveda Revive collects, uses, keeps and protects the details you share when you request an appointment or partnership.",
  path: "/privacy",
});

/** A fact the business still has to supply: shows as a dashed blank, never as invented text. */
function Blank({ children }: { children: string }) {
  return <span className="fill">{children}</span>;
}

// DRAFT of 30 November 2026 for review by a qualified lawyer in India. Not legal advice.
// Source text and notes: legal/privacy-policy.md. Written from the code: keep it in step with
// legal/data-inventory.md whenever a form field, script or service is added.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" trail={[{ name: "Privacy", path: "/privacy" }]} />
      <Section>
        <div className="grid max-w-[68ch] gap-4 text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mt-8 [&_h2]:text-title [&_h2]:text-ink [&_li]:ml-5 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2">
          <p>
            This policy explains how {site.name} handles your personal data when you use this website. {site.name} is a brand of{" "}
            {site.legalParent}, registered at <Blank>registered address to be confirmed</Blank> (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Under
            India&rsquo;s Digital Personal Data Protection Act, 2023 we are the Data Fiduciary for this data.
          </p>

          <h2>What we collect and why</h2>
          <ul>
            <li>
              <strong className="text-ink">Appointment requests:</strong> your name, phone number and, if you choose, your email, preferred
              clinic, treatment and a message. We use them to call you back and arrange your visit.
            </li>
            <li>
              <strong className="text-ink">Partnership enquiries:</strong> your name, phone number, business or property name, a message about
              your location and, if you choose, your email. We use them to reply about a partnership.
            </li>
            <li>
              <strong className="text-ink">Protecting the website:</strong> to stop automated spam and password guessing, we briefly count
              requests from each internet (IP) address. We store only a scrambled form of the address, and delete it within about 24 hours.
            </li>
            <li>
              <strong className="text-ink">Analytics:</strong> Vercel Web Analytics and Speed Insights count page visits and measure loading
              speed without cookies. We see only totals, such as how many people opened a page and which countries visits came from. They do
              not tell us who you are.
            </li>
          </ul>
          <p>
            Please don&rsquo;t send health conditions, medical history or test results through the website. The doctor will ask about your
            health at the clinic. We do not sell your data, use it for advertising, or use it to make automated decisions about you.
          </p>

          <h2>Who sees it</h2>
          <p>
            Our clinic and partnership staff, who need it to contact you, and our service providers, who handle it only on our instructions:
            Vercel Inc. (website hosting and analytics) and Neon (our database). We share data with authorities only where the law requires it.
          </p>

          <h2>Where it is processed</h2>
          <p>
            The servers that run this website are in the United States. Our database is in <Blank>database region to be confirmed</Blank>.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Appointment and partnership requests are deleted automatically 24 months after you send them, or sooner if you ask us to delete
            them. If you become a client, your treatment records are kept by the clinic, separately from this website.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us for a summary of the personal data we hold about you, ask us to correct or erase it, withdraw consent you have
            given, and nominate someone to act for you if you die or cannot act yourself. You can also complain to us, and then to the Data
            Protection Board of India. To use any of these rights, contact our Grievance Officer below. We may need to confirm who you are
            first.
          </p>

          <h2>Children</h2>
          <p>
            This website is meant for adults. If you are under 18, please ask a parent or guardian to contact the clinic for you. If we learn
            we hold a child&rsquo;s details without a parent&rsquo;s or guardian&rsquo;s consent, we will delete them.
          </p>

          <h2>Security</h2>
          <p>
            The website uses encrypted connections. Staff sign in with individual accounts, passwords are stored only as secure hashes,
            repeated failed sign-ins are blocked, and changes in the admin area are recorded. If a personal data breach affects you, we will
            tell you and the Data Protection Board as the law requires.
          </p>

          <h2>Cookies</h2>
          <p>
            This website does not place cookies for visitors. See our <Link href="/cookies">cookie notice</Link>.
          </p>

          <h2>Grievance Officer and contact</h2>
          <p>
            Grievance Officer: <Blank>name, email and phone to be confirmed</Blank>. You can also call {site.phone}
            {site.email ? ` or email ${site.email}` : ""}.
          </p>

          <h2>Changes to this policy</h2>
          <p>When we change this policy, we update the date below.</p>
          <p className="mt-8 text-sm">
            Last updated: <Blank>date of publication</Blank>
          </p>
        </div>
      </Section>
    </>
  );
}
