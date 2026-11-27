import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";
import { Button } from "@/components/ui";
import { shortName, treatments } from "@/content/treatments";
import { getDb, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { deleteClinic } from "../../../actions";
import { AdminSkeleton, Notice, PageTitle, StatusPill } from "../../../ui";
import { ClinicForm } from "../clinic-form";

export const metadata = { title: "Edit clinic" };

async function EditClinic({ params, searchParams }: PageProps<"/admin/clinics/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { created, confirm } = await searchParams;
  if (!z.uuid().safeParse(id).success) notFound();

  const db = await getDb();
  const [clinic] = await db.select().from(schema.clinics).where(eq(schema.clinics.id, id)).limit(1);
  if (!clinic) notFound();

  return (
    <div className="grid max-w-4xl gap-8">
      <PageTitle title={clinic.name}>
        <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-fg-muted">
          <StatusPill status={clinic.status} />
          {clinic.status === "published" && (
            <Link href={`/clinics/${clinic.slug}`} target="_blank" className="text-teal-700 hover:underline">
              View live page ↗
            </Link>
          )}
        </p>
      </PageTitle>
      {created && <Notice>Clinic created{clinic.status === "draft" ? " as a draft. Publish it when the details are confirmed." : " and published."}</Notice>}
      <ClinicForm
        clinic={clinic}
        treatments={treatments.map((t) => ({ slug: t.slug, name: shortName(t), category: t.category }))}
        uploadsEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
      />

      <section className="grid gap-4 border border-danger/40 bg-paper p-6" aria-labelledby="danger-title">
        <h2 id="danger-title" className="text-2xl text-danger">
          Delete this clinic
        </h2>
        <p className="text-sm text-fg-muted">
          This removes the page from the website and cannot be undone. Enquiries linked to it are kept. To hide it temporarily, set the status to Draft instead.
        </p>
        {confirm && <Notice tone="danger">Type DELETE to confirm.</Notice>}
        <form action={deleteClinic} className="flex flex-wrap items-end gap-3">
          <input type="hidden" name="id" value={clinic.id} />
          <div className="grid gap-1.5">
            <label htmlFor="confirm" className="text-sm font-medium">
              Type DELETE to confirm
            </label>
            <input id="confirm" name="confirm" autoComplete="off" className="rounded-xs border border-line px-3 py-2.5" />
          </div>
          <Button type="submit" variant="secondary" className="border-danger text-danger hover:bg-danger hover:text-paper">
            Delete clinic
          </Button>
        </form>
      </section>
    </div>
  );
}

export default function EditClinicPage(props: PageProps<"/admin/clinics/[id]">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <EditClinic {...props} />
    </Suspense>
  );
}
