import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const clinicKind = pgEnum("clinic_kind", ["clinic", "spa", "wellness_centre", "partner"]);
export const publishStatus = pgEnum("publish_status", ["draft", "published"]);
export const enquiryKind = pgEnum("enquiry_kind", ["booking", "partner", "general"]);
export const enquiryStatus = pgEnum("enquiry_status", ["new", "contacted", "closed"]);

export type OpeningHours = { days: string[]; opens: string; closes: string }[];

export const clinics = pgTable(
  "clinics",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    kind: clinicKind("kind").notNull().default("clinic"),
    status: publishStatus("status").notNull().default("draft"),
    tagline: text("tagline"),
    description: text("description"),
    addressLine1: text("address_line1").notNull(),
    addressLine2: text("address_line2"),
    locality: text("locality").notNull(), // area / neighbourhood
    city: text("city").notNull(),
    state: text("state").notNull().default("Kerala"),
    postalCode: text("postal_code").notNull(),
    country: text("country").notNull().default("IN"),
    phone: text("phone").notNull(),
    whatsapp: text("whatsapp"),
    email: text("email"),
    mapUrl: text("map_url"),
    latitude: doublePrecision("latitude"),
    longitude: doublePrecision("longitude"),
    openingHours: jsonb("opening_hours").$type<OpeningHours>().notNull().default([]),
    /** Treatment slugs from src/content/treatments.ts offered at this location. */
    services: text("services").array().notNull().default(sql`'{}'::text[]`),
    priceFrom: integer("price_from"), // INR, lowest treatment price at this location
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    featured: boolean("featured").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("clinics_status_idx").on(t.status, t.sortOrder),
    check("clinics_slug_format", sql`${t.slug} ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`),
    check("clinics_price_positive", sql`${t.priceFrom} IS NULL OR ${t.priceFrom} >= 0`),
    check(
      "clinics_lat_lng_range",
      sql`(${t.latitude} IS NULL OR ${t.latitude} BETWEEN -90 AND 90) AND (${t.longitude} IS NULL OR ${t.longitude} BETWEEN -180 AND 180)`,
    ),
  ],
);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: enquiryKind("kind").notNull().default("booking"),
    status: enquiryStatus("status").notNull().default("new"),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    clinicId: uuid("clinic_id").references(() => clinics.id, { onDelete: "set null" }),
    treatment: text("treatment"),
    organisation: text("organisation"),
    message: text("message"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("enquiries_status_idx").on(t.status, t.createdAt)],
);

export const admins = pgTable("admins", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  /** Sessions issued before this moment are rejected (sign-out everywhere, password reset). */
  sessionsValidAfter: timestamp("sessions_valid_after", { withTimezone: true }).notNull().defaultNow(),
});

/** Fixed-window counters for rate limiting (sign-in failures, public form posts). */
export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull().defaultNow(),
});

/** Who changed what, for accountability on admin actions. */
export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    adminId: uuid("admin_id").references(() => admins.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: text("entity_id"),
    at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_log_at_idx").on(t.at)],
);

export type Clinic = typeof clinics.$inferSelect;
export type NewClinic = typeof clinics.$inferInsert;
export type Enquiry = typeof enquiries.$inferSelect;
