"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animateSwap } from "./motion";
import { MoreChevron, moreLinkClass } from "./ui";

export type CounterOption = {
  concern: string;
  treatment: { slug: string; name: string; summary: string };
};

/**
 * The hero's signature: pick what bothers you, see the treatment made for it,
 * book it on WhatsApp in one tap. Radios in a fieldset, so it works by
 * keyboard and the first answer is in the HTML before any script runs.
 */
export function ConcernCounter({ options, whatsapp }: { options: CounterOption[]; whatsapp: string }) {
  const [active, setActive] = useState(0);
  const answerRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    animateSwap(answerRef.current);
  }, [active]);
  const current = options[active];
  const message = encodeURIComponent(`Hi Gloveda Revive, I'd like to book the ${current.treatment.name} (for ${current.concern.toLowerCase()}).`);

  return (
    <div className="on-paper grid gap-8 rounded-sheet bg-paper p-6 shadow-lift text-ink sm:p-10">
      <fieldset className="grid gap-4">
        <legend className="mb-4 font-display text-title text-ink">What would you like help with?</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o, i) => (
            <span key={o.concern}>
              <input
                type="radio"
                name="concern"
                id={`concern-${i}`}
                value={o.concern}
                checked={i === active}
                onChange={() => setActive(i)}
                className="peer visually-hidden"
              />
              <label
                htmlFor={`concern-${i}`}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-pill border border-rule px-4 text-sm transition-colors duration-[var(--dur-micro)] hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus"
              >
                {o.concern}
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      <div ref={answerRef} aria-live="polite" className="grid gap-4 border-t border-rule pt-8">
        <p className="text-sm text-muted">Recommended for {current.concern.toLowerCase()}</p>
        <h2 className="text-section">{current.treatment.name.replace(/^Gloveda\s+/, "")}</h2>
        <p className="max-w-[48ch] text-muted">{current.treatment.summary}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <a
            href={`https://wa.me/${whatsapp}?text=${message}`}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center justify-center rounded-pill bg-ink px-6 font-semibold text-paper transition-[background-color,transform] duration-[var(--dur-short)] hover:bg-ink-2 active:scale-[0.97]"
          >
            Book on WhatsApp
          </a>
          <Link
            href={`/treatments/${current.treatment.slug}`}
            className={moreLinkClass}
          >
            How the treatment works
            <MoreChevron />
          </Link>
        </div>
      </div>
    </div>
  );
}
