import { and, asc, count, desc, eq, ne } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { setEnquiryStatus } from "../../actions";
import { SubmitButton } from "../../submit-button";
import { AdminSkeleton, PageTitle, StatusPill } from "../../ui";

export const metadata = { title: "Enquiries" };

type Kind = "booking" | "partner";

async function EnquiryList({ searchParams }: { searchParams: PageProps<"/admin/enquiries">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  // Two teams, two queues: clinic staff work bookings, the partnerships team works leads.
  const kind: Kind = sp.kind === "partner" ? "partner" : "booking";
  const clinicFilter = typeof sp.clinic === "string" && z.uuid().safeParse(sp.clinic).success ? sp.clinic : null;
  const onlyNew = sp.show !== "all";

  const db = await getDb();
  const [clinics, newCounts] = await Promise.all([
    db.select({ id: schema.clinics.id, name: schema.clinics.name }).from(schema.clinics).orderBy(asc(schema.clinics.name)),
    db
      .select({ kind: schema.enquiries.kind, n: count() })
      .from(schema.enquiries)
      .where(eq(schema.enquiries.status, "new"))
      .groupBy(schema.enquiries.kind),
  ]);
  const newOf = (k: string) => newCounts.filter((c) => (k === "booking" ? c.kind !== "partner" : c.kind === k)).reduce((a, c) => a + c.n, 0);

  const where =
    kind === "partner"
      ? and(eq(schema.enquiries.kind, "partner"), onlyNew ? eq(schema.enquiries.status, "new") : undefined)
      : and(
          ne(schema.enquiries.kind, "partner"),
          clinicFilter ? eq(schema.enquiries.clinicId, clinicFilter) : undefined,
          onlyNew ? eq(schema.enquiries.status, "new") : undefined,
        );
  const rows = await db
    .select({ e: schema.enquiries, clinic: schema.clinics.name })
    .from(schema.enquiries)
    .leftJoin(schema.clinics, eq(schema.enquiries.clinicId, schema.clinics.id))
    .where(where)
    .orderBy(desc(schema.enquiries.createdAt))
    .limit(200);

  const tabs: { kind: Kind; label: string }[] = [
    { kind: "booking", label: "Clinic bookings" },
    { kind: "partner", label: "Partnership leads" },
  ];

  return (
    <div className="grid gap-8">
      <PageTitle title="Enquiries">
        <p className="mt-2 text-fg-muted">
          {kind === "partner" ? "Partnership requests for the partnerships team, newest first." : "Booking requests for the clinic teams, newest first."}
        </p>
      </PageTitle>
      <nav aria-label="Enquiry queues" className="flex flex-wrap items-center gap-2 border-b border-line pb-4">
        {tabs.map((t) => (
          <Link
            key={t.kind}
            href={`/admin/enquiries?kind=${t.kind}`}
            aria-current={t.kind === kind ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-semibold ${t.kind === kind ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"}`}
          >
            {t.label}
            {newOf(t.kind) > 0 && <span className="num rounded-pill bg-teal-100 px-2 text-xs text-ink">{newOf(t.kind)} new</span>}
          </Link>
        ))}
        <span className="flex items-center gap-1 text-sm">
          <Link
            href={`/admin/enquiries?kind=${kind}${clinicFilter ? `&clinic=${clinicFilter}` : ""}`}
            aria-current={onlyNew ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-xs px-3 ${onlyNew ? "font-semibold text-ink underline underline-offset-4" : "text-fg-muted hover:text-ink"}`}
          >
            New
          </Link>
          <Link
            href={`/admin/enquiries?kind=${kind}&show=all${clinicFilter ? `&clinic=${clinicFilter}` : ""}`}
            aria-current={!onlyNew ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-xs px-3 ${!onlyNew ? "font-semibold text-ink underline underline-offset-4" : "text-fg-muted hover:text-ink"}`}
          >
            All
          </Link>
        </span>
        {kind === "booking" && clinics.length > 1 && (
          <form className="ml-auto flex items-center gap-2" action="/admin/enquiries">
            <input type="hidden" name="kind" value="booking" />
            {!onlyNew && <input type="hidden" name="show" value="all" />}
            <label htmlFor="clinic-filter" className="text-sm text-fg-muted">
              Clinic
            </label>
            <select id="clinic-filter" name="clinic" defaultValue={clinicFilter ?? ""} className="min-h-11 rounded-xs border border-line bg-paper px-3 text-sm">
              <option value="">All clinics</option>
              {clinics.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button type="submit" className="min-h-11 cursor-pointer rounded-xs border border-ink px-3 text-sm hover:bg-ink hover:text-paper">
              Filter
            </button>
          </form>
        )}
      </nav>
      {rows.length === 0 ? (
        <p className="border border-dashed border-line bg-paper p-8 text-fg-muted">{onlyNew ? "Nothing new. Switch to All to see handled requests." : kind === "partner" ? "No partnership leads yet." : "No booking requests yet."}</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map(({ e, clinic }) => (
            <li key={e.id} className="grid gap-3 border border-line bg-paper p-5 sm:grid-cols-[1fr_auto]">
              <div className="grid gap-1 text-sm">
                <p className="flex flex-wrap items-center gap-2">
                  <strong className="text-base text-ink">{e.name}</strong>
                  <StatusPill status={e.status} />
                  <span className="text-sm text-fg-muted">{e.kind === "partner" ? "Partner enquiry" : "Booking"}</span>
                </p>
                <p>
                  <a href={`tel:${e.phone.replace(/\s/g, "")}`} className="text-teal-700 hover:underline">
                    {e.phone}
                  </a>
                  <a
                    href={`https://wa.me/${e.phone.replace(/\D/g, "").replace(/^0/, "91")}`}
                    target="_blank"
                    rel="noopener"
                    className="ml-3 text-teal-700 hover:underline"
                  >
                    WhatsApp
                  </a>
                  {e.email && <span className="ml-3">{e.email}</span>}
                </p>
                {(clinic || e.treatment || e.organisation) && (
                  <p className="flex flex-wrap gap-x-4 text-fg-muted">{[clinic, e.treatment, e.organisation].filter(Boolean).map((v) => <span key={v}>{v}</span>)}</p>
                )}
                {e.message && <p className="whitespace-pre-line text-ink">{e.message}</p>}
                <p className="text-xs text-fg-muted">
                  {e.createdAt.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}
                </p>
              </div>
              <form action={setEnquiryStatus} className="flex items-start gap-2">
                <input type="hidden" name="id" value={e.id} />
                <label htmlFor={`s-${e.id}`} className="sr-only">
                  Status
                </label>
                <select id={`s-${e.id}`} name="status" defaultValue={e.status} className="rounded-xs border border-line bg-paper px-3 py-2 text-sm">
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
                <SubmitButton pendingLabel="Saving…" className="rounded-xs border border-ink px-3 py-2 text-sm hover:bg-ink hover:text-paper">Update</SubmitButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function EnquiriesPage(props: PageProps<"/admin/enquiries">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <EnquiryList searchParams={props.searchParams} />
    </Suspense>
  );
}
