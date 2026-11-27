# Gloveda Revive design system

Status: active. Last updated: 27 November 2026. Source of truth: `src/app/tokens.css` (scale and brand tokens) and `src/app/globals.css` (aliases, stamp). Rendered live at `/design-system` (not indexed). Built with the Hallmark skill (`theme: brand`, `redesign: full`); its stamp is at the top of `globals.css`.

## Brand

From the Revive brochure (Sept 2026) and the owner's direction:

- **Charcoal ground** `oklch(24.2% 0.011 254)` (#1c2025): the photo heroes, one band per page and the footer. Light and grey sections alternate between them, and two dark blocks never sit back to back.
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
| `rounded-card` (20px), `rounded-field` (12px), `rounded-sheet` (28px), `rounded-pill` | Corners: cards and photos, form fields, form panels, buttons and chips |
| `shadow-card`, `shadow-lift` | The two elevations: at rest, and on hover or for a floating panel |

Admin screens use a few aliases (`mist`, `line`, `fg-muted`, `danger`) that map to these tokens.

## Rules the sweep enforces

The Hallmark linter (`sloplint`) enforces these:

1. Every colour and font goes through a token. No literal hex values in components.
2. No eyebrow labels and no tracked capitals. Labels are the body face, a step smaller, in sentence case.
3. A heading has one weight and one colour. Never an italic or coloured word inside it; use a line break instead.
4. No middle-dot strings and no arrows typed into link text. Links say what they do ("See the clinic"); `TextLink` adds a chevron icon that nudges on hover, with no underline at rest.
5. Each screen has one filled primary action. Buttons are pills in sentence case, press in slightly when tapped, and carry all eight states (hover, active, focus-visible, disabled, busy…).
6. Sets of points are rounded cards (`FeatureGrid`), never cards inside cards. Icons sit beside the card's heading, not above it. Photos sit still on hover; the card around them lifts.
7. Motion is limited to `transform` and `opacity` (the header condenses by sliding, not by changing height). Everything is visible without script and under reduced motion.
8. Never invent a fact. Missing information is a dashed `.fill` slot ("Hours to be confirmed"), at most two per page.
9. `overflow-x: clip` on `html` and `body`; the container is capped at 1440px with 64, 24 or 16px gutters.

Run the linter before shipping UI changes:

```powershell
node $HOME\.claude\skills\hallmark\scripts\sloplint.mjs src --genre editorial --url http://localhost:3000/
```

Add `--render` to check the rendered page as well (set `HALLMARK_PUPPETEER` to a `puppeteer-core` install). Deliberate exceptions are recorded as `/* Hallmark · waive … */` lines at the top of `globals.css`, each with its reason.

## House style: the Apple-like finish

The owner asked for the site to look "as if Apple did the UI" (November 2026). That finish is now the house style:

- **One corner family:** 20px for cards and photos, 12px for fields, 28px for form panels, pills for buttons, chips and toggles.
- **Frosted bars:** the header and the clinic booking bar are charcoal glass at 90%, so text on them stays above 4.5:1. The header condenses on scroll (80 to 64px) by transform.
- **Light page heroes** for text-only pages; photo heroes stay dark.
- **Forms** sit in a white sheet with `shadow-lift`. Fields are softly filled with a 1px `muted` edge (3:1) and a teal focus glow.
- **Grouped lists:** FAQs are one rounded panel with dividers and a chevron; answers slide open where the browser supports it.
- **Segmented control** for the treatment categories; **bento grid** for the speciality clinics.

## Components (`src/components`)

| Component | Notes |
| --- | --- |
| `Button`, `ButtonLink`, `TextLink` | Pill buttons. Variants: `primary`, `secondary`, `quiet`, `on-ink`, `on-ink-quiet`, `danger`. `TextLink` is the chevron link (`moreLinkClass` and `MoreChevron` for plain `<a>` tags) |
| `FeatureGrid` | Rounded cards for a set of points, with an optional icon beside each heading. Surfaces: `tinted` (on paper), `raised` (on paper-2), `ink`. Icon sets live in `icon-sets.ts` |
| `SpecialityBento` | The speciality clinics as a bento grid; on `/ayurveda-centre` the tiles are the page's sections |
| `Section`, `SectionHead` | The section wrapper (`paper`, `paper-2`, `ink`) and the head block (an h2 plus one line) |
| `Field`, `TextArea`, `Select` | Visible label, linked help or error text, 52px tall. `Select` uses the browser's customisable picker where supported and lets the list scroll under Lenis |
| `ConcernCounter` | The hero signature: pick a concern, get the treatment, book it on WhatsApp |
| `TreatmentMenu` | Segmented category control over rounded treatment cards; every panel stays in the HTML for crawlers |
| `TreatmentCard`, `ClinicCard` | Rounded cards that lift on hover. Treatment cards are type only (one photo per category); clinic cards carry the clinic's photo on top |
| `FaqRows` | A grouped list of `<details>` rows; answers are crawlable without script |
| `VisitSection` | The page close: address, phone, hours slot and the booking form. Pass `tone` so it differs from the section above |
| `BookingBar` | Floating frosted call and WhatsApp bar on clinic pages; appears after the first screen |
| `PageHero` | Inner-page hero with breadcrumbs (also emitted as JSON-LD): a light banner, or a full photo hero with `media` |

## Photography

The photos in `public/images/` are 2400px wide, so they can run full-bleed in heroes. Replace them with the clinic's own photos when available, keeping the file names.
