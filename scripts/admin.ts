/**
 * Manage admin accounts against DATABASE_URL.
 *
 *   npm run admin -- add <email> "<name>"      create an admin (prompts for nothing; password from ADMIN_PASSWORD env)
 *   npm run admin -- reset <email>             set a new password from ADMIN_PASSWORD and sign out everywhere
 *   npm run admin -- remove <email>            delete an admin (their sessions stop working immediately)
 *   npm run admin -- list
 *
 * Passwords are read from the ADMIN_PASSWORD environment variable so they never
 * appear in shell history or process listings as an argument.
 */
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL (from Vercel → Storage → Neon) before running this script.");
  const db = drizzle(neon(url), { schema });
  const [cmd, rawEmail, name] = process.argv.slice(2);
  const email = rawEmail?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const needPassword = () => {
    if (!password || password.length < 12) throw new Error("Set ADMIN_PASSWORD to at least 12 characters.");
    return bcrypt.hash(password, 12);
  };

  switch (cmd) {
    case "add":
      if (!email) throw new Error("Usage: admin add <email> <name>");
      await db.insert(schema.admins).values({ email, name: name ?? email, passwordHash: await needPassword() });
      console.log(`Added ${email}.`);
      break;
    case "reset":
      if (!email) throw new Error("Usage: admin reset <email>");
      await db
        .update(schema.admins)
        .set({ passwordHash: await needPassword(), sessionsValidAfter: new Date() })
        .where(eq(schema.admins.email, email));
      console.log(`Password reset for ${email}; existing sessions signed out.`);
      break;
    case "remove":
      if (!email) throw new Error("Usage: admin remove <email>");
      await db.delete(schema.admins).where(eq(schema.admins.email, email));
      console.log(`Removed ${email}.`);
      break;
    case "list": {
      const rows = await db.select({ email: schema.admins.email, name: schema.admins.name, lastLoginAt: schema.admins.lastLoginAt }).from(schema.admins);
      console.table(rows);
      break;
    }
    default:
      console.log("Commands: add <email> <name> | reset <email> | remove <email> | list");
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
