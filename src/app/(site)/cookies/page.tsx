import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cookie Notice",
  description: "What the Gloveda Revive website stores on your device: no tracking or advertising cookies.",
  path: "/cookies",
});

// DRAFT of 27 November 2026 for review by a qualified lawyer in India. Not legal advice.
// Written from the code: the only cookie is the admin session cookie set in src/lib/auth.ts;
// analytics are Vercel Web Analytics and Speed Insights, which do not set cookies.
// Update this page whenever a script, embed or SDK is added to the site.
export default function CookiesPage() {
  return (
    <>
      <PageHero title="Cookie notice" trail={[{ name: "Cookies", path: "/cookies" }]} />
      <Section>
        <div className="grid max-w-[68ch] gap-4 text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mt-8 [&_h2]:text-title [&_h2]:text-ink">
          <p>
            Cookies are small files a website stores in your browser. This notice explains what the {site.name} website stores on your device.
          </p>

          <h2>Visitors: no cookies</h2>
          <p>
            Browsing this website, booking a treatment or sending a partnership enquiry does not place any cookies on your device. We do not
            use advertising, social media or cross-site tracking cookies.
          </p>

          <h2>Staff sign-in</h2>
          <p>
            When clinic staff sign in to the admin area, we set one cookie that keeps them signed in. It is needed for the sign-in to work,
            cannot be read by page scripts, and expires after 8 hours or when they sign out.
          </p>
          <div className="overflow-x-auto rounded-field border border-rule">
            <table className="w-full text-left text-sm">
              <thead className="bg-paper-2 text-ink">
                <tr>
                  <th className="p-3 font-semibold">Name</th>
                  <th className="p-3 font-semibold">Purpose</th>
                  <th className="p-3 font-semibold">Lasts</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-rule">
                  <td className="p-3 font-semibold text-ink">__Host-gr_admin</td>
                  <td className="p-3">Keeps a staff member signed in to the admin area</td>
                  <td className="p-3">8 hours</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Analytics without cookies</h2>
          <p>
            We count page visits and measure loading speed with Vercel Web Analytics and Speed Insights. They do not set cookies, and we use
            the results only as totals, such as how many people opened a page and which countries
            visits came from.
          </p>

          <h2>Other websites</h2>
          <p>
            Links to WhatsApp, Google Maps and other sites take you to services that may set their own cookies under their own policies.
          </p>

          <h2>Your choices</h2>
          <p>
            You can block or delete cookies in your browser settings. The public website works without them; staff need the sign-in cookie
            to use the admin area.
          </p>

          <h2>More information</h2>
          <p>
            See our <Link href="/privacy">privacy policy</Link> and <Link href="/terms">terms of use</Link>, or call {site.phone}.
          </p>
        </div>
      </Section>
    </>
  );
}
