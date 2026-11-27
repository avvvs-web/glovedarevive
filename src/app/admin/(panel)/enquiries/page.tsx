import { desc, eq } from "drizzle-orm";
import { Suspense } from "react";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { setEnquiryStatus } from "../../actions";
import { AdminSkeleton, PageTitle, StatusPill } from "../../ui";

export const metadata = { title: "Enquiries" };

async function EnquiryList() {
  await requireAdmin();
  const db = await getDb();
  const rows = await db
    .select({ e: schema.enquiries, clinic: schema.clinics.name })
    .from(schema.enquiries)
    .leftJoin(schema.clinics, eq(schema.enquiries.clinicId, schema.clinics.id))
    .orderBy(desc(schema.enquiries.createdAt))
    .limit(200);

  return (
    <div className="grid gap-8">
      <PageTitle title="Enquiries">
        <p className="mt-2 text-fg-muted">Booking and partner requests from the website, newest first.</p>
      </PageTitle>
      {rows.length === 0 ? (
        <p className="border border-dashed border-line bg-paper p-8 text-fg-muted">No enquiries yet.</p>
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
                <button type="submit" className="rounded-xs border border-ink px-3 py-2 text-sm hover:bg-ink hover:text-paper">
                  Update
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function EnquiriesPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <EnquiryList />
    </Suspense>
  );
}
