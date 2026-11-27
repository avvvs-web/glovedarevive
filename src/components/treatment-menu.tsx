"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animateSwap } from "./motion";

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
      <fieldset className="flex flex-wrap gap-2">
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
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill border border-rule px-5 text-sm transition-colors duration-[var(--dur-micro)] hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus"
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
        <ul className="border-t border-rule" data-reveal>
          {g.items.map((t) => (
            <li key={t.slug} className="group relative grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-[var(--gap-columns)]">
              <h3 className="text-title md:col-span-5">
                <Link href={`/treatments/${t.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                  {t.name}
                </Link>
              </h3>
              <p className="text-muted md:col-span-5">{t.summary}</p>
              <p className="text-sm font-semibold text-accent md:col-span-2 md:text-right">
                {t.price ? <span className="num">From ₹{t.price.toLocaleString("en-IN")}</span> : "Details"}
              </p>
            </li>
          ))}
        </ul>
        <Link href={`/treatments#${key}`} className="justify-self-start font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-ink">
          See the {g.label.toLowerCase()} treatments with photos
        </Link>
        </div>
      ))}
      </div>
    </div>
  );
}
