import { and, asc, count, desc, eq, ne } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { enquirySearchCondition } from "@/lib/enquiries";
import { removeEnquiry, setEnquiryStatus } from "../../actions";
import { SubmitButton } from "../../submit-button";
import { AdminSkeleton, Notice, PageTitle, StatusPill } from "../../ui";

export const metadata = { title: "Enquiries" };

type Kind = "booking" | "partner";

async function EnquiryList({ searchParams }: { searchParams: PageProps<"/admin/enquiries">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  // Two teams, two queues: clinic staff work bookings, the partnerships team works leads.
  const kind: Kind = sp.kind === "partner" ? "partner" : "booking";
  const clinicFilter = typeof sp.clinic === "string" && z.uuid().safeParse(sp.clinic).success ? sp.clinic : null;
  const query = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const search = enquirySearchCondition(query);
  // A search looks across both queues and every status: it is how staff find one person's records.
  const onlyNew = !search && sp.show !== "all";
  const params = new URLSearchParams();
  params.set("kind", kind);
  if (!onlyNew && !search) params.set("show", "all");
  if (clinicFilter && !search) params.set("clinic", clinicFilter);
  if (search) params.set("q", query);
  const here = `/admin/enquiries?${params}`;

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

  const where = search
    ? search
    : kind === "partner"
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
          {search
            ? `Every enquiry matching “${query}”, bookings and partnership leads, newest first.`
            : kind === "partner"
              ? "Partnership requests for the partnerships team, newest first."
              : "Booking requests for the clinic teams, newest first."}
        </p>
      </PageTitle>
      {sp.deleted && <Notice>Enquiry deleted. The deletion is recorded in the audit log without the person&rsquo;s details.</Notice>}
      {sp.missing && <Notice tone="danger">That enquiry was already deleted.</Notice>}
      <form role="search" action="/admin/enquiries" className="flex flex-wrap items-end gap-2">
        <input type="hidden" name="kind" value={kind} />
        <div className="grid gap-1.5">
          <label htmlFor="enquiry-search" className="text-sm font-medium">
            Find a person
          </label>
          <input
            id="enquiry-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Name, phone or email"
            autoComplete="off"
            className="min-h-11 w-72 max-w-full rounded-xs border border-line bg-paper px-3 text-sm"
          />
        </div>
        <button type="submit" className="min-h-11 cursor-pointer rounded-xs border border-ink px-4 text-sm hover:bg-ink hover:text-paper">
          Search
        </button>
        {search && (
          <Link href={`/admin/enquiries?kind=${kind}`} className="inline-flex min-h-11 items-center px-2 text-sm text-fg-muted hover:text-ink">
            Clear search
          </Link>
        )}
        <p className="basis-full text-xs text-fg-muted">For requests to see, correct or delete someone&rsquo;s details: search, then act on every result.</p>
      </form>
      <nav aria-label="Enquiry queues" className="flex flex-wrap items-center gap-2 border-b border-line pb-4">
        {tabs.map((t) => (
          <Link
            key={t.kind}
            href={`/admin/enquiries?kind=${t.kind}`}
            aria-current={t.kind === kind && !search ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-semibold ${t.kind === kind && !search ? "border-ink bg-ink text-paper" : "border-line text-ink hover:border-ink"}`}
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
            aria-current={!onlyNew && !search ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-xs px-3 ${!onlyNew && !search ? "font-semibold text-ink underline underline-offset-4" : "text-fg-muted hover:text-ink"}`}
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
        <p className="border border-dashed border-line bg-paper p-8 text-fg-muted">{search ? `No enquiries match “${query}”.` : onlyNew ? "Nothing new. Switch to All to see handled requests." : kind === "partner" ? "No partnership leads yet." : "No booking requests yet."}</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map(({ e, clinic }) => (
            <li key={e.id} className="grid gap-3 border border-line bg-paper p-5 sm:grid-cols-[1fr_auto]">
              <div className="grid content-start gap-1 text-sm">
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
              <div className="grid content-start justify-items-end gap-2">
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
              <details className="group w-full max-w-72 text-sm">
                <summary className="ml-auto flex min-h-11 w-fit cursor-pointer list-none items-center px-1 text-danger underline-offset-4 hover:underline">
                  Delete
                </summary>
                <form action={removeEnquiry} className="mt-2 grid gap-3 border border-danger/40 bg-paper p-4">
                  <input type="hidden" name="id" value={e.id} />
                  <input type="hidden" name="back" value={here} />
                  <p className="text-fg-muted">
                    Permanently delete {e.name}&rsquo;s {e.kind === "partner" ? "partner enquiry" : "booking request"}? This cannot be undone. Use it when the
                    person asks for their details to be erased.
                  </p>
                  <SubmitButton pendingLabel="Deleting…" className="rounded-xs border border-danger px-3 py-2 text-danger hover:bg-danger hover:text-paper">
                    Delete permanently
                  </SubmitButton>
                </form>
              </details>
              </div>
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
