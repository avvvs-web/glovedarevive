import "./next-mocks";
import { desc, eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { getDb, schema } from "@/db";
import { deleteEnquiry, enquirySearchCondition } from "@/lib/enquiries";
import { hit, storedKey } from "@/lib/rate-limit";
import { auditRetentionMonths, MIN_AUDIT_MONTHS } from "@/lib/retention";

async function adminId() {
  const db = await getDb();
  const [a] = await db.select().from(schema.admins).limit(1);
  return a.id;
}

async function addEnquiry(values: Partial<typeof schema.enquiries.$inferInsert> = {}) {
  const db = await getDb();
  const [row] = await db
    .insert(schema.enquiries)
    .values({ name: "Asha Menon", phone: "+91 98470 12345", ...values })
    .returning();
  return row;
}

async function search(q: string) {
  const db = await getDb();
  const where = enquirySearchCondition(q);
  if (!where) return null;
  return db.select({ id: schema.enquiries.id }).from(schema.enquiries).where(where);
}

describe("enquiry search (access and erasure requests)", () => {
  it("finds a person by part of their name, case-insensitively", async () => {
    const e = await addEnquiry({ name: "Ravi Varma Kannur" });
    expect((await search("varma kan"))?.map((r) => r.id)).toContain(e.id);
  });

  it("finds a phone number however it was typed", async () => {
    const e = await addEnquiry({ name: "Phone Match", phone: "+91 90744-19 074" });
    expect((await search("9074419074"))?.map((r) => r.id)).toContain(e.id);
    expect((await search("90744 19074"))?.map((r) => r.id)).toContain(e.id);
  });

  it("finds by email", async () => {
    const e = await addEnquiry({ name: "Mail Match", email: "lakshmi@example.in" });
    expect((await search("LAKSHMI@"))?.map((r) => r.id)).toContain(e.id);
  });

  it("treats % and _ as plain text, not wildcards", async () => {
    await addEnquiry({ name: "Wildcard Person" });
    expect(await search("%%")).toEqual([]);
    expect(await search("__")).toEqual([]);
  });

  it("ignores a query shorter than two characters", () => {
    expect(enquirySearchCondition(" a ")).toBeNull();
  });
});

describe("deleteEnquiry", () => {
  it("deletes the enquiry and records an audit row without personal details", async () => {
    const id = await adminId();
    const e = await addEnquiry({ name: "Erase Me", message: "please erase" });
    expect(await deleteEnquiry(id, e.id)).toBe(true);

    const db = await getDb();
    expect(await db.select().from(schema.enquiries).where(eq(schema.enquiries.id, e.id))).toEqual([]);
    const [log] = await db.select().from(schema.auditLog).orderBy(desc(schema.auditLog.at)).limit(1);
    expect(log).toMatchObject({ adminId: id, action: "delete", entity: "enquiry", entityId: e.id });
    expect(JSON.stringify(log)).not.toContain("Erase Me");
  });

  it("returns false and writes no audit row for an enquiry that does not exist", async () => {
    const db = await getDb();
    const before = (await db.select().from(schema.auditLog)).length;
    expect(await deleteEnquiry(await adminId(), "00000000-0000-4000-8000-000000000000")).toBe(false);
    expect((await db.select().from(schema.auditLog)).length).toBe(before);
  });
});

describe("rate-limit keys are pseudonymised", () => {
  it("never stores the raw IP or email", async () => {
    const raw = "login:someone@revive.test|203.0.113.77";
    await hit(raw, 5, 60_000);
    const db = await getDb();
    const keys = (await db.select().from(schema.rateLimits)).map((r) => r.key).join(" ");
    expect(keys).not.toContain("203.0.113.77");
    expect(keys).not.toContain("someone@revive.test");
    expect(keys).toContain(storedKey(raw));
    expect(storedKey(raw).startsWith("login:")).toBe(true);
  });
});

describe("audit-log retention setting", () => {
  it("keeps audit rows when no period is set", () => {
    expect(auditRetentionMonths(undefined)).toBeNull();
    expect(auditRetentionMonths("")).toBeNull();
    expect(auditRetentionMonths("0")).toBeNull();
  });

  it("never goes below the one-year minimum", () => {
    expect(auditRetentionMonths("3")).toBe(MIN_AUDIT_MONTHS);
    expect(auditRetentionMonths("36")).toBe(36);
  });
});
