"use server";

import { and, eq, ne } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { audit, authenticate, clearSessionCookie, currentAdminId, requireAdmin, revokeSessions, setSessionCookie } from "@/lib/auth";
import { z } from "zod";
import { CLINICS_TAG, clinicTag } from "@/lib/clinics";
import { deleteEnquiry } from "@/lib/enquiries";
import { clinicInput, loginInput, WEEKDAYS } from "@/lib/validation";

/* ---------------- Auth ---------------- */

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginInput.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: "Enter your email and password." };
  const result = await authenticate(parsed.data.email, parsed.data.password);
  if (!result.ok) return { error: result.error };
  await setSessionCookie(result.id);
  await audit(result.id, "login", "admin", result.id);
  redirect("/admin");
}

export async function logout() {
  const id = await currentAdminId();
  if (id) {
    await revokeSessions(id);
    await audit(id, "logout", "admin", id);
  }
  await clearSessionCookie();
  redirect("/admin/login");
}

/* ---------------- Clinics ---------------- */

export type ClinicFormState = { error?: string; fieldErrors?: Record<string, string>; saved?: boolean };

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

function readHours(formData: FormData) {
  const rows: { days: string[]; opens: string; closes: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const days = formData.getAll(`hours.${i}.days`).map(String);
    const opens = String(formData.get(`hours.${i}.opens`) ?? "");
    const closes = String(formData.get(`hours.${i}.closes`) ?? "");
    if (days.length || opens || closes) rows.push({ days, opens, closes });
  }
  return rows;
}

const numberOrNull = (v: FormDataEntryValue | null) => (v === null || String(v).trim() === "" ? null : String(v));

async function uploadImage(file: File, slug: string): Promise<{ url?: string; error?: string }> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { error: "Photo upload is not configured. Paste an image URL instead." };
  if (!IMAGE_TYPES.has(file.type)) return { error: "Upload a JPG, PNG, WebP or AVIF image." };
  if (file.size > MAX_IMAGE_BYTES) return { error: "Images must be 4 MB or smaller." };
  const { put } = await import("@vercel/blob");
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const blob = await put(`clinics/${slug}.${ext}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
  return { url: blob.url };
}

/** Create (no id) or update (with id) a clinic. */
export async function saveClinic(id: string | null, _prev: ClinicFormState, formData: FormData): Promise<ClinicFormState> {
  const admin = await requireAdmin();

  const parsed = clinicInput.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    kind: formData.get("kind"),
    status: formData.get("status"),
    tagline: formData.get("tagline") ?? "",
    description: formData.get("description") ?? "",
    addressLine1: formData.get("addressLine1"),
    addressLine2: formData.get("addressLine2") ?? "",
    locality: formData.get("locality"),
    city: formData.get("city"),
    state: formData.get("state"),
    postalCode: formData.get("postalCode"),
    country: "IN",
    phone: formData.get("phone"),
    whatsapp: formData.get("whatsapp") ?? "",
    email: formData.get("email") ?? "",
    mapUrl: formData.get("mapUrl") ?? "",
    latitude: numberOrNull(formData.get("latitude")),
    longitude: numberOrNull(formData.get("longitude")),
    priceFrom: numberOrNull(formData.get("priceFrom")),
    imageUrl: formData.get("imageUrl") ?? "",
    imageAlt: formData.get("imageAlt") ?? "",
    services: formData.getAll("services").map(String),
    openingHours: readHours(formData).map((r) => ({ ...r, days: r.days.filter((d) => (WEEKDAYS as readonly string[]).includes(d)) })),
    featured: formData.get("featured") === "on",
    sortOrder: formData.get("sortOrder") || 0,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    return { error: "Please fix the highlighted fields.", fieldErrors };
  }
  const data = parsed.data;
  const db = await getDb();

  // Slug must be unique (also enforced by a DB unique constraint).
  const clash = await db
    .select({ id: schema.clinics.id })
    .from(schema.clinics)
    .where(id ? and(eq(schema.clinics.slug, data.slug), ne(schema.clinics.id, id)) : eq(schema.clinics.slug, data.slug))
    .limit(1);
  if (clash.length) return { error: "Another clinic already uses this URL.", fieldErrors: { slug: "Choose a different URL slug" } };

  const photo = formData.get("photo");
  if (photo instanceof File && photo.size > 0) {
    const up = await uploadImage(photo, data.slug);
    if (up.error) return { error: up.error, fieldErrors: { photo: up.error } };
    data.imageUrl = up.url ?? null;
  }

  let oldSlug: string | undefined;
  let savedId = id;
  if (id) {
    const [existing] = await db.select({ slug: schema.clinics.slug }).from(schema.clinics).where(eq(schema.clinics.id, id)).limit(1);
    if (!existing) return { error: "This clinic no longer exists." };
    oldSlug = existing.slug;
    await db.update(schema.clinics).set({ ...data, updatedAt: new Date() }).where(eq(schema.clinics.id, id));
    await audit(admin.id, "update", "clinic", id);
  } else {
    const [row] = await db.insert(schema.clinics).values(data).returning({ id: schema.clinics.id });
    savedId = row.id;
    await audit(admin.id, "create", "clinic", row.id);
  }

  updateTag(CLINICS_TAG);
  updateTag(clinicTag(data.slug));
  if (oldSlug && oldSlug !== data.slug) updateTag(clinicTag(oldSlug));

  if (!id) redirect(`/admin/clinics/${savedId}?created=1`);
  return { saved: true };
}

export async function deleteClinic(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (formData.get("confirm") !== "DELETE") redirect(`/admin/clinics/${id}?confirm=1`);
  const db = await getDb();
  const [row] = await db.delete(schema.clinics).where(eq(schema.clinics.id, id)).returning({ slug: schema.clinics.slug });
  if (row) {
    await audit(admin.id, "delete", "clinic", id);
    updateTag(CLINICS_TAG);
    updateTag(clinicTag(row.slug));
  }
  redirect("/admin/clinics?deleted=1");
}

export async function setClinicStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status") === "published" ? "published" : "draft";
  const db = await getDb();
  const [row] = await db.update(schema.clinics).set({ status, updatedAt: new Date() }).where(eq(schema.clinics.id, id)).returning({ slug: schema.clinics.slug });
  if (row) {
    await audit(admin.id, status === "published" ? "publish" : "unpublish", "clinic", id);
    updateTag(CLINICS_TAG);
    updateTag(clinicTag(row.slug));
  }
}

/* ---------------- Enquiries ---------------- */

export async function setEnquiryStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const raw = String(formData.get("status"));
  const status = raw === "contacted" || raw === "closed" ? raw : "new";
  const db = await getDb();
  await db.update(schema.enquiries).set({ status }).where(eq(schema.enquiries.id, id));
  await audit(admin.id, `enquiry:${status}`, "enquiry", id);
  refresh();
}

/** Permanently delete one enquiry, e.g. for an erasure request. Audited. */
export async function removeEnquiry(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const back = String(formData.get("back") ?? "/admin/enquiries");
  if (!z.uuid().safeParse(id).success) redirect("/admin/enquiries");
  const deleted = await deleteEnquiry(admin.id, id);
  // Only redirect within the enquiries page.
  const target = back.startsWith("/admin/enquiries") ? back : "/admin/enquiries";
  redirect(`${target}${target.includes("?") ? "&" : "?"}${deleted ? "deleted=1" : "missing=1"}`);
}
