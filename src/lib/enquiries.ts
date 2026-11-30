import "server-only";
import { eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { audit } from "./auth";

/**
 * Finds enquiries by a person's name, phone or email, for access, correction
 * and erasure requests. Phone matching ignores spaces and punctuation, so
 * "90744 19074" finds "+91 9074419074". Returns null for an empty query.
 */
export function enquirySearchCondition(query: string): SQL | null {
  const q = query.trim().slice(0, 100);
  if (q.length < 2) return null;
  const escaped = q.replace(/[\\%_]/g, (c) => `\\${c}`);
  const conditions: SQL[] = [ilike(schema.enquiries.name, `%${escaped}%`), ilike(schema.enquiries.email, `%${escaped}%`)];
  const digits = q.replace(/\D/g, "");
  if (digits.length >= 4) {
    conditions.push(sql`regexp_replace(${schema.enquiries.phone}, '\\D', '', 'g') LIKE ${`%${digits}%`}`);
  }
  return or(...conditions)!;
}

/**
 * Permanently deletes one enquiry (erasure request or data clean-up) and
 * records who did it. The audit row holds only the enquiry's id, never the
 * person's details. Returns false if the enquiry did not exist.
 */
export async function deleteEnquiry(adminId: string, id: string) {
  const db = await getDb();
  const [row] = await db.delete(schema.enquiries).where(eq(schema.enquiries.id, id)).returning({ id: schema.enquiries.id });
  if (!row) return false;
  await audit(adminId, "delete", "enquiry", id);
  return true;
}
