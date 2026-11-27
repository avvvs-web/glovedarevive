import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, schema } from "@/db";

export const CLINICS_TAG = "clinics";
export const clinicTag = (slug: string) => `clinic:${slug}`;

/** Published clinics for the public site. Cached; admin edits call updateTag. */
export async function getPublishedClinics() {
  "use cache";
  cacheTag(CLINICS_TAG);
  cacheLife("days");
  const db = await getDb();
  return db
    .select()
    .from(schema.clinics)
    .where(eq(schema.clinics.status, "published"))
    .orderBy(asc(schema.clinics.sortOrder), asc(schema.clinics.name));
}

export async function getPublishedClinic(slug: string) {
  "use cache";
  cacheTag(CLINICS_TAG, clinicTag(slug));
  cacheLife("days");
  const db = await getDb();
  const rows = await db
    .select()
    .from(schema.clinics)
    .where(and(eq(schema.clinics.slug, slug), eq(schema.clinics.status, "published")))
    .limit(1);
  return rows[0] ?? null;
}

export type PublicClinic = Awaited<ReturnType<typeof getPublishedClinics>>[number];

export function formatAddress(c: Pick<PublicClinic, "addressLine1" | "addressLine2" | "city" | "state" | "postalCode">) {
  return [c.addressLine1, c.addressLine2, `${c.city}, ${c.state} ${c.postalCode}`].filter(Boolean).join(", ");
}

export const kindLabel: Record<PublicClinic["kind"], string> = {
  clinic: "Clinic",
  spa: "Spa",
  wellness_centre: "Wellness centre",
  partner: "Partner centre",
};

/** "Monday, Tuesday: 9:30 am to 7:00 pm" rows for display and FAQ answers. */
export function formatHours(rows: { days: string[]; opens: string; closes: string }[]) {
  const fmt = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
  };
  return rows.map((r) => ({ days: r.days.length === 7 ? "Every day" : r.days.join(", "), time: `${fmt(r.opens)} to ${fmt(r.closes)}` }));
}

/** Digits-only WhatsApp number for wa.me links, falling back to the brand line. */
export function clinicWhatsapp(c: Pick<PublicClinic, "whatsapp" | "phone">, fallback: string) {
  return c.whatsapp || c.phone.replace(/\D/g, "") || fallback;
}
