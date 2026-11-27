import { Button, CheckList, Field, Section, SectionHead, Tag, TextLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Design system",
  description: "Gloveda Revive tokens and components, rendered from the live stylesheet.",
  path: "/design-system",
  noindex: true,
});

const paperSwatches = [
  { name: "paper", cls: "bg-paper", use: "Page ground" },
  { name: "paper-2", cls: "bg-paper-2", use: "Tinted band" },
  { name: "paper-3", cls: "bg-paper-3", use: "Photo placeholder" },
  { name: "rule", cls: "bg-rule", use: "Hairlines" },
  { name: "muted", cls: "bg-muted", use: "Secondary text, input edges" },
  { name: "accent", cls: "bg-accent", use: "Links and controls on paper" },
  { name: "ink", cls: "bg-ink", use: "Text on paper, the charcoal ground" },
  { name: "teal", cls: "bg-teal", use: "Signals on charcoal only" },
];

const typeScale = [
  { token: "text-display", sample: "Ayurvedic skin and hair care" },
  { token: "text-display-s", sample: "Ancient wisdom, everyday results" },
  { token: "text-section", sample: "The treatment menu" },
  { token: "text-title", sample: "Acne Clear Facial with Ayur-Medi Infusion" },
  { token: "text-lead", sample: "Doctor-led facials and scalp therapies from a 105-year-old Ayurveda house." },
];

export default function DesignSystemPage() {
  return (
    <>
      <section className="on-ink">
        <div className="container grid gap-6 pt-12 pb-[var(--space-2xl)]">
          <h1 className="text-on-ink">Design system</h1>
          <p className="lead text-on-ink-muted">Tokens and components rendered from the live stylesheet. Rules and usage are in DESIGN.md.</p>
        </div>
      </section>

      <Section aria-labelledby="colour-title">
        <div className="grid gap-10">
          <SectionHead id="colour-title" title="Colour" lead="Charcoal and teal from the brochure; paper tinted toward the teal." />
          <ul className="grid gap-x-[var(--gap-columns)] gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {paperSwatches.map((s) => (
              <li key={s.name} className="grid gap-3">
                <span className={`block h-24 rounded-card border border-rule ${s.cls}`} aria-hidden />
                <span className="text-sm font-semibold">{s.name}</span>
                <span className="text-sm text-muted">{s.use}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper-2" aria-labelledby="type-title">
        <div className="grid gap-10">
          <SectionHead id="type-title" title="Type" lead="Marcellus for display, Montserrat 400 and 600 for text." />
          <ul className="grid border-t border-rule">
            {typeScale.map((t) => (
              <li key={t.token} className="grid gap-2 border-b border-rule py-6 lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
                <code className="text-sm text-muted lg:col-span-3">{t.token}</code>
                <p className={`${t.token} ${t.token === "text-lead" ? "" : "font-display leading-tight"} lg:col-span-9`}>{t.sample}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="components-title">
        <div className="grid gap-12">
          <SectionHead id="components-title" title="Components" />
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="grid content-start gap-6">
              <h3 className="text-title">Buttons and links</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Book a visit</Button>
                <Button variant="secondary">Partner with us</Button>
                <Button variant="quiet">Cancel</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
              <TextLink href="/treatments">See every treatment</TextLink>
              <h3 className="text-title">Tags and lists</h3>
              <div className="flex flex-wrap gap-2">
                <Tag>Acne</Tag>
                <Tag>Hair fall</Tag>
                <Tag>Dull skin</Tag>
              </div>
              <CheckList items={["Doctor-led", "100% natural formulations", "Everyday prices"]} />
            </div>
            <div className="grid content-start gap-6">
              <h3 className="text-title">Fields</h3>
              <Field label="Your name" name="ds-name" id="ds-name" />
              <Field label="Phone or WhatsApp" name="ds-phone" id="ds-phone" hint="Include the country code, e.g. +91" />
              <Field label="PIN code" name="ds-pin" id="ds-pin" defaultValue="6820" error="Use a 6-digit PIN code" />
              <p>
                Missing fact: <span className="fill">Hours to be confirmed</span>
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink" aria-labelledby="ink-title">
        <div className="grid gap-6">
          <SectionHead id="ink-title" tone="ink" title="On the charcoal ground" lead="Teal is the signal here; paper panels sit on it with their own focus ring." />
          <div className="flex flex-wrap gap-3">
            <Button variant="on-ink">Book on WhatsApp</Button>
            <Button variant="on-ink-quiet">Call the clinic</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
