import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

// The admin panel reads the session cookie on every request; navigations may block.
export const instant = false;

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/clinics", label: "Clinics & spas" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

async function AdminIdentity() {
  const admin = await requireAdmin();
  return (
    <div className="grid gap-3 text-sm">
      <p className="text-fg-inverse-muted">
        Signed in as <span className="block truncate text-paper">{admin.email}</span>
      </p>
      <form action={logout}>
        <button type="submit" className="cursor-pointer text-teal underline-offset-4 hover:underline">
          Sign out
        </button>
      </form>
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[15rem_1fr]">
      <aside className="on-ink flex flex-col gap-8 p-6 lg:sticky lg:top-0 lg:h-dvh">
        <Link href="/admin" className="flex items-center gap-3">
          <Image src="/brand/logo-stacked-white.png" alt="Gloveda Revive" width={262} height={168} className="h-11 w-auto" />
          <span className="text-sm text-teal">Admin</span>
        </Link>
        <nav aria-label="Admin">
          <ul className="flex gap-1 overflow-x-auto lg:grid">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block whitespace-nowrap rounded-xs px-3 py-2 text-sm text-fg-inverse-muted hover:bg-ink-2 hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/" className="block whitespace-nowrap rounded-xs px-3 py-2 text-sm text-fg-inverse-muted hover:bg-ink-2 hover:text-paper" target="_blank">
                View site ↗
              </Link>
            </li>
          </ul>
        </nav>
        <div className="lg:mt-auto">
          <Suspense fallback={null}>
            <AdminIdentity />
          </Suspense>
        </div>
      </aside>
      <div className="min-w-0 p-5 sm:p-8 lg:p-10">{children}</div>
    </div>
  );
}
