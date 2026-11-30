"use client";

import Link from "next/link";
import { keepValuesOnSubmit } from "@/lib/form";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { Button, Field, Select, TextArea } from "./ui";

type Option = { value: string; label: string };

export function EnquiryForm({
  kind = "booking",
  clinics = [],
  treatments = [],
  defaultTreatment,
}: {
  kind?: "booking" | "partner";
  clinics?: Option[];
  treatments?: Option[];
  defaultTreatment?: string;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const err = state.status === "error" ? state.fieldErrors ?? {} : {};
  const successRef = useRef<HTMLDivElement>(null);
  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-field bg-paper-2 p-8 focus-visible:outline-2 focus-visible:outline-focus">
        <p className="font-display text-3xl text-ink">Request received</p>
        <p className="mt-3 text-fg-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="grid gap-5" noValidate>
      <input type="hidden" name="kind" value={kind} />
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden className="visually-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" enterKeyHint="next" required error={err.name} />
        <Field label="Phone or WhatsApp" name="phone" type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" required error={err.phone} placeholder="+91" />
      </div>
      <Field label="Email (optional)" name="email" type="email" autoComplete="email" enterKeyHint="next" error={err.email} />
      {kind === "booking" ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {clinics.length > 0 && (
            <Select label="Clinic" name="clinicId" defaultValue={clinics.length === 1 ? clinics[0].value : ""}>
              {clinics.length > 1 && <option value="">Nearest to me</option>}
              {clinics.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
          )}
          <Select label="Treatment" name="treatment" defaultValue={defaultTreatment ?? ""}>
            <option value="">Not sure yet, please advise</option>
            {treatments.map((t) => (
              <option key={t.value} value={t.label}>
                {t.label}
              </option>
            ))}
          </Select>
        </div>
      ) : (
        <Field label="Business or property name" name="organisation" autoComplete="organization" error={err.organisation} />
      )}
      <TextArea
        label={kind === "partner" ? "Tell us about your location" : "Anything we should know? (optional)"}
        name="message"
        error={err.message}
        hint={kind === "partner" ? undefined : "Please don't include medical details. The doctor will ask about your health at the visit."}
      />
      {state.status === "error" && (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending} aria-busy={pending || undefined} className="w-full rounded-pill! sm:w-auto sm:px-10">
          {pending ? "Sending…" : kind === "partner" ? "Send partner enquiry" : "Request a call back"}
        </Button>
        <p className="text-xs text-fg-muted">
          We only use your details to reply to this request. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
