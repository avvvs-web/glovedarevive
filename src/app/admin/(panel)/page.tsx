import { and, count, desc, eq, ne } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { AdminSkeleton, PageTitle } from "../ui";

export const metadata = { title: "Overview" };

async function Overview() {
  await requireAdmin();
  const db = await getDb();
  const [[published], [drafts], [newBookings], [newLeads], recent] = await Promise.all([
    db.select({ n: count() }).from(schema.clinics).where(eq(schema.clinics.status, "published")),
    db.select({ n: count() }).from(schema.clinics).where(eq(schema.clinics.status, "draft")),
    db.select({ n: count() }).from(schema.enquiries).where(and(eq(schema.enquiries.status, "new"), ne(schema.enquiries.kind, "partner"))),
    db.select({ n: count() }).from(schema.enquiries).where(and(eq(schema.enquiries.status, "new"), eq(schema.enquiries.kind, "partner"))),
    db.select().from(schema.enquiries).orderBy(desc(schema.enquiries.createdAt)).limit(5),
  ]);

  const tiles = [
    { label: "Live clinics", value: published.n, href: "/admin/clinics" },
    { label: "Drafts", value: drafts.n, href: "/admin/clinics" },
    { label: "New clinic bookings", value: newBookings.n, href: "/admin/enquiries?kind=booking" },
    { label: "New partnership leads", value: newLeads.n, href: "/admin/enquiries?kind=partner" },
  ];

  return (
    <div className="grid gap-10">
      <PageTitle title="Overview" action={{ href: "/admin/clinics/new", label: "Add clinic or spa" }} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="grid gap-1 border border-line bg-paper p-6 hover:border-ink">
            <span className="font-display text-5xl tabular-nums text-ink">{t.value}</span>
            <span className="text-sm text-fg-muted">{t.label}</span>
          </Link>
        ))}
      </div>
      <section className="grid gap-4">
        <h2 className="text-2xl text-ink">Latest enquiries</h2>
        {recent.length === 0 ? (
          <p className="border border-dashed border-line bg-paper p-6 text-fg-muted">No enquiries yet. Booking requests from the website will appear here.</p>
        ) : (
          <ul className="divide-y divide-line border border-line bg-paper">
            {recent.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
                <span>
                  <strong className="mr-3 text-ink">{e.name}</strong>
                  <span className="mr-3">{e.phone}</span>
                  {e.treatment}
                </span>
                <span className="text-fg-muted">{e.createdAt.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function AdminHome() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Overview />
    </Suspense>
  );
}
