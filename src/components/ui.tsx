import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ---------- Button: eight states, sentence case, one filled primary per screen ---------- */

type ButtonVariant = "primary" | "secondary" | "quiet" | "on-ink" | "on-ink-quiet" | "danger";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border px-6 text-md font-semibold whitespace-nowrap no-underline cursor-pointer " +
  "transition-[background-color,border-color,color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] " +
  "active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:scale-100 aria-disabled:cursor-not-allowed aria-disabled:opacity-55 aria-busy:cursor-progress";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "border-ink bg-ink text-paper hover:border-ink-2 hover:bg-ink-2",
  secondary: "border-ink bg-transparent text-ink hover:bg-paper-2",
  quiet: "border-rule bg-transparent text-ink hover:border-ink hover:bg-paper-2",
  "on-ink": "border-teal bg-teal text-ink hover:border-on-ink hover:bg-on-ink focus-visible:outline-teal",
  "on-ink-quiet": "border-ink-rule bg-transparent text-on-ink hover:border-teal focus-visible:outline-teal",
  danger: "border-error bg-transparent text-error hover:bg-error hover:text-paper",
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return clsx(buttonBase, buttonVariants[variant], className);
}

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

/** "Learn more" style link: no underline at rest, a chevron that nudges on hover. */
export const moreLinkClass =
  "group/more inline-flex min-h-11 items-center gap-0.5 font-semibold text-accent decoration-1 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:underline";

/** The chevron that ends a "learn more" link. */
export function MoreChevron() {
  return <ChevronRight aria-hidden className="size-4 shrink-0 transition-transform duration-[var(--dur-short)] ease-[var(--ease-out)] group-hover/more:translate-x-0.5" strokeWidth={2.25} />;
}

export function TextLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={clsx(moreLinkClass, className)} {...props}>
      {children}
      <MoreChevron />
    </Link>
  );
}

/* ---------- Section head block: an h2 and at most one line ---------- */

export function SectionHead({
  title,
  lead,
  id,
  tone = "paper",
  className,
}: {
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  tone?: "paper" | "ink";
  className?: string;
}) {
  return (
    <header className={clsx("grid gap-4", className)}>
      <h2 id={id} className={tone === "ink" ? "text-on-ink" : "text-ink"}>
        {title}
      </h2>
      {lead && <p className={clsx("lead", tone === "ink" ? "text-on-ink-muted" : "text-muted")}>{lead}</p>}
    </header>
  );
}

/* ---------- Section wrapper ---------- */

