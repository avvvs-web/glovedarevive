import "server-only";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb, schema } from "@/db";
import { clientIp, hit, peek, reset } from "./rate-limit";

const SESSION_COOKIE_DEV = "gr_admin";
/** `__Host-` prefix pins the cookie to this exact host over HTTPS (production only). */
export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-gr_admin" : SESSION_COOKIE_DEV;
const SESSION_HOURS = 8;
const AUDIENCE = "gloveda-revive-admin";

export const LOGIN_LIMITS = {
  perAccount: { max: 5, windowMs: 15 * 60_000 }, // per email + IP
  perIp: { max: 20, windowMs: 15 * 60_000 }, // per IP across all emails (credential stuffing)
};
let dummyHash: string | undefined;

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to a random string of at least 32 characters.");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(adminId: string) {
  return new SignJWT({ sub: adminId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .setAudience(AUDIENCE)
    .sign(secretKey());
}

/** Returns the admin id and issue time for a valid token, otherwise null. */
export async function verifySessionToken(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { audience: AUDIENCE, algorithms: ["HS256"] });
    if (typeof payload.sub !== "string" || typeof payload.iat !== "number") return null;
    return { id: payload.sub, issuedAt: payload.iat };
  } catch {
    return null;
  }
}

export async function setSessionCookie(adminId: string) {
  (await cookies()).set(SESSION_COOKIE, await signSession(adminId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });
}

/**
 * Signs the admin out everywhere: tokens issued before now stop working,
 * even if a copy of the cookie was taken.
 */
export async function revokeSessions(adminId: string) {
  const db = await getDb();
  await db.update(schema.admins).set({ sessionsValidAfter: new Date() }).where(eq(schema.admins.id, adminId));
}

export async function currentAdminId() {
  const session = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  return session?.id ?? null;
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}

/**
 * The authorisation gate. Every admin page and server action calls this:
 * it verifies the signed cookie, that the admin still exists, and that the
 * session was not revoked. Redirects to the login page otherwise.
 */
export async function requireAdmin() {
  const session = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
  const db = await getDb();
  const [admin] = await db
    .select({
      id: schema.admins.id,
      email: schema.admins.email,
      name: schema.admins.name,
      sessionsValidAfter: schema.admins.sessionsValidAfter,
    })
    .from(schema.admins)
    .where(eq(schema.admins.id, session.id))
    .limit(1);
  // JWT `iat` has one-second precision, so compare in whole seconds.
  if (!admin || session.issuedAt < Math.floor(admin.sessionsValidAfter.getTime() / 1000)) redirect("/admin/login");
  return { id: admin.id, email: admin.email, name: admin.name };
}

/** Checks credentials with rate limiting per account+IP and per IP. */
export async function authenticate(
  email: string,
  password: string,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const ip = await clientIp();
  const accountKey = `login:${email}|${ip}`;
  const ipKey = `login-ip:${ip}`;
  const { perAccount, perIp } = LOGIN_LIMITS;
  const tooMany = { ok: false as const, error: "Too many attempts. Try again in 15 minutes." };

  if ((await peek(accountKey, perAccount.windowMs)) >= perAccount.max) return tooMany;
  if ((await peek(ipKey, perIp.windowMs)) >= perIp.max) return tooMany;

  const db = await getDb();
  const [admin] = await db.select().from(schema.admins).where(eq(schema.admins.email, email)).limit(1);
  // Compare against a dummy hash when the email is unknown so timing does not reveal which emails exist.
  dummyHash ??= await bcrypt.hash("unused-dummy-password", 12);
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? dummyHash);

  if (!admin || !valid) {
    await hit(accountKey, perAccount.max, perAccount.windowMs);
    await hit(ipKey, perIp.max, perIp.windowMs);
    return { ok: false, error: "Email or password is incorrect." };
  }

  await reset(accountKey);
  await db.update(schema.admins).set({ lastLoginAt: new Date() }).where(eq(schema.admins.id, admin.id));
  return { ok: true, id: admin.id };
}

export async function audit(adminId: string, action: string, entity: string, entityId?: string) {
  const db = await getDb();
  await db.insert(schema.auditLog).values({ adminId, action, entity, entityId });
}
