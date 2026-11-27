import { asc } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { kindLabel } from "@/lib/clinics";
import { setClinicStatus } from "../../actions";
import { SubmitButton } from "../../submit-button";
import { AdminSkeleton, Notice, PageTitle, StatusPill } from "../../ui";

export const metadata = { title: "Clinics & spas" };

async function ClinicList({ searchParams }: { searchParams: PageProps<"/admin/clinics">["searchParams"] }) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const db = await getDb();
  const rows = await db.select().from(schema.clinics).orderBy(asc(schema.clinics.sortOrder), asc(schema.clinics.name));

  return (
    <div className="grid gap-8">
      <PageTitle title="Clinics & spas" action={{ href: "/admin/clinics/new", label: "Add clinic or spa" }}>
        <p className="mt-2 text-fg-muted">Published locations appear on the website, sitemap and Google listings data straight away.</p>
      </PageTitle>
      {deleted && <Notice>Clinic deleted.</Notice>}
      <div className="overflow-x-auto border border-line bg-paper">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="border-b border-line text-sm text-fg-muted">
            <tr>
              <th scope="col" className="p-4 font-semibold">Name</th>
              <th scope="col" className="p-4 font-semibold">Type</th>
              <th scope="col" className="p-4 font-semibold">City</th>
              <th scope="col" className="p-4 font-semibold">Status</th>
              <th scope="col" className="p-4 font-semibold">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((c) => (
              <tr key={c.id}>
                <td className="p-4">
                  <Link href={`/admin/clinics/${c.id}`} className="font-medium text-ink hover:underline">
                    {c.name}
                  </Link>
                  <span className="block text-xs text-fg-muted">/clinics/{c.slug}</span>
                </td>
                <td className="p-4">{kindLabel[c.kind]}</td>
                <td className="p-4">{c.city}</td>
                <td className="p-4">
                  <StatusPill status={c.status} />
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-4">
                    <form action={setClinicStatus}>
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="status" value={c.status === "published" ? "draft" : "published"} />
                      <SubmitButton pendingLabel="Saving…" className="text-teal-700 hover:underline">{c.status === "published" ? "Unpublish" : "Publish"}</SubmitButton>
                    </form>
                    <Link href={`/admin/clinics/${c.id}`} className="text-teal-700 hover:underline">
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-fg-muted">
                  No clinics yet. Add your first location.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ClinicsAdminPage(props: PageProps<"/admin/clinics">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <ClinicList searchParams={props.searchParams} />
    </Suspense>
  );
}