export function Section({
  tone = "paper",
  size = "m",
  className,
  children,
  ...props
}: ComponentProps<"section"> & { tone?: "paper" | "paper-2" | "ink"; size?: "s" | "m" }) {
  return (
    <section
      className={clsx(
        size === "s" ? "section-s" : "section",
        tone === "ink" && "on-ink",
        tone === "paper-2" && "bg-paper-2",
        className,
      )}
      {...props}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/* ---------- Tag ---------- */

export function Tag({ children, tone = "paper" }: { children: ReactNode; tone?: "paper" | "ink" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-pill border px-3 py-1 text-sm",
        tone === "ink" ? "border-ink-rule text-on-ink-muted" : "border-rule text-muted",
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Check list ---------- */

export function CheckList({ items, tone = "paper" }: { items: readonly string[]; tone?: "paper" | "ink" }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg aria-hidden viewBox="0 0 20 20" className={clsx("mt-1 size-4 shrink-0", tone === "ink" ? "text-teal" : "text-accent")}>
            <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Breadcrumbs ---------- */

export function Breadcrumbs({ trail, tone = "ink" }: { trail: { name: string; path: string }[]; tone?: "ink" | "paper" }) {
  const ink = tone === "ink";
  return (
    <nav aria-label="Breadcrumb" className={clsx("text-sm", ink ? "text-on-ink-muted" : "text-muted")}>
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((b, i) => (
          <li key={b.path} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className={ink ? "text-ink-rule" : "text-rule"}>
                /
              </span>
            )}
            {i === trail.length - 1 ? (
              <span aria-current="page" title={b.name} className={clsx("inline-block max-w-[14rem] truncate py-3 sm:max-w-none", ink ? "text-on-ink" : "text-ink")}>
                {b.name}
              </span>
            ) : (
              <Link href={b.path} className={clsx("inline-flex min-h-11 items-center underline-offset-4 hover:underline", ink ? "hover:text-on-ink" : "hover:text-ink")}>
                {b.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Form fields: visible label, linked hint and error, reserved helper line ---------- */

/*
 * 52px fields with a white fill and a 3:1 edge; hover darkens the edge, focus
 * turns it charcoal and adds a soft teal glow, and the outline still appears
 * instantly for keyboard users. Errors swap the edge to red and say why below.
 */
const fieldBase =
  "w-full min-h-13 scroll-mt-28 scroll-mb-28 rounded-field border bg-paper-2 px-4 py-3 text-md text-ink " +
  "placeholder:text-muted/80 transition-[border-color,box-shadow,background-color] duration-[var(--dur-short)] ease-[var(--ease-out)] " +
  "focus:border-accent focus:bg-paper focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-accent)_22%,transparent)] focus:outline-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-55";

const edge = (error?: string) => (error ? "border-error focus:border-error" : "border-muted hover:border-ink");

function Label({ id, label, optional }: { id: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={id} className="text-sm font-medium text-ink">
      {label}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
    </label>
  );
}

function Help({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <p id={`${id}-help`} className={clsx("flex min-h-[1lh] items-start gap-1.5 text-sm", error ? "font-semibold text-error" : "text-muted")}>
      {error && (
        <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0" fill="currentColor">
          <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-.9 4.5h1.8v5h-1.8v-5Zm0 6.5h1.8v1.8h-1.8V13Z" />
        </svg>
      )}
      {error ?? hint ?? ""}
    </p>
  );
}

/** Strips a trailing "(optional)" from a label so it can be styled separately. */
function splitOptional(label: string) {
  const m = label.match(/^(.*?)\s*\(optional\)\s*$/i);
  return m ? { text: m[1], optional: true } : { text: label, optional: false };
}

export function Field({
  label,
  name,
  error,
  hint,
  className,
  required,
  ...props
}: ComponentProps<"input"> & { label: string; name: string; error?: string; hint?: string }) {
  const id = props.id ?? `f-${name}`;
  const l = splitOptional(label);
  return (
    <div className={clsx("grid content-start gap-2", className)}>
      <Label id={id} label={l.text} optional={l.optional} />
      <input
        id={id}
        name={name}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-help` : undefined}
        className={clsx(fieldBase, edge(error))}
        {...props}
      />
      {(hint || error) && <Help id={id} hint={hint} error={error} />}
    </div>
  );
}

export function TextArea({
  label,
  name,
  error,
  hint,
  className,
  ...props
}: ComponentProps<"textarea"> & { label: string; name: string; error?: string; hint?: string }) {
  const id = props.id ?? `f-${name}`;
  const l = splitOptional(label);
  return (
    <div className={clsx("grid content-start gap-2", className)}>
      <Label id={id} label={l.text} optional={l.optional} />
      <textarea
        id={id}
        name={name}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-help` : undefined}
        className={clsx(fieldBase, "min-h-32 resize-y leading-relaxed", edge(error))}
        {...props}
      />
      {(hint || error) && <Help id={id} hint={hint} error={error} />}
    </div>
  );
}

export function Select({
  label,
  name,
  children,
  className,
  error,
  ...props
}: ComponentProps<"select"> & { label: string; name: string; error?: string }) {
  const id = props.id ?? `f-${name}`;
  const l = splitOptional(label);
  return (
    <div className={clsx("grid content-start gap-2", className)}>
      <Label id={id} label={l.text} optional={l.optional} />
      <div className="relative">
        <select
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          data-lenis-prevent
          className={clsx(fieldBase, "field-select cursor-pointer appearance-none pr-12", edge(error))}
          {...props}
        >
          {children}
        </select>
        {/* Brand chevron in place of the browser's arrow */}
        <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-2">
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {error && <Help id={id} error={error} />}
    </div>
  );
}

/**
 * A headline's words as separate spans, rendered on the server so the hero
 * entrance can move them without changing the markup React hydrates.
 */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span data-word suppressHydrationWarning className="inline-block">
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/* Kept for the admin screens. */
export const SectionHeading = SectionHead;
