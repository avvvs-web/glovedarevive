"use client";

import { keepValuesOnSubmit } from "@/lib/form";
import { useActionState, useState } from "react";
import { Button, Field, Select, TextArea } from "@/components/ui";
import type { Clinic } from "@/db/schema";
import { saveClinic, type ClinicFormState } from "../../actions";

type TreatmentOption = { slug: string; name: string; category: string };
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function Fieldset({ legend, children, hint }: { legend: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-5 border border-line bg-paper p-6">
      <legend className="px-2 font-display text-2xl text-ink">{legend}</legend>
      {hint && <p className="-mt-2 text-sm text-fg-muted">{hint}</p>}
      {children}
    </fieldset>
  );
}

export function ClinicForm({
  clinic,
  treatments,
  uploadsEnabled,
}: {
  clinic?: Clinic;
  treatments: TreatmentOption[];
  uploadsEnabled: boolean;
}) {
  const [state, action, pending] = useActionState<ClinicFormState, FormData>(saveClinic.bind(null, clinic?.id ?? null), {});
  const [name, setName] = useState(clinic?.name ?? "");
  const [slug, setSlug] = useState(clinic?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(clinic));
  const e = state.fieldErrors ?? {};
  const hours = clinic?.openingHours ?? [];

  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="grid gap-8" noValidate>
      {state.error && (
        <p role="alert" className="border-l-4 border-danger bg-paper p-4 text-sm font-medium text-danger">
          {state.error}
        </p>
      )}
      {state.saved && (
        <p role="status" className="border-l-4 border-success bg-paper p-4 text-sm">
          Saved. The website is updated.
        </p>
      )}

      <Fieldset legend="Basics">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Name"
            name="name"
            required
            value={name}
            onChange={(ev) => {
              setName(ev.target.value);
              if (!slugTouched) setSlug(slugify(ev.target.value.replace(/^gloveda revive\s*/i, "")));
            }}
            error={e.name}
            placeholder="Gloveda Revive Kochi"
          />
          <Field
            label="Page URL"
            name="slug"
            required
            value={slug}
            onChange={(ev) => {
              setSlugTouched(true);
              setSlug(ev.target.value);
            }}
            error={e.slug}
            hint={`Shown at /clinics/${slug || "your-slug"}`}
          />
          <Select label="Type" name="kind" defaultValue={clinic?.kind ?? "clinic"}>
            <option value="clinic">Clinic</option>
            <option value="spa">Spa</option>
            <option value="wellness_centre">Wellness centre</option>
            <option value="partner">Partner centre</option>
          </Select>
          <Select label="Status" name="status" defaultValue={clinic?.status ?? "draft"}>
            <option value="draft">Draft (hidden from website)</option>
            <option value="published">Published (live on website)</option>
          </Select>
        </div>
        <Field label="Tagline" name="tagline" defaultValue={clinic?.tagline ?? ""} error={e.tagline} placeholder="Our first clinic in Ernakulam" />
        <TextArea label="Description" name="description" defaultValue={clinic?.description ?? ""} error={e.description} />
      </Fieldset>

      <Fieldset legend="Address & contact" hint="Use the exact address from Google Maps so search listings match.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Building, floor" name="addressLine1" required defaultValue={clinic?.addressLine1} error={e.addressLine1} />
          <Field label="Street" name="addressLine2" defaultValue={clinic?.addressLine2 ?? ""} error={e.addressLine2} />
          <Field label="Area / locality" name="locality" required defaultValue={clinic?.locality} error={e.locality} />
          <Field label="City" name="city" required defaultValue={clinic?.city} error={e.city} />
          <Field label="State" name="state" required defaultValue={clinic?.state ?? "Kerala"} error={e.state} />
          <Field label="PIN code" name="postalCode" required inputMode="numeric" defaultValue={clinic?.postalCode} error={e.postalCode} />
          <Field label="Phone" name="phone" type="tel" required defaultValue={clinic?.phone} error={e.phone} placeholder="+91 90744 19074" />
          <Field label="WhatsApp number" name="whatsapp" defaultValue={clinic?.whatsapp ?? ""} error={e.whatsapp} hint="With country code, e.g. 919074419074" />
          <Field label="Email" name="email" type="email" defaultValue={clinic?.email ?? ""} error={e.email} />
          <Field label="Google Maps link" name="mapUrl" type="url" defaultValue={clinic?.mapUrl ?? ""} error={e.mapUrl} />
          <Field label="Latitude" name="latitude" inputMode="decimal" defaultValue={clinic?.latitude ?? ""} error={e.latitude} hint="Optional, improves map results" />
          <Field label="Longitude" name="longitude" inputMode="decimal" defaultValue={clinic?.longitude ?? ""} error={e.longitude} />
        </div>
      </Fieldset>

      <Fieldset legend="Opening hours" hint="Add up to three rows, e.g. Mon–Sat 9:30–19:00 and Sunday 10:00–14:00. Leave empty if not confirmed.">
        {e.openingHours && <p className="text-sm font-medium text-danger">{e.openingHours}</p>}
        {[0, 1, 2].map((i) => {
          const row = hours[i];
          return (
            <div key={i} className="grid gap-3 border-t border-line pt-4 first:border-0 first:pt-0">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {DAYS.map((d) => (
                  <label key={d} className="inline-flex items-center gap-2 text-sm">
                    <input type="checkbox" name={`hours.${i}.days`} value={d} defaultChecked={row?.days.includes(d)} className="size-4 accent-teal-700 disabled:cursor-not-allowed disabled:opacity-55" />
                    {d.slice(0, 3)}
                  </label>
                ))}
              </div>
              <div className="grid max-w-sm grid-cols-2 gap-3">
                <Field label="Opens" name={`hours.${i}.opens`} type="time" defaultValue={row?.opens ?? ""} />
                <Field label="Closes" name={`hours.${i}.closes`} type="time" defaultValue={row?.closes ?? ""} />
              </div>
            </div>
          );
        })}
      </Fieldset>

      <Fieldset legend="Treatments offered" hint="Leave all unticked to show the full menu.">
        <div className="grid gap-2 sm:grid-cols-2">
          {treatments.map((t) => (
            <label key={t.slug} className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="services" value={t.slug} defaultChecked={clinic?.services.includes(t.slug)} className="mt-1 size-4 accent-teal-700 disabled:cursor-not-allowed disabled:opacity-55" />
              {t.name}
            </label>
          ))}
        </div>
        <Field
          label="Lowest treatment price (₹)"
          name="priceFrom"
          inputMode="numeric"
          defaultValue={clinic?.priceFrom ?? ""}
          error={e.priceFrom}
          hint="Shown as 'Treatments from ₹…'. Leave empty to hide."
          className="max-w-xs"
        />
      </Fieldset>

      <Fieldset legend="Photo">
        {uploadsEnabled && (
          <div className="grid gap-1.5">
            <label htmlFor="f-photo" className="text-sm font-medium text-ink">
              Upload a photo
            </label>
            <input id="f-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="text-sm" />
            <p className="text-xs text-fg-muted">JPG, PNG, WebP or AVIF, up to 4 MB. Replaces the image URL below.</p>
            {e.photo && <p className="text-xs font-medium text-danger">{e.photo}</p>}
          </div>
        )}
        <Field
          label="Image URL"
          name="imageUrl"
          defaultValue={clinic?.imageUrl ?? ""}
          error={e.imageUrl}
          hint="A site path such as /images/facial-treatment-room.jpg, or a Vercel Blob URL"
        />
        <Field label="Image description (for accessibility and SEO)" name="imageAlt" defaultValue={clinic?.imageAlt ?? ""} error={e.imageAlt} />
      </Fieldset>

      <Fieldset legend="Display">
        <div className="flex flex-wrap items-end gap-6">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="featured" defaultChecked={clinic?.featured} className="size-4 accent-teal-700 disabled:cursor-not-allowed disabled:opacity-55" />
            Feature on home page
          </label>
          <Field label="Sort order" name="sortOrder" type="number" min={0} defaultValue={clinic?.sortOrder ?? 0} className="w-32" hint="Lower shows first" />
        </div>
      </Fieldset>

      <div className="sticky bottom-0 flex items-center gap-4 border-t border-line bg-mist/95 py-4 backdrop-blur">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : clinic ? "Save changes" : "Create clinic"}
        </Button>
      </div>
    </form>
  );
}
