import { Suspense } from "react";
import { shortName, treatments } from "@/content/treatments";
import { requireAdmin } from "@/lib/auth";
import { AdminSkeleton, PageTitle } from "../../../ui";
import { ClinicForm } from "../clinic-form";

export const metadata = { title: "Add clinic" };

async function NewClinic() {
  await requireAdmin();
  return (
    <div className="grid max-w-4xl gap-8">
      <PageTitle title="Add a clinic or spa">
        <p className="mt-2 text-fg-muted">Save as a draft first if details are still being confirmed.</p>
      </PageTitle>
      <ClinicForm
        treatments={treatments.map((t) => ({ slug: t.slug, name: shortName(t), category: t.category }))}
        uploadsEnabled={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
      />
    </div>
  );
}

export default function NewClinicPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <NewClinic />
    </Suspense>
  );
}
