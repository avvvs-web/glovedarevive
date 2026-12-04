import type { Metadata } from "next";
import { site } from "@/content/site";
import { treatments, type Treatment } from "@/content/treatments";
import { formatAddress, type PublicClinic } from "@/lib/clinics";

/**
 * Shortens text for a meta description without cutting a word in half: it ends at the last full sentence
 * that fits, or failing that at the last whole word, followed by an ellipsis.
 */
export function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max);
  const sentence = head.match(/^.*[.!?](?=\s|$)/);
  if (sentence && sentence[0].length >= max * 0.6) return sentence[0];
  return `${head.slice(0, max - 1).replace(/[\s,;:–—-]+\S*$/, "")}…`;
}

/** The share card drawn by app/opengraph-image.tsx. A page that sets openGraph replaces the layout's, so it is listed again here. */
const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}): Metadata {
  const short = clip(description, 155);
  const share = clip(description, 200);
  return {
    title,
    description: short,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description: share,
      siteName: site.name,
      locale: "en_IN",
      images: [image ? { url: image } : defaultImage],
    },
    twitter: { card: "summary_large_image", title, description: share, images: [image ?? defaultImage.url] },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

const orgId = `${site.url}/#organization`;
const parentId = `${site.url}/#avvs`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": parentId,
        name: site.legalParent,
        alternateName: site.parentShort,
        foundingDate: String(site.founded),
        address: {
          "@type": "PostalAddress",
          streetAddress: site.headOffice.street,
          addressLocality: site.headOffice.locality,
          addressRegion: site.headOffice.region,
          postalCode: site.headOffice.postalCode,
          addressCountry: site.headOffice.country,
        },
      },
      {
        "@type": ["Organization", "MedicalOrganization"],
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: absoluteUrl("/brand/icon-512.png"),
        description: site.description,
        slogan: site.tagline,
        telephone: site.phoneE164,
        ...(site.email ? { email: site.email } : {}),
        parentOrganization: { "@id": parentId },
        medicalSpecialty: ["Dermatology", "Ayurveda"],
        knowsAbout: ["Ayurveda", "Ayurvedic cosmetology", "Ayurvedic facials", "Hair fall treatment", "Panchakarma", "Prakriti"],
        sameAs: [...site.social],
      },
      {
        "@type": "Organization",
        name: site.sisterBrand.name,
        url: site.sisterBrand.url,
        parentOrganization: { "@id": parentId },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
    ],
  };
}

function offerCatalog(list: Treatment[]) {
  return {
    "@type": "OfferCatalog",
    name: "Gloveda Revive treatments",
    itemListElement: list.map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: t.name, url: absoluteUrl(`/treatments/${t.slug}`) },
      ...(t.priceFrom ? { priceSpecification: { "@type": "PriceSpecification", price: t.priceFrom, priceCurrency: "INR", minPrice: t.priceFrom } } : {}),
    })),
  };
}

const dayMap: Record<string, string> = {
  Monday: "https://schema.org/Monday",
  Tuesday: "https://schema.org/Tuesday",
  Wednesday: "https://schema.org/Wednesday",
  Thursday: "https://schema.org/Thursday",
  Friday: "https://schema.org/Friday",
  Saturday: "https://schema.org/Saturday",
  Sunday: "https://schema.org/Sunday",
};

/** LocalBusiness data for one clinic: drives map packs and "near me" answers. */
export function clinicLd(c: PublicClinic) {
  const offered = c.services.length ? treatments.filter((t) => c.services.includes(t.slug)) : treatments;
  return {
    "@context": "https://schema.org",
    "@type": c.kind === "spa" ? ["HealthAndBeautyBusiness", "DaySpa"] : ["MedicalClinic", "HealthAndBeautyBusiness"],
    "@id": absoluteUrl(`/clinics/${c.slug}#place`),
    name: c.name,
    url: absoluteUrl(`/clinics/${c.slug}`),
    description: c.description ?? site.description,
    image: c.imageUrl ? (c.imageUrl.startsWith("http") ? c.imageUrl : absoluteUrl(c.imageUrl)) : undefined,
    telephone: c.phone,
    ...(c.email ? { email: c.email } : {}),
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    parentOrganization: { "@id": orgId },
    address: {
      "@type": "PostalAddress",
      streetAddress: [c.addressLine1, c.addressLine2].filter(Boolean).join(", "),
      addressLocality: c.city,
      addressRegion: c.state,
      postalCode: c.postalCode,
      addressCountry: c.country,
    },
    ...(c.latitude != null && c.longitude != null
      ? { geo: { "@type": "GeoCoordinates", latitude: c.latitude, longitude: c.longitude } }
      : {}),
    ...(c.mapUrl ? { hasMap: c.mapUrl } : {}),
    ...(c.openingHours.length
      ? {
          openingHoursSpecification: c.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days.map((d) => dayMap[d]),
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    medicalSpecialty: "Ayurveda",
    hasOfferCatalog: offerCatalog(offered),
    areaServed: { "@type": "City", name: c.city },
    keywords: `Ayurvedic clinic ${c.city}, Ayurvedic facial ${c.city}, hair fall treatment ${c.city}, ${formatAddress(c)}`,
  };
}

export function treatmentLd(t: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/treatments/${t.slug}#service`),
    name: t.name,
    serviceType: t.category === "hair" ? "Ayurvedic hair and scalp treatment" : "Ayurvedic cosmetic treatment",
    description: t.description,
    url: absoluteUrl(`/treatments/${t.slug}`),
    image: absoluteUrl(t.image.src),
    provider: { "@id": orgId },
    areaServed: { "@type": "State", name: "Kerala" },
    audience: { "@type": "PeopleAudience", healthCondition: t.concerns.map((c) => ({ "@type": "MedicalCondition", name: c })) },
    ...(t.priceFrom
      ? { offers: { "@type": "Offer", price: t.priceFrom, priceCurrency: "INR", availability: "https://schema.org/InStock" } }
      : {}),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: absoluteUrl(b.path) })),
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}
