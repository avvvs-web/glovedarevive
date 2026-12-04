import { faqs } from "@/content/faq";
import { partner, site, specialityClinics } from "@/content/site";
import { categories, treatments } from "@/content/treatments";
import { formatAddress, getPublishedClinics } from "@/lib/clinics";

/**
 * /llms.txt — a plain-text brief for AI assistants (llmstxt.org convention).
 * Generated from the same content and database as the site, so it never drifts.
 */
export async function GET() {
  const clinics = await getPublishedClinics();
  const u = (p: string) => `${site.url}${p}`;

  const body = `# ${site.name}

> ${site.description}

- Category: ${site.category}
- Parent: ${site.legalParent} (${site.parentShort}), founded ${site.founded} in Kozhikode, Kerala, India
- Sister brand: ${site.sisterBrand.name} (luxury resort treatment centres) ${site.sisterBrand.url}
- Website of the Vaidya Sala: ${site.parentUrl}
- Bookings: phone or WhatsApp ${site.phone}, or ${u("/contact")}

## Partnership (for clinic owners, resorts, hospitals, treatment centres and wellness centres)
${partner.lead}
${partner.pathways.map((p) => `- ${p.title}: ${p.text}`).join("\n")}
Partners receive:
${partner.benefits.map((b) => `- ${b.title}: ${b.text}`).join("\n")}
Enquire: ${u("/#partner")} or call ${site.partnerPhone}

## Clinics
${clinics
  .map((c) => `- [${c.name}](${u(`/clinics/${c.slug}`)}): ${formatAddress(c)}. Phone ${c.phone}.${c.priceFrom ? ` Treatments from INR ${c.priceFrom}.` : ""}`)
  .join("\n")}

## Treatments
${Object.entries(categories)
  .map(
    ([key, cat]) =>
      `### ${cat.title}\n${treatments
        .filter((t) => t.category === key)
        .map((t) => `- [${t.name}](${u(`/treatments/${t.slug}`)}): ${t.summary} Helps with: ${t.concerns.join(", ")}.`)
        .join("\n")}`,
  )
  .join("\n\n")}

## Speciality Ayurveda clinics
Run by AVVVS physicians at AVVVS Ayur Speciality Clinic, Kozhikode: ${site.specialityClinicUrl}
${specialityClinics.map((s) => `- ${s.name}: ${s.text}`).join("\n")}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
- [Treatments](${u("/treatments")})
- [Clinics](${u("/clinics")})
- [Our heritage](${u("/about")})
- [FAQ](${u("/faq")})
- [Partner with us](${u("/#partner")})
- [Contact and booking](${u("/contact")})
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
