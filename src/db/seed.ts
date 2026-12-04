import bcrypt from "bcryptjs";
import { and, count, eq, sql } from "drizzle-orm";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";

type AnyDb = PgliteDatabase<typeof schema>;

/** The flagship, from the official AVVVS clinic page. Hours from the content review of 28 November 2026. */
export const kozhikodeClinic: schema.NewClinic = {
  slug: "kozhikode",
  name: "Gloveda Revive Kozhikode",
  kind: "clinic",
  status: "published",
  tagline: "Where Gloveda Revive was first established, at AVVVS Ayur Speciality Clinic",
  description:
    "Gloveda Revive Kozhikode is located at AVVVS Ayur Speciality Clinic, opposite Kozhikode Railway Station, and offers the full menu of doctor-led Ayur-Medi facials, hair and scalp therapies, and hand, foot and eye revive rituals.",
  addressLine1: "AVVVS Ayur Speciality Clinic, 3rd floor, Kaloor Central",
  addressLine2: "Annie Hall Road, opposite Kozhikode Railway Station",
  locality: "Annie Hall Road",
  city: "Kozhikode",
  state: "Kerala",
  postalCode: "673002",
  country: "IN",
  phone: "+91 99469 29448",
  whatsapp: "919946929448",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=AVVVS+Ayur+Speciality+Clinic+Kaloor+Central+Annie+Hall+Road+Kozhikode+673002",
  openingHours: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" }],
  services: [],
  imageUrl: "/images/doctor-led-facial.jpg",
  imageAlt: "A Gloveda doctor treating a client's skin with a medi-facial wand",
  featured: true,
  sortOrder: 0,
};

/** The Kannur clinic, from the brochure. Hours from the content review of 28 November 2026. */
export const kannurClinic: schema.NewClinic = {
  slug: "kannur",
  name: "Gloveda Revive Kannur",
  kind: "clinic",
  status: "published",
  tagline: "Ayur-Medi cosmetic clinic & treatment centre in South Bazar",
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
  openingHours: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "18:00" }],
  services: [],
  imageUrl: "/images/facial-treatment-room.jpg",
  imageAlt: "Treatment room at Gloveda Revive Kannur",
  featured: true,
  sortOrder: 1,
};

/**
 * Idempotent seed: adds the Kozhikode and Kannur clinics when there are no clinics, and the
 * first admin from ADMIN_EMAIL / ADMIN_PASSWORD when there are no admins.
 */
export async function seed(db: AnyDb) {
  const [{ value: clinicCount }] = await db.select({ value: count() }).from(schema.clinics);
  if (clinicCount === 0) {
    await db.insert(schema.clinics).values([kozhikodeClinic, kannurClinic]).onConflictDoNothing();
  }
  await applyContentUpdates(db);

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

/** Kozhikode descriptions the seed wrote before, replaced only if no one has edited them in the admin. */
const OLD_KOZHIKODE_DESCRIPTIONS = [
  "Gloveda Revive Kozhikode is at AVVVS Ayur Speciality Clinic, opposite Kozhikode Railway Station, with the full menu of doctor-led Ayur-Medi facials and hair and scalp therapies.",
];

/**
 * Brings the seeded clinics up to date with confirmed content on databases that
 * already exist. Never overwrites what an admin has entered: hours are set only
 * while still empty, and the description only while it is the old seed text.
 */
async function applyContentUpdates(db: AnyDb) {
  for (const c of [kozhikodeClinic, kannurClinic]) {
    await db
      .update(schema.clinics)
      .set({ openingHours: c.openingHours })
      .where(and(eq(schema.clinics.slug, c.slug), sql`${schema.clinics.openingHours} = '[]'::jsonb`));
  }
  for (const old of OLD_KOZHIKODE_DESCRIPTIONS) {
    await db
      .update(schema.clinics)
      .set({ description: kozhikodeClinic.description })
      .where(and(eq(schema.clinics.slug, kozhikodeClinic.slug), eq(schema.clinics.description, old)));
  }
}
