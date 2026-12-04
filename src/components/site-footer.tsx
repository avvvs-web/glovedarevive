import Link from "next/link";
import { medicalDisclaimer, site } from "@/content/site";
import { getPublishedClinics } from "@/lib/clinics";
import { HeritageSeal, IsoBadge, Logo } from "./brand";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const groups = [
  {
    title: "For clients",
    links: [
      { href: "/clinics", label: "Book a treatment" },
      { href: "/treatments", label: "Treatments" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "For partners",
    links: [
      { href: "/#partner", label: "Partner with us" },
      { href: "/", label: "Partnership" },
      { href: "/about", label: "Our heritage" },
      { href: site.sisterBrand.url, label: site.sisterBrand.name },
    ],
  },
];

const linkClass = "inline-flex min-h-11 items-center text-on-ink-muted transition-colors duration-[var(--dur-short)] hover:text-on-ink";

/**
 * Index footer (a real sitemap: two audiences and the clinic list): brand on
 * the left, then "For clients", "For partners" and "Clinics" columns, and a
 * bottom bar with the medical disclaimer and legal links.
 */
export async function SiteFooter() {
  const clinics = await getPublishedClinics();
  return (
    <footer className="on-ink">
      <div className="container grid gap-12 border-t border-on-ink/10 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
        {/* Brand */}
        <div className="grid content-start gap-6 sm:col-span-2 lg:col-span-4">
          <Logo size="lg" />
          <p className="max-w-[36ch] text-sm text-on-ink-muted">
            An Ayur-Medi cosmetic clinic franchise from the house of {site.legalParent}, practising Ayurveda in Kozhikode since {site.founded}.
          </p>
          <p className="text-sm text-on-ink-muted">
            Part of the Gloveda family:{" "}
            {site.family.map((f, i) => (
              <span key={f.url}>
                {i ? " · " : ""}
                <a href={f.url} className="underline-offset-4 transition-colors hover:text-on-ink hover:underline">
                  {f.name}
                </a>
              </span>
            ))}
          </p>
          <div className="flex items-center gap-4">
            <HeritageSeal className="w-14 text-on-ink" />
            <IsoBadge className="size-16 text-on-ink" />
          </div>
        </div>

        {/* Links for each audience */}
        <nav aria-label="Footer" className="grid gap-10 sm:col-span-2 sm:grid-cols-2 lg:col-span-4">
          {groups.map((group) => (
            <div key={group.title} className="grid content-start gap-2">
              <h2 className="font-body text-sm font-semibold text-on-ink">{group.title}</h2>
              <ul className="grid text-sm">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Clinics */}
        <div className="grid content-start gap-2 sm:col-span-2 lg:col-span-4">
          <h2 className="font-body text-sm font-semibold text-on-ink">Clinics</h2>
          <ul className="grid gap-5 text-sm">
            {clinics.map((c) => (
              <li key={c.id} className="grid gap-1">
                <Link href={`/clinics/${c.slug}`} className={`${linkClass} font-medium !text-on-ink hover:!text-teal`}>
                  {c.name}
                </Link>
                <address className="not-italic text-on-ink-muted">
                  {c.addressLine1}, {c.city} {c.postalCode}
                </address>
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center text-on-ink-muted transition-colors hover:text-on-ink">
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-on-ink/10">
        <div className="container grid gap-4 py-6 text-xs text-on-ink-muted lg:grid-cols-12 lg:items-center lg:gap-[var(--gap-columns)]">
          <p className="max-w-[72ch] lg:col-span-8">{medicalDisclaimer}</p>
          <p className="flex flex-wrap items-center gap-x-6 lg:col-span-4 lg:justify-end">
            <span>
              © <Year /> {site.name}
            </span>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-on-ink">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-on-ink">
              Terms
            </Link>
            <Link href="/cookies" className="inline-flex min-h-11 items-center hover:text-on-ink">
              Cookies
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
