import "./next-mocks";
import { describe, expect, it } from "vitest";
import { faqs, partnerFaqs } from "@/content/faq";
import { partner } from "@/content/site";
import { categories, treatments } from "@/content/treatments";
import { formatDays, formatHours } from "@/lib/clinics";

describe("formatDays", () => {
  it("shows a run of weekdays as a range", () => {
    expect(formatDays(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"])).toBe("Monday to Friday");
  });
  it("lists days that are not in a row", () => {
    expect(formatDays(["Monday", "Wednesday", "Friday"])).toBe("Monday, Wednesday, Friday");
    expect(formatDays(["Saturday", "Sunday"])).toBe("Saturday, Sunday");
  });
  it("says every day for all seven", () => {
    expect(formatDays(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"])).toBe("Every day");
  });
  it("formats the clinic hours", () => {
    expect(formatHours([{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "18:00" }])).toEqual([
      { days: "Monday to Friday", time: "9:30 am to 6:00 pm" },
    ]);
  });
});

describe("site copy", () => {
  const text = JSON.stringify({ faqs, partnerFaqs, partner, categories, treatments });
  it("does not mention salons or spas", () => {
    expect(text).not.toMatch(/\bsalons?\b|\bspas?\b/i);
  });
  it("lists every treatment under a category", () => {
    for (const t of treatments) expect(categories[t.category]).toBeDefined();
    expect(new Set(treatments.map((t) => t.slug)).size).toBe(treatments.length);
  });
});

describe("seeded clinic updates", () => {
  it("fills empty hours and the old description, but keeps admin edits", async () => {
    const { eq } = await import("drizzle-orm");
    const { getDb, schema } = await import("@/db");
    const { seed, kozhikodeClinic, kannurClinic } = await import("@/db/seed");
    const db = await getDb();
    const old =
      "Gloveda Revive Kozhikode is at AVVVS Ayur Speciality Clinic, opposite Kozhikode Railway Station, with the full menu of doctor-led Ayur-Medi facials and hair and scalp therapies.";
    const edited = [{ days: ["Saturday"], opens: "10:00", closes: "14:00" }];
    await db.update(schema.clinics).set({ openingHours: [], description: old }).where(eq(schema.clinics.slug, "kozhikode"));
    await db.update(schema.clinics).set({ openingHours: edited, description: "Edited by staff" }).where(eq(schema.clinics.slug, "kannur"));

    await seed(db);

    const [k] = await db.select().from(schema.clinics).where(eq(schema.clinics.slug, "kozhikode"));
    const [n] = await db.select().from(schema.clinics).where(eq(schema.clinics.slug, "kannur"));
    expect(k.openingHours).toEqual(kozhikodeClinic.openingHours);
    expect(k.description).toBe(kozhikodeClinic.description);
    expect(n.openingHours).toEqual(edited);
    expect(n.description).toBe("Edited by staff");
    expect(kannurClinic.openingHours).toHaveLength(1);
  });
});
