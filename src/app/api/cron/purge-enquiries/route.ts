import { timingSafeEqual } from "node:crypto";
import { lt } from "drizzle-orm";
import { getDb, schema } from "@/db";

/**
 * Daily retention job (vercel.json cron). Deletes enquiries older than 24
 * months, as promised in the privacy policy, and expired rate-limit rows.
 * Vercel sends `Authorization: Bearer $CRON_SECRET`.
 */
const RETENTION_MONTHS = 24;

function authorised(header: string | null) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !header) return false;
  const a = Buffer.from(header);
  const b = Buffer.from(`Bearer ${secret}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if (!authorised(request.headers.get("authorization"))) {
    return new Response("Unauthorized", { status: 401 });
  }
  const db = await getDb();
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
  const deleted = await db.delete(schema.enquiries).where(lt(schema.enquiries.createdAt, cutoff)).returning({ id: schema.enquiries.id });
  await db.delete(schema.rateLimits).where(lt(schema.rateLimits.windowStart, new Date(Date.now() - 24 * 60 * 60_000)));
  return Response.json({ deletedEnquiries: deleted.length });
}
