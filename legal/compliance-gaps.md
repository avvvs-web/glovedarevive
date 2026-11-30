# Legal and compliance: open items and gaps

Status: draft, updated 30 November 2026 (first version 27 November 2026). Code fixes of 30 November are in the working tree; they reach the live site only after they are committed and pushed. Owner: the business, with a qualified lawyer in India.

> **Drafts for review by a qualified lawyer in India. Not legal advice.**
>
> - **No compliance claim:** nothing here, and nothing on the site, means the website complies with the DPDP Act, 2023, the DPDP Rules, 2025, the IT Act, 2000, the Consumer Protection Act, 2019 or any other law.
> - **Rules still coming in:** most of the DPDP Rules are expected to apply from 13 May 2027, and a change to that date has been proposed. Check the current position before publishing.

## Documents in this folder

| File | What it is | Live on the site? |
| --- | --- | --- |
| [privacy-policy.md](privacy-policy.md) | Full privacy notice with DPDP rights, transfers, children and the Grievance Officer | A shorter web version is now in `src/app/(site)/privacy/page.tsx`, with unknown facts as dashed blanks |
| [terms-of-use.md](terms-of-use.md) | Terms, with clinic registrations, health information and grievance details | No. `/terms` shows the 27 November draft |
| [cookie-notice.md](cookie-notice.md) | Cookie notice | Yes, `/cookies` now matches |
| [grievance-and-requests-procedure.md](grievance-and-requests-procedure.md) | Internal process for complaints and access, correction and erasure requests | Internal only |
| [breach-response.md](breach-response.md) | Internal steps if personal data is exposed | Internal only |
| [data-inventory.md](data-inventory.md) | What personal data the site handles, where and for how long | Internal only |
| [health-claims-review.md](health-claims-review.md) | The site's health and quality claims, listed for the lawyer | Internal only |

## Facts the business must supply

Every `[[PLACEHOLDER: …]]` in the drafts. The main ones:

| Item | Needed in |
| --- | --- |
| Legal form and registered address of Arya Vaidya Vilasini Vaidya Sala | Privacy, terms |
| Grievance Officer: name, designation, email, phone, postal address, and a deputy | Privacy, terms, `/contact`, procedure |
| A dedicated privacy mailbox and the public contact email (`NEXT_PUBLIC_CONTACT_EMAIL`) | Privacy, terms |
| Clinic registration numbers under the Kerala Clinical Establishments Act, and the doctors' registration details | Terms |
| ISO standard, certificate number and scope | Footer badge, claims review |
| City whose courts hear disputes | Terms |
| Response times for grievances and data requests | Privacy, terms, procedure |
| Neon database region, and Vercel and Neon log and analytics retention on the plan in use | Privacy, inventory |
| Retention period for the admin audit log | Privacy, purge job |
| Publication date | All three public documents |

## Gaps

"Fixed in code" means the change is in the working tree, with tests where it is behaviour. "Draft" means only the documents in this folder cover it.

| # | Gap | Severity | Status | Fix | Owner |
| --- | --- | --- | --- | --- | --- |
| 1 | The privacy page does not mention the short-lived IP records used against spam | Medium | Fixed in code: on `/privacy`; IPs are now stored only as keyed hashes | – | Developer |
| 2 | No named Grievance Officer or response time | High | Draft: placeholders in privacy and terms, plus a procedure | Business appoints the person; lawyer confirms the timelines | Business, lawyer |
| 3 | The form note was not linked to the privacy policy | Medium | Fixed in code: the note links to `/privacy` | – | Developer |
| 4 | Health details may be typed into the free-text field | Medium | Partly fixed: the booking form now says "Please don't include medical details…" under the message box, and `/privacy` asks the same | Lawyer confirms the wording, and whether consent is needed for health details sent anyway | Lawyer |
| 5 | Hosting and database regions are not stated | Low | Partly fixed: `/privacy` says the servers are in the United States; the Neon region is a dashed blank | Read the region in the Neon console | Developer |
| 6 | The privacy page did not say analytics report visitor country as totals | Low | Fixed in code: on `/privacy` and `/cookies` | – | Developer |
| 7 | `audit_log` had no retention limit | Low | Fixed in code, waiting on a decision: the daily job deletes audit rows older than `AUDIT_LOG_RETENTION_MONTHS` (never under 12). Unset keeps them | Business picks the period and sets the variable in Vercel | Business |
| 8 | The live privacy page said enquiries are kept "unless you become a client", which the code does not do | Low | Fixed in code: `/privacy` now describes what the purge job does | – | Developer |
| 9 | Personal data is processed in the USA (Vercel `iad1`) | Medium | Disclosed on `/privacy` | Lawyer confirms no transfer restriction applies; consider moving functions to `bom1` (Mumbai) in Vercel settings if the business prefers processing in India | Lawyer, business |
| 10 | No age check. A child could send a booking request, and the DPDP Act requires verifiable parental consent for under-18s | Medium | Partly fixed: `/privacy` asks under-18s to have a parent or guardian contact the clinic | Lawyer advises whether a confirmation checkbox is needed | Lawyer |
| 11 | Staff could not delete a single enquiry or search the inbox | Medium | Fixed in code: **Find a person** search (name, phone, email, across both queues) and an audited **Delete permanently** on each enquiry; tests in `tests/enquiries.test.ts`; steps in `docs/admin-guide.md` | – | Developer |
| 12 | From the date the DPDP Rules apply, certain logs may have to be kept for at least one year; the site deletes rate-limit records after 24 hours and relies on Vercel's own log retention | Medium, from May 2027 | Open | Lawyer confirms what must be kept; then set retention for `audit_log`, rate-limit records and Vercel logs to match | Lawyer, developer |
| 13 | Health and quality claims (obesity, migraine, menstrual health, "results from the first session", "100% natural", "ISO certified") may fall under the DMR Act, the drug-advertising rules, consumer-protection guidelines on misleading ads and the ASCI Code | High | Listed in health-claims-review.md | Lawyer reviews each claim; reword, back with evidence or remove | Lawyer, business |
| 14 | Clinic and practitioner registration details are not shown | Medium | Draft: placeholder table in terms-of-use.md | Business supplies the numbers; lawyer confirms what must be displayed | Business, lawyer |
| 15 | Data processing terms with Vercel and Neon are not confirmed for this account | Low | Open | Confirm the providers' data processing terms apply to the account | Business |
| 16 | No breach-response or grievance process existed | Medium | Draft: both procedures written | Business fills in the contacts and adopts them | Business |

## Keeping the documents true

- **Scripts, embeds and form fields:** update `cookie-notice.md`, `privacy-policy.md` and `data-inventory.md`, and the live pages, whenever one is added.
- **Trackers:** if a tag manager, chat widget, advertising pixel or embedded map is added, the "no cookies" statement stops being true and a consent banner may be needed.
- **Site copy:** add any new claim on a treatment or condition to `health-claims-review.md` before it is published.
