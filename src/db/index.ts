import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";
import { seed } from "./seed";

/**
 * Database access.
 *
 * - Production (Vercel): Postgres via the Neon serverless HTTP driver, using
 *   DATABASE_URL. Migrations run in the `vercel-build` step.
 * - Local development without DATABASE_URL: an embedded Postgres (PGlite)
 *   stored in ./.data, migrated and seeded automatically on first use.
 *
 * Both drivers expose the same Drizzle query API, so callers never branch.
 */
export type Db = PgliteDatabase<typeof schema>;

const g = globalThis as unknown as { __reviveDb?: Promise<Db> };

async function connect(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-http");
    return drizzle(neon(url), { schema }) as unknown as Db;
  }

  if (process.env.VERCEL) {
    throw new Error("DATABASE_URL is not set. Add a Neon Postgres database to the Vercel project.");
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");

  // `next dev` keeps one server process, so a file-backed store is safe and
  // survives restarts. Builds and `next start` use several worker processes,
  // which cannot share one PGlite directory, so they get a seeded in-memory copy.
  const persistent = process.env.NODE_ENV === "development";
  const dataDir = path.join(process.cwd(), ".data", "pglite");
  if (persistent) mkdirSync(path.dirname(dataDir), { recursive: true });
  const client = persistent ? new PGlite(dataDir) : new PGlite();
  if (persistent) {
    // `next dev` restarts its server process when next.config changes. Close the
    // database first, or the files in .data are left half-written and fail to open.
    const close = () => {
      client.close().finally(() => process.exit(0));
    };
    process.once("SIGTERM", close);
    process.once("SIGINT", close);
  }
  const db = drizzle(client, { schema });
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
  await seed(db);
  return db;
}

export function getDb(): Promise<Db> {
  if (!g.__reviveDb) {
    g.__reviveDb = connect().catch((err) => {
      g.__reviveDb = undefined;
      throw err;
    });
  }
  return g.__reviveDb;
}

export { schema };
