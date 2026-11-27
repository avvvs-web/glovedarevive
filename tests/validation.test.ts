import { describe, expect, it } from "vitest";
import { clinicInput, enquiryInput, isAllowedImageUrl, slugify } from "@/lib/validation";

const validClinic = {
  name: "Gloveda Revive Kochi",
  slug: "kochi-edappally",
  kind: "clinic",
  status: "draft",
  addressLine1: "First floor, Example Building",
  locality: "Edappally",
  city: "Kochi",
  state: "Kerala",
  postalCode: "682024",
  phone: "+91 90744 19074",
  services: ["acne-clear-facial", "not-a-real-treatment"],
  openingHours: [{ days: ["Monday", "Tuesday"], opens: "09:30", closes: "19:00" }],
  featured: false,
  sortOrder: 0,
};

describe("clinicInput", () => {
  it("accepts a complete clinic and drops unknown treatment slugs", () => {
    const r = clinicInput.parse(validClinic);
    expect(r.services).toEqual(["acne-clear-facial"]);
    expect(r.email ?? null).toBeNull();
  });

  it.each([
    ["Kochi Edappally", "uppercase and spaces"],
    ["kochi--edappally", "double dash"],
    ["-kochi", "leading dash"],
    ["k", "too short"],
  ])("rejects slug %s (%s)", (slug) => {
    expect(clinicInput.safeParse({ ...validClinic, slug }).success).toBe(false);
  });

  it("requires a 6-digit PIN code", () => {
    expect(clinicInput.safeParse({ ...validClinic, postalCode: "67000" }).success).toBe(false);
    expect(clinicInput.safeParse({ ...validClinic, postalCode: "67000A" }).success).toBe(false);
  });

  it("rejects closing time before opening time", () => {
    const r = clinicInput.safeParse({ ...validClinic, openingHours: [{ days: ["Monday"], opens: "19:00", closes: "09:00" }] });
    expect(r.success).toBe(false);
  });

  it("only accepts https map links (no javascript: or http:)", () => {
    expect(clinicInput.safeParse({ ...validClinic, mapUrl: "javascript:alert(1)" }).success).toBe(false);
    expect(clinicInput.safeParse({ ...validClinic, mapUrl: "http://maps.example.com" }).success).toBe(false);
    expect(clinicInput.safeParse({ ...validClinic, mapUrl: "https://www.google.com/maps/place/x" }).success).toBe(true);
  });

  it("keeps empty optional coordinates and price as null", () => {
    const r = clinicInput.parse({ ...validClinic, latitude: null, longitude: null, priceFrom: null });
    expect(r.latitude).toBeNull();
    expect(r.priceFrom).toBeNull();
  });

  it("rejects out-of-range coordinates and negative prices", () => {
    expect(clinicInput.safeParse({ ...validClinic, latitude: "91" }).success).toBe(false);
    expect(clinicInput.safeParse({ ...validClinic, priceFrom: "-1" }).success).toBe(false);
  });
});

describe("isAllowedImageUrl", () => {
  it.each([
    ["/images/facial-treatment-room.jpg", true],
    ["https://abc123.public.blob.vercel-storage.com/clinics/kochi.jpg", true],
    ["https://images.unsplash.com/photo-1", true],
    ["/images/../../etc/passwd", false],
    ["http://abc123.public.blob.vercel-storage.com/x.jpg", false],
    ["https://evil.example.com/x.jpg", false],
    ["https://public.blob.vercel-storage.com.evil.com/x.jpg", false],
    ["javascript:alert(1)", false],
  ])("%s -> %s", (url, ok) => {
    expect(isAllowedImageUrl(url)).toBe(ok);
  });
});

describe("enquiryInput", () => {
  const base = { kind: "booking", name: "Example Person", phone: "+91 98765 43210" };

  it("accepts a minimal booking", () => {
    expect(enquiryInput.safeParse(base).success).toBe(true);
  });

  it("flags the honeypot when a bot fills it", () => {
    const r = enquiryInput.safeParse({ ...base, website: "http://spam.example" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].path[0]).toBe("website");
  });

  it("rejects malformed phone numbers and emails", () => {
    expect(enquiryInput.safeParse({ ...base, phone: "call me" }).success).toBe(false);
    expect(enquiryInput.safeParse({ ...base, email: "not-an-email" }).success).toBe(false);
  });

  it("caps message length", () => {
    expect(enquiryInput.safeParse({ ...base, message: "x".repeat(1501) }).success).toBe(false);
  });

  it("rejects a clinic id that is not a UUID", () => {
    expect(enquiryInput.safeParse({ ...base, clinicId: "1 OR 1=1" }).success).toBe(false);
  });
});

describe("slugify", () => {
  it("turns names into URL slugs", () => {
    expect(slugify("Revive Kochi (Edappally)")).toBe("revive-kochi-edappally");
    expect(slugify("  Kannur -- South Bazar ")).toBe("kannur-south-bazar");
  });
});
