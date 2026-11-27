import clsx from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ---------- Button: eight states, sentence case, one filled primary per screen ---------- */

type ButtonVariant = "primary" | "secondary" | "quiet" | "on-ink" | "on-ink-quiet" | "danger";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-card border px-6 text-md font-semibold whitespace-nowrap no-underline cursor-pointer " +
  "transition-[background-color,border-color,color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] " +
  "active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:translate-y-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-55 aria-busy:cursor-progress";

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

/** Text link with a hover underline; never an arrow glued to the label. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={clsx(
        "font-semibold text-accent underline decoration-1 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-ink",
        className,
      )}
      {...props}
    />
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

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-on-ink-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((b, i) => (
          <li key={b.path} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden className="text-ink-rule">
                /
              </span>
            )}
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-on-ink">
                {b.name}
              </span>
            ) : (
              <Link href={b.path} className="underline-offset-4 hover:text-on-ink hover:underline">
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

const fieldBase =
  "w-full min-h-12 rounded-card border bg-paper px-4 py-3 text-md text-ink placeholder:text-muted " +
  "transition-[border-color] duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus " +
  "disabled:cursor-not-allowed disabled:opacity-55";

function Help({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <p id={`${id}-help`} className={clsx("min-h-[1lh] text-sm", error ? "font-semibold text-error" : "text-muted")}>
      {error ?? hint ?? ""}
    </p>
  );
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
  return (
    <div className={clsx("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && <span className="text-error"> (required)</span>}
      </label>
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-help` : undefined}
        className={clsx(fieldBase, error ? "border-error" : "border-muted hover:border-ink")}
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
  className,
  ...props
}: ComponentProps<"textarea"> & { label: string; name: string; error?: string }) {
  const id = props.id ?? `f-${name}`;
  return (
    <div className={clsx("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-help` : undefined}
        className={clsx(fieldBase, "resize-y", error ? "border-error" : "border-muted hover:border-ink")}
        {...props}
      />
      {error && <Help id={id} error={error} />}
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
  return (
    <div className={clsx("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <select id={id} name={name} className={clsx(fieldBase, "border-muted hover:border-ink")} {...props}>
        {children}
      </select>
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
