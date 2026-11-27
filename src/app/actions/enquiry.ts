"use server";

import { getDb, schema } from "@/db";
import { clientIp, hit } from "@/lib/rate-limit";
import { enquiryInput } from "@/lib/validation";

const ENQUIRY_LIMIT = { max: 5, windowMs: 60 * 60_000 }; // per IP per hour

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> };

/** Public booking / partner enquiry. Validated server-side; stored for the admin inbox. */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const parsed = enquiryInput.safeParse({
    kind: formData.get("kind") ?? "booking",
    name: formData.get("name") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    clinicId: formData.get("clinicId") ?? "",
    treatment: formData.get("treatment") ?? "",
    organisation: formData.get("organisation") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    if (fieldErrors.website) return { status: "success", message: "Thank you. We'll call you shortly." };
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const data = { ...parsed.data };
  delete data.website;
  try {
    const { limited } = await hit(`enquiry:${await clientIp()}`, ENQUIRY_LIMIT.max, ENQUIRY_LIMIT.windowMs);
    if (limited) {
      return { status: "error", message: "We've received several requests from you already. Please call or WhatsApp us instead." };
    }
    const db = await getDb();
    await db.insert(schema.enquiries).values({ ...data, email: data.email ?? null, clinicId: data.clinicId ?? null });
  } catch (err) {
    console.error("[enquiry] failed to save:", err instanceof Error ? (err.cause as { code?: string } | undefined)?.code ?? err.name : "unknown");
    return { status: "error", message: "We couldn't send that right now. Please call or WhatsApp us instead." };
  }

  return {
    status: "success",
    message:
      data.kind === "partner"
        ? "Thank you. Our partnerships team will contact you within two working days."
        : "Thank you. The clinic will call you to confirm a time.",
  };
}
