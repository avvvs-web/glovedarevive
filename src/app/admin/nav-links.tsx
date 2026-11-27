"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/clinics", label: "Clinics & spas" },
  { href: "/admin/enquiries", label: "Enquiries" },
];

/** Admin sidebar links with the current section marked. */
export function AdminNavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map((l) => {
        const current = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={current ? "page" : undefined}
              className={clsx(
                "flex min-h-11 items-center whitespace-nowrap rounded-xs px-3 text-sm hover:bg-ink-2 hover:text-paper",
                current ? "bg-ink-2 font-semibold text-paper" : "text-fg-inverse-muted",
              )}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}
