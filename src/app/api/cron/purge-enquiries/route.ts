import { timingSafeEqual } from "node:crypto";
import { lt } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { auditRetentionMonths } from "@/lib/retention";

/**
 * Daily retention job (vercel.json cron). Deletes enquiries older than 24
 * months, as promised in the privacy policy, expired rate-limit rows, and
 * admin audit-log rows older than AUDIT_LOG_RETENTION_MONTHS when that is set.
 * Vercel sends `Authorization: Bearer $CRON_SECRET`.
 */
const RETENTION_MONTHS = 24;
function monthsAgo(months: number) {
  const d = new Date();
  d.setMonth(d.getMonth() - months);
  return d;
}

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
  const deleted = await db
    .delete(schema.enquiries)
    .where(lt(schema.enquiries.createdAt, monthsAgo(RETENTION_MONTHS)))
    .returning({ id: schema.enquiries.id });
  await db.delete(schema.rateLimits).where(lt(schema.rateLimits.windowStart, new Date(Date.now() - 24 * 60 * 60_000)));
  const auditMonths = auditRetentionMonths();
  const auditDeleted = auditMonths
    ? await db.delete(schema.auditLog).where(lt(schema.auditLog.at, monthsAgo(auditMonths))).returning({ id: schema.auditLog.id })
    : [];
  return Response.json({ deletedEnquiries: deleted.length, deletedAuditRows: auditDeleted.length });
}
