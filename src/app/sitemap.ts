import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { treatments } from "@/content/treatments";
import { getPublishedClinics } from "@/lib/clinics";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const clinics = await getPublishedClinics();
  const u = (path: string) => `${site.url}${path}`;
  const staticPages: [string, number][] = [
    ["", 1],
    ["/treatments", 0.9],
    ["/clinics", 0.9],
    ["/ayurveda-centre", 0.8],
    ["/about", 0.7],
    ["/faq", 0.7],
    ["/contact", 0.8],
    ["/privacy", 0.2],
    ["/terms", 0.2],
    ["/cookies", 0.2],
  ];
  return [
    ...staticPages.map(([path, priority]) => ({ url: u(path), changeFrequency: "monthly" as const, priority })),
    ...treatments.map((t) => ({
      url: u(`/treatments/${t.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [u(t.image.src)],
    })),
    ...clinics.map((c) => ({
      url: u(`/clinics/${c.slug}`),
      lastModified: c.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
