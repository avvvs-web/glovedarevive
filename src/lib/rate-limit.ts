import "server-only";
import { eq, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { getDb, schema } from "@/db";

/**
 * Fixed-window rate limiter stored in Postgres, so limits hold across
 * serverless instances. Good enough for low-volume forms and sign-in; move to
 * a dedicated store (e.g. Upstash) if traffic grows.
 */
export async function hit(key: string, max: number, windowMs: number): Promise<{ limited: boolean; count: number }> {
  const db = await getDb();
  const now = new Date();
  const windowStart = new Date(now.getTime() - windowMs);
  const [row] = await db
    .insert(schema.rateLimits)
    .values({ key, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: schema.rateLimits.key,
      set: {
        // Start a new window when the old one has expired; otherwise increment atomically.
        count: sql`CASE WHEN ${schema.rateLimits.windowStart} < ${windowStart} THEN 1 ELSE ${schema.rateLimits.count} + 1 END`,
        windowStart: sql`CASE WHEN ${schema.rateLimits.windowStart} < ${windowStart} THEN ${now} ELSE ${schema.rateLimits.windowStart} END`,
      },
    })
    .returning({ count: schema.rateLimits.count });
  return { limited: row.count > max, count: row.count };
}

/** Current count without incrementing. */
export async function peek(key: string, windowMs: number) {
  const db = await getDb();
  const [row] = await db.select().from(schema.rateLimits).where(eq(schema.rateLimits.key, key)).limit(1);
  if (!row || Date.now() - row.windowStart.getTime() > windowMs) return 0;
  return row.count;
}

export async function reset(key: string) {
  const db = await getDb();
  await db.delete(schema.rateLimits).where(eq(schema.rateLimits.key, key));
}

/** Client IP. On Vercel `x-real-ip` is set by the platform and cannot be spoofed by the client. */
export async function clientIp() {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
