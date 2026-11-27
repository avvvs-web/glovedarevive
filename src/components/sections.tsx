import Image from "next/image";
import { faqs as allFaqs } from "@/content/faq";
import { site } from "@/content/site";
import { shortName, treatments } from "@/content/treatments";
import { getPublishedClinics } from "@/lib/clinics";
import { EnquiryForm } from "./enquiry-form";
import { SectionHead } from "./ui";

/**
 * Rows composition for questions: the head on the left columns, the answers
 * as hairline-parted rows on the right. <details> keeps every answer in the
 * HTML for search and AI crawlers, and it works without script.
 */
export function FaqRows({
  items = allFaqs,
  title = "Before your first Revive visit",
  id = "faq-title",
  headless = false,
}: {
  items?: { q: string; a: string }[];
  title?: string;
  id?: string;
  headless?: boolean;
}) {
  const list = (
    <div className="border-t border-rule">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-rule [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-5 transition-colors duration-[var(--dur-short)] hover:text-accent">
            <h3 className="text-title">{f.q}</h3>
            <svg aria-hidden viewBox="0 0 20 20" className="size-5 shrink-0 text-accent transition-transform duration-[var(--dur-short)] group-open:rotate-45">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
  if (headless) return list;
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
      <SectionHead id={id} title={title} className="lg:col-span-4 lg:self-start" />
      <div className="lg:col-span-8">{list}</div>
    </div>
  );
}

/**
 * The close (anatomy § book): the address, the hours and the booking again,
 * on the charcoal band, beside the one remaining photograph.
 */
export async function VisitSection({ defaultTreatment, heading = "Visit the Kannur clinic" }: { defaultTreatment?: string; heading?: string }) {
  const clinics = await getPublishedClinics();
  const main = clinics[0];
  return (
    <section id="book" aria-labelledby="book-title" className="on-ink section">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
        <div className="grid content-start gap-8 lg:col-span-5">
          <h2 id="book-title" className="text-on-ink">
            {heading}
          </h2>
          <dl className="grid gap-6">
            {main && (
              <div className="grid gap-1 border-t border-ink-rule pt-4">
                <dt className="text-sm text-on-ink-muted">Address</dt>
                <dd className="text-lead">
                  {main.addressLine1}, {main.addressLine2}, {main.city} {main.postalCode}
                </dd>
              </div>
            )}
            <div className="grid gap-1 border-t border-ink-rule pt-4">
              <dt className="text-sm text-on-ink-muted">Call or WhatsApp</dt>
              <dd>
                <a href={`tel:${site.phoneE164}`} className="font-display text-section text-on-ink hover:text-teal">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-t border-ink-rule pt-4">
              <dt className="text-sm text-on-ink-muted">Opening hours</dt>
              <dd>
                {main?.openingHours.length ? (
                  <ul className="grid gap-1">
                    {main.openingHours.map((h) => (
                      <li key={h.days.join()} className="num">
                        {h.days.join(", ")}: {h.opens} to {h.closes}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="fill" data-fill="hours">
                    Hours to be confirmed, please call
                  </span>
                )}
              </dd>
            </div>
          </dl>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-card lg:block">
            <Image src="/images/herbal-potli-massage.jpg" alt="A warm herbal potli massage, one of the clinic's Ayurvedic therapies" fill sizes="40vw" className="object-cover" />
          </div>
        </div>
        <div className="on-paper rounded-card bg-paper p-6 text-ink sm:p-10 lg:col-span-7">
          <h3 className="mb-2 text-title">Request a call back</h3>
          <p className="mb-8 text-muted">Tell us what you would like help with. Not sure? Leave the treatment blank and the doctor will advise.</p>
          <EnquiryForm
            clinics={clinics.map((c) => ({ value: c.id, label: c.name }))}
            treatments={treatments.map((t) => ({ value: t.slug, label: shortName(t) }))}
            defaultTreatment={defaultTreatment}
          />
        </div>
      </div>
    </section>
  );
}

/** @deprecated name kept for existing imports */
export const BookingSection = VisitSection;
export const FaqList = FaqRows;
