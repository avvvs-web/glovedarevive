import Image from "next/image";
import Link from "next/link";
import { nav } from "@/content/nav";
import { site } from "@/content/site";
import { getPublishedClinics } from "@/lib/clinics";
import { HeritageSeal, Logo } from "./brand";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** Colophon block: the wordmark, then who we are and where to find us as one paragraph, then the links. */
export async function SiteFooter() {
  const clinics = await getPublishedClinics();
  return (
    <footer className="on-ink pb-32 lg:pb-24">
      <div className="container grid gap-10 border-t border-ink-rule pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="grid content-start gap-6">
          <Logo size="lg" />
          <div className="flex items-center gap-4">
            <HeritageSeal className="w-12" />
            <Image src="/images/iso-certified.png" alt="ISO certified" width={168} height={78} className="h-9 w-auto rounded-card bg-paper p-1" />
          </div>
        </div>
        <div className="grid content-start gap-8">
          <p className="max-w-[62ch] text-lead leading-relaxed text-on-ink-muted">
            {site.name} is an {site.category.toLowerCase()} from the house of {site.legalParent}, {site.headOffice.street},{" "}
            {site.headOffice.locality} {site.headOffice.postalCode}, practising Ayurveda since {site.founded}.{" "}
            {clinics.map((c, i) => (
              <span key={c.id}>
                {i === 0 ? "Visit us at " : "; and at "}
                <Link href={`/clinics/${c.slug}`} className="text-on-ink underline decoration-ink-rule underline-offset-4 hover:decoration-teal">
                  {c.addressLine1}, {c.addressLine2 ? `${c.addressLine2}, ` : ""}
                  {c.city} {c.postalCode}
                </Link>
                {" "}(
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="whitespace-nowrap text-on-ink underline decoration-ink-rule underline-offset-4 hover:decoration-teal">
                  {c.phone}
                </a>
                )
              </span>
            ))}
            {clinics.length > 0 && "."}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-on-ink hover:text-teal">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-on-ink hover:text-teal">
                  Book a visit
                </Link>
              </li>
              <li>
                <a href={site.sisterBrand.url} className="text-on-ink hover:text-teal" rel="noopener">
                  {site.sisterBrand.name}, our resort brand
                </a>
              </li>
            </ul>
          </nav>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-on-ink-muted">
            <span>
              © <Year /> {site.name}
            </span>
            <Link href="/privacy" className="hover:text-on-ink">
              Privacy
            </Link>
            <Link href="/llms.txt" prefetch={false} className="hover:text-on-ink">
              Guide for AI assistants
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
