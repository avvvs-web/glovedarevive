import bcrypt from "bcryptjs";
import { count } from "drizzle-orm";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";

type AnyDb = PgliteDatabase<typeof schema>;

/** The first Revive clinic, from the brochure. Opening hours still to confirm. */
export const kannurClinic: schema.NewClinic = {
  slug: "kannur",
  name: "Gloveda Revive Kannur",
  kind: "clinic",
  status: "published",
  tagline: "Our first Ayur-Medi cosmetic clinic & treatment centre",
  description:
    "Gloveda Revive Kannur offers the full menu of doctor-led Ayur-Medi facials, hair and scalp therapies and speciality Ayurveda clinics, in the heart of South Bazar.",
  addressLine1: "Uthamam Building, 2nd floor",
  addressLine2: "South Bazar",
  locality: "South Bazar",
  city: "Kannur",
  state: "Kerala",
  postalCode: "670002",
  country: "IN",
  phone: "+91 90744 19074",
  whatsapp: "919074419074",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Uthamam+Building+South+Bazar+Kannur+670002",
  openingHours: [],
  services: [],
  imageUrl: "/images/facial-treatment-room.jpg",
  imageAlt: "Treatment room at Gloveda Revive Kannur",
  featured: true,
  sortOrder: 0,
};

/**
 * Idempotent seed: adds the Kannur clinic when there are no clinics, and the
 * first admin from ADMIN_EMAIL / ADMIN_PASSWORD when there are no admins.
 */
export async function seed(db: AnyDb) {
  const [{ value: clinicCount }] = await db.select({ value: count() }).from(schema.clinics);
  if (clinicCount === 0) {
    await db.insert(schema.clinics).values(kannurClinic).onConflictDoNothing();
  }

  const [{ value: adminCount }] = await db.select({ value: count() }).from(schema.admins);
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (adminCount === 0 && email && password) {
    if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
    await db
      .insert(schema.admins)
      .values({ email, name: process.env.ADMIN_NAME ?? "Revive Admin", passwordHash: await bcrypt.hash(password, 12) })
      .onConflictDoNothing();
  }
}
