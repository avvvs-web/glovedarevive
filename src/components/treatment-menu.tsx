"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animateSwap } from "./motion";
import { MoreChevron, moreLinkClass } from "./ui";

type MenuItem = { slug: string; name: string; summary: string; price?: number };
type MenuGroup = { key: string; label: string; items: MenuItem[] };

/**
 * Switcher: the treatment menu by category. Every panel is in the HTML (search
 * engines and AI crawlers read the whole menu); the first is shown without script.
 */
export function TreatmentMenu({ groups }: { groups: MenuGroup[] }) {
  const [active, setActive] = useState(0);
  const panelsRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    animateSwap(panelsRef.current?.querySelector<HTMLElement>(`[data-panel="${active}"] ul`) ?? null, true);
  }, [active]);
  return (
    <div className="grid gap-10">
      <fieldset className="inline-flex min-w-0 max-w-full justify-self-start gap-1 overflow-x-auto rounded-pill bg-paper-2 p-1">
        <legend className="visually-hidden">Treatment category</legend>
        {groups.map((g, i) => (
          <span key={g.key}>
            <input
              type="radio"
              name="menu-category"
              id={`menu-${g.key}`}
              checked={i === active}
              onChange={() => setActive(i)}
              aria-controls={`menu-panel-${g.key}`}
              className="peer visually-hidden"
            />
            <label
              htmlFor={`menu-${g.key}`}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill px-3.5 text-sm font-medium text-muted sm:px-5 transition-[background-color,color,box-shadow] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:text-ink peer-checked:bg-paper peer-checked:text-ink peer-checked:shadow-card peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus"
            >
              {g.label}
              <span className="num opacity-70">{g.items.length}</span>
            </label>
          </span>
        ))}
      </fieldset>
      <div ref={panelsRef} className="grid">
      {groups.map(({ key, ...g }, i) => (
        <div key={key} id={`menu-panel-${key}`} data-panel={i} hidden={i !== active} className="grid gap-6">
        <ul className="grid gap-4 sm:grid-cols-2">
          {g.items.map((t) => (
            <li
              key={t.slug}
              className="group relative grid content-start gap-3 rounded-tile border border-rule bg-paper-2 p-6 transition-[transform,border-color] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-ink focus-within:border-ink md:p-8"
            >
              <h3 className="text-title">
                <Link href={`/treatments/${t.slug}`} className="after:absolute after:inset-0 after:rounded-tile group-hover:text-accent">
                  {t.name}
                </Link>
              </h3>
              <p className="text-muted">{t.summary}</p>
              {t.price ? (
                <p className="text-sm font-semibold text-accent">
                  <span className="num">From ₹{t.price.toLocaleString("en-IN")}</span>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <Link href={`/treatments#${key}`} className={`${moreLinkClass} justify-self-start`}>
          See the {g.label.toLowerCase()} treatments with photos
          <MoreChevron />
        </Link>
        </div>
      ))}
      </div>
    </div>
  );
}
