/**
 * Applies SQL migrations in ./drizzle to DATABASE_URL, then seeds the first
 * clinic and admin if the tables are empty. Runs in `vercel-build`.
 *   npm run db:migrate
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "../src/db/schema";
import { seed } from "../src/db/seed";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.log("[db:migrate] DATABASE_URL not set; skipping (local dev uses embedded PGlite).");
    return;
  }
  const db = drizzle(neon(url), { schema });
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seed(db as unknown as PgliteDatabase<typeof schema>);
  console.log("[db:migrate] migrations applied and seed checked.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
