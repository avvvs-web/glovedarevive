# Legal pages: open items and gaps

Status: draft, 27 November 2026. Owner: the business, with a qualified lawyer in India.

> The pages at `/privacy`, `/terms` and `/cookies` are drafts for review by a qualified lawyer. They are not legal advice and do not make the site "compliant" with India's Digital Personal Data Protection Act, 2023 (DPDP) or any other law. Check current requirements, including the DPDP Rules, before publishing.

## Facts the business must supply

These show on the pages as dashed blanks until filled in (`src/app/(site)/terms/page.tsx`).

| Item | Where |
| --- | --- |
| Registered address of Arya Vaidya Vilasini Vaidya Sala | Terms: opening paragraph |
| City whose courts hear disputes | Terms: "Law and disputes" |
| Grievance officer name and contact | Terms: "Contact and grievances". The privacy policy should name the same person |
| Publication date ("Last updated") | Terms |
| Contact email (`NEXT_PUBLIC_CONTACT_EMAIL`) | All three pages show it once set |

## What the site does, from the code

| Data | Source | Purpose | Kept for | Notes |
| --- | --- | --- | --- | --- |
| Name, phone, optional email, clinic, treatment, message | Booking and partner forms | Reply to the request | 24 months, deleted daily by `/api/cron/purge-enquiries` | In the privacy policy |
| IP address (and email for staff sign-in) | `src/lib/rate-limit.ts`, `src/lib/auth.ts` | Stop form spam and password guessing | About 24 hours (same cron) | **Not in the privacy policy yet** |
| Staff session cookie `__Host-gr_admin` | `src/lib/auth.ts` | Keep staff signed in | 8 hours | In the cookie notice |
| Admin actions | `audit_log` table | Accountability | No limit set | Staff data only |
| Page views, loading speed, visitor country (derived by Vercel from the IP, shown only as totals) | Vercel Web Analytics, Speed Insights | Aggregate statistics | Set by Vercel | Cookie-free. No precise location is collected anywhere |

## Gaps

| # | Gap | Severity | Suggested fix | Owner |
| --- | --- | --- | --- | --- |
| 1 | The privacy policy does not mention the short-lived IP records used against spam | Medium | Add one sentence under "What we collect" | technical-writer |
| 2 | No named grievance officer or response time | High for DPDP | Business names a person; add to privacy policy and terms | Business, lawyer |
| 3 | Forms have no notice link at the point of collection beyond the one-line note | Medium | Link "We only use your details…" to `/privacy` | frontend-engineer |
| 4 | Health-related messages may reach the free-text field | Medium | Lawyer to advise on wording that discourages medical details in the form | Lawyer |
| 5 | Hosting and database regions are not stated | Low | Confirm Vercel and Neon regions, then add to the privacy policy | devops-engineer |
| 6 | The privacy policy does not say that analytics report visitor country as totals | Low | Add to the "Analytics" paragraph | technical-writer |
| 7 | `audit_log` has no retention limit | Low | Decide a period and add it to the purge job | backend-engineer |

## Keeping the pages true

Update `/cookies` and `/privacy` whenever a script, embed, SDK or form field is added. The cookie notice was written from the code: if a tag manager, chat widget, Meta pixel or embedded map is added, the "no cookies" statement stops being true and a consent banner may be needed.
