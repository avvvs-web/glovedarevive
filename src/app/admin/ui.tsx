import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui";

export function PageTitle({ title, action, children }: { title: string; action?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl text-ink">{title}</h1>
        {children}
      </div>
      {action && (
        <Link href={action.href} className={buttonClass("primary")}>
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Loading">
      <div className="h-10 w-56 animate-pulse bg-line" />
      <div className="h-40 animate-pulse bg-line/60" />
    </div>
  );
}

const pill: Record<string, string> = {
  published: "bg-success/10 text-success",
  draft: "bg-warning/10 text-warning",
  new: "bg-teal-100 text-teal-900",
  contacted: "bg-success/10 text-success",
  closed: "bg-line text-fg-muted",
};

export function StatusPill({ status }: { status: string }) {
  return <span className={clsx("inline-flex rounded-pill px-2.5 py-0.5 text-xs font-semibold capitalize", pill[status])}>{status}</span>;
}

export function Notice({ tone = "success", children }: { tone?: "success" | "danger"; children: ReactNode }) {
  return (
    <p role="status" className={clsx("border-l-4 bg-paper p-4 text-sm", tone === "success" ? "border-success" : "border-danger")}>
      {children}
    </p>
  );
}
