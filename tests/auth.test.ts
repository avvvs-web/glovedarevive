import "./next-mocks";
import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { getDb, schema } from "@/db";
import { authenticate, LOGIN_LIMITS, requireAdmin, revokeSessions, SESSION_COOKIE, signSession } from "@/lib/auth";
import { hit } from "@/lib/rate-limit";
import { RedirectError, request } from "./next-mocks";

const EMAIL = "admin@revive.test";
const PASSWORD = "correct-horse-battery";
let ipCounter = 0;

beforeEach(async () => {
  // Fresh IP per test so rate-limit state never leaks between tests.
  request.ip = `198.51.100.${++ipCounter}`;
  request.cookies.clear();
});

async function adminId() {
  const db = await getDb();
  const [a] = await db.select().from(schema.admins).where(eq(schema.admins.email, EMAIL));
  return a.id;
}

// Many bcrypt (cost 12) checks per test: allow for slow machines.
describe("authenticate", { timeout: 180_000 }, () => {
  it("accepts the seeded admin with the right password", async () => {
    const r = await authenticate(EMAIL, PASSWORD);
    expect(r.ok).toBe(true);
  });

  it("gives the same error for a wrong password and an unknown email", async () => {
    const wrong = await authenticate(EMAIL, "wrong-password-123");
    const unknown = await authenticate("nobody@revive.test", "wrong-password-123");
    expect(wrong).toEqual({ ok: false, error: "Email or password is incorrect." });
    expect(unknown).toEqual(wrong);
  });

  it("locks an account+IP after 5 failures, even with the right password", async () => {
    for (let i = 0; i < LOGIN_LIMITS.perAccount.max; i++) await authenticate(EMAIL, "wrong-password-123");
    const r = await authenticate(EMAIL, PASSWORD);
    expect(r).toEqual({ ok: false, error: "Too many attempts. Try again in 15 minutes." });
  });

  it("does not lock the same account from a different IP", async () => {
    for (let i = 0; i < LOGIN_LIMITS.perAccount.max; i++) await authenticate(EMAIL, "wrong-password-123");
    request.ip = "192.0.2.200";
    expect((await authenticate(EMAIL, PASSWORD)).ok).toBe(true);
  });

  it("caps failures per IP across many emails (credential stuffing)", async () => {
    for (let i = 0; i < LOGIN_LIMITS.perIp.max; i++) await authenticate(`user${i}@revive.test`, "wrong-password-123");
    const r = await authenticate(EMAIL, PASSWORD);
    expect(r.ok).toBe(false);
  });

  it("clears the account counter after a successful login", async () => {
    for (let i = 0; i < LOGIN_LIMITS.perAccount.max - 1; i++) await authenticate(EMAIL, "wrong-password-123");
    expect((await authenticate(EMAIL, PASSWORD)).ok).toBe(true);
    for (let i = 0; i < LOGIN_LIMITS.perAccount.max - 1; i++) await authenticate(EMAIL, "wrong-password-123");
    expect((await authenticate(EMAIL, PASSWORD)).ok).toBe(true);
  });
});

describe("requireAdmin (authorisation matrix)", () => {
  it("denies an anonymous visitor", async () => {
    await expect(requireAdmin()).rejects.toThrow(RedirectError);
  });

  it("denies a tampered token", async () => {
    const token = await signSession(await adminId());
    request.cookies.set(SESSION_COOKIE, token.slice(0, -2) + (token.endsWith("A") ? "BB" : "AA"));
    await expect(requireAdmin()).rejects.toThrow(RedirectError);
  });

  it("denies a token for an admin that does not exist", async () => {
    request.cookies.set(SESSION_COOKIE, await signSession("00000000-0000-4000-8000-000000000000"));
    await expect(requireAdmin()).rejects.toThrow(RedirectError);
  });

  it("allows a valid session", async () => {
    request.cookies.set(SESSION_COOKIE, await signSession(await adminId()));
    await expect(requireAdmin()).resolves.toMatchObject({ email: EMAIL });
  });

  it("denies a session issued before sign-out everywhere", async () => {
    const id = await adminId();
    const old = await signSession(id);
    await new Promise((r) => setTimeout(r, 1100)); // JWT iat has one-second precision
    await revokeSessions(id);
    request.cookies.set(SESSION_COOKIE, old);
    await expect(requireAdmin()).rejects.toThrow(RedirectError);

    await new Promise((r) => setTimeout(r, 1100));
    request.cookies.set(SESSION_COOKIE, await signSession(id));
    await expect(requireAdmin()).resolves.toMatchObject({ id });
  });
});

describe("rate limiter", () => {
  it("counts within a window and reports when the limit is passed", async () => {
    const key = `test:${Date.now()}`;
    expect((await hit(key, 2, 60_000)).limited).toBe(false);
    expect((await hit(key, 2, 60_000)).limited).toBe(false);
    expect((await hit(key, 2, 60_000)).limited).toBe(true);
  });

  it("starts a new window after the old one expires", async () => {
    const key = `test-window:${Date.now()}`;
    await hit(key, 1, 50);
    await hit(key, 1, 50);
    await new Promise((r) => setTimeout(r, 80));
    expect(await hit(key, 1, 50)).toEqual({ limited: false, count: 1 });
  });
});
