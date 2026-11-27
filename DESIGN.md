# Gloveda Revive design system

Status: active. Source of truth: `src/app/tokens.css` (scale and brand tokens) and `src/app/globals.css` (aliases, stamp). Rendered live at `/design-system` (not indexed). Built with the Hallmark skill (`theme: brand`, `redesign: full`); its stamp is at the top of `globals.css`.

## Brand

From the Revive brochure (Sept 2026) and the owner's direction:

- **Charcoal ground** `oklch(24.2% 0.011 254)` (#1c2025): the hero, the bands, the footer. Posture: *committed*, so charcoal carries 30 to 60% of each page.
- **Revive teal** `oklch(83.4% 0.037 219)` (#afcfd9): headings and signals **on charcoal only** (9.5:1).
- **Paper** `oklch(97% 0.006 220)`: the light ground, tinted toward the teal. Never pure white.
- **Accent** `oklch(46% 0.06 222)`: links and controls on paper.
- **Marcellus** is the brand face, for display only and in one weight. **Montserrat** (400 and 600) is the body face.

## Tokens

| Token (Tailwind utility) | Use |
| --- | --- |
| `paper`, `paper-2`, `paper-3` | Page ground, a tinted band, photo placeholders |
| `ink`, `ink-2` | Text on paper; the charcoal ground |
| `muted` | Secondary text on paper (≥4.5:1) and input borders (≥3:1) |
| `rule` | Hairlines between rows |
| `accent`, `focus` | Links and controls on paper; the focus ring |
| `teal`, `on-ink`, `on-ink-muted`, `ink-rule` | Text, signals and lines on charcoal |
| `error`, `success`, `warning` | Form and admin states only |
| `text-display`, `text-display-s`, `text-section`, `text-title`, `text-lead` | Type scale (fluid; 84, 60, 52, 25 and 21px at 1440) |
| `--space-*`, `--section-gap*`, `--dur-*`, `--ease-*` | Spacing, section rhythm and motion |

Admin screens use a few aliases (`mist`, `line`, `fg-muted`, `danger`) that map to these tokens.

## Rules the sweep enforces

The Hallmark linter (`sloplint`) enforces these:

1. Every colour and font goes through a token. No literal hex values in components.
2. No eyebrow labels and no tracked capitals. Labels are the body face, a step smaller, in sentence case.
3. A heading has one weight and one colour. Never an italic or coloured word inside it; use a line break instead.
4. No middle-dot strings and no arrows glued to link text. Links say what they do ("See the clinic").
5. Each screen has one filled primary action. Buttons are sentence case and carry all eight states (hover, active, focus-visible, disabled, busy…).
6. Use hairlines, not cards inside cards. Photos sit in `.photo-frame` with a 2px radius.
7. Motion is limited to `transform` and `opacity`. There is one reveal (`.reveal`, scroll-driven), and everything is visible without script and under reduced motion.
8. Never invent a fact. Missing information is a dashed `.fill` slot ("Hours to be confirmed"), at most two per page.
9. `overflow-x: clip` on `html` and `body`; the container is capped at 1440px with 64, 24 or 16px gutters.

Run the linter before shipping UI changes:

```powershell
node $HOME\.claude\skills\hallmark\scripts\sloplint.mjs src --genre editorial --url http://localhost:3000/
```

## Components (`src/components`)

| Component | Notes |
| --- | --- |
| `Button`, `ButtonLink`, `TextLink` | Variants: `primary`, `secondary`, `quiet`, `on-ink`, `on-ink-quiet`, `danger` |
| `Section`, `SectionHead` | The section wrapper (`paper`, `paper-2`, `ink`) and the head block (an h2 plus one line) |
| `Field`, `TextArea`, `Select` | Visible label, linked help or error text, 48px tall |
| `ConcernCounter` | The hero signature: pick a concern, get the treatment, book it on WhatsApp |
| `TreatmentMenu` | Category switcher; every panel stays in the HTML for crawlers |
| `TreatmentCard`, `ClinicCard` | Catalogue entries set in type; one photo per category, not per card |
| `FaqRows` | `<details>` rows; answers are crawlable without script |
| `VisitSection` | The page close: address, phone, hours slot and the booking form |
| `BookingBar` | Sticky call and WhatsApp bar; appears after the first screen |
| `PageHero` | Inner-page banner with breadcrumbs (also emitted as JSON-LD) |

## Photography

The brochure photos are 190 to 1124px wide, so no photo runs wider than half the container. Better originals from the clinic should replace the files in `public/images/` (keep the file names), and can then run larger.
