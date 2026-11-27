import { z } from "zod";
import { treatments } from "@/content/treatments";

const treatmentSlugs = new Set(treatments.map((t) => t.slug));
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional();

const indianPhone = z
  .string()
  .trim()
  .min(7, "Enter a phone number")
  .max(20)
  .regex(/^[+\d][\d\s-]{6,19}$/, "Use digits, spaces or dashes, e.g. +91 90744 19074");

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24-hour time, e.g. 09:30");
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/** Image sources the site can optimise and the CSP allows (see next.config.ts). */
export const IMAGE_HOSTS = [/^[a-z0-9]+\.public\.blob\.vercel-storage\.com$/, /^images\.unsplash\.com$/];
export function isAllowedImageUrl(value: string) {
  if (/^\/images\/[\w./-]+$/.test(value) && !value.includes("..")) return true;
  try {
    const u = new URL(value);
    return u.protocol === "https:" && IMAGE_HOSTS.some((re) => re.test(u.hostname));
  } catch {
    return false;
  }
}

export const clinicInput = z.object({
  name: z.string().trim().min(3, "Name is required").max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Lowercase letters, numbers and single dashes only, e.g. kochi-edappally"),
  kind: z.enum(["clinic", "spa", "wellness_centre", "partner"]),
  status: z.enum(["draft", "published"]),
  tagline: optionalText(160),
  description: optionalText(2000),
  addressLine1: z.string().trim().min(3, "Address is required").max(160),
  addressLine2: optionalText(160),
  locality: z.string().trim().min(2, "Area is required").max(80),
  city: z.string().trim().min(2, "City is required").max(80),
  state: z.string().trim().min(2).max(80),
  postalCode: z.string().trim().regex(/^\d{6}$/, "Use a 6-digit PIN code"),
  country: z.string().trim().length(2).default("IN"),
  phone: indianPhone,
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v === "" || (v.length >= 10 && v.length <= 15), "Use the full number with country code, e.g. 919074419074")
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional(),
  email: z.union([z.literal(""), z.email("Enter a valid email")]).transform((v) => (v === "" ? null : v)).nullable().optional(),
  mapUrl: z.union([z.literal(""), z.url({ protocol: /^https$/ })]).transform((v) => (v === "" ? null : v)).nullable().optional(),
  latitude: z.coerce.number().min(-90).max(90).nullable().optional(),
  longitude: z.coerce.number().min(-180).max(180).nullable().optional(),
  priceFrom: z.coerce.number().int().min(0).max(1_000_000).nullable().optional(),
  imageUrl: z
    .union([z.literal(""), z.string().refine(isAllowedImageUrl, "Upload a photo, or use an /images/ path or a Vercel Blob URL")])
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional(),
  imageAlt: optionalText(200),
  services: z.array(z.string()).transform((list) => list.filter((s) => treatmentSlugs.has(s))),
  openingHours: z
    .array(z.object({ days: z.array(z.enum(WEEKDAYS)).min(1), opens: time, closes: time }))
    .refine((rows) => rows.every((r) => r.opens < r.closes), "Closing time must be after opening time"),
  featured: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999),
});
export type ClinicInput = z.infer<typeof clinicInput>;

export const enquiryInput = z.object({
  kind: z.enum(["booking", "partner", "general"]),
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: indianPhone,
  email: z.union([z.literal(""), z.email("Enter a valid email")]).transform((v) => (v === "" ? null : v)).optional(),
  clinicId: z.union([z.literal(""), z.uuid()]).transform((v) => (v === "" ? null : v)).optional(),
  treatment: optionalText(120),
  organisation: optionalText(160),
  message: optionalText(1500),
  // Honeypot: real people leave this empty.
  website: z.string().max(0).optional(),
});

export const loginInput = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(1).max(200),
});

/** Turns a clinic name into a URL slug: "Revive Kochi (Edappally)" → "revive-kochi-edappally". */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
