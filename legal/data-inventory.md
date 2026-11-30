# Data inventory: Gloveda Revive website

Version 0.3, 30 November 2026. Written from the code at commit `4b0c82c` plus the working-tree changes of 30 November (enquiry delete and search, pseudonymised rate-limit keys, audit-log retention setting), and from the live Vercel deployment.

> **Draft for review by a qualified lawyer in India. Not legal advice.** This is a working record of what the website does with personal data. It does not show that the site complies with the DPDP Act or any other law.

## Who is responsible

| Role | Who | Status |
| --- | --- | --- |
| Data Fiduciary | Arya Vaidya Vilasini Vaidya Sala (`site.legalParent` in `src/content/site.ts`). Gloveda Revive is its brand | Legal form and registered address: [[PLACEHOLDER: legal form, e.g. partnership, company or trust, and registered address]] |
| Person who answers questions about personal data / Grievance Officer | [[PLACEHOLDER: name, designation, email, phone]] | Not appointed yet |
| Data Processors | Vercel Inc. (hosting, functions, analytics, file storage); Neon (Postgres database, through Vercel's Neon integration) | Written processing terms: [[PLACEHOLDER: confirm Vercel and Neon data processing agreements are accepted for this account]] |

## Personal data the website handles

| # | Data | Whose | Source | Purpose | Lawful basis (for the lawyer to confirm) | Shared with | Where it is stored | Kept for |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Name, phone, optional email, chosen clinic, chosen treatment, free-text message | Clients asking for an appointment | Booking form (`src/components/enquiry-form.tsx`, `src/app/actions/enquiry.ts`) | Call back to arrange a visit | Data given voluntarily for a stated purpose (DPDP s.7(a)), or consent (s.6) | Vercel, Neon (processors). Clinic staff through the admin panel | `enquiries` table in Neon. Region: [[PLACEHOLDER: Neon region, from the Neon console]] | 24 months from submission, then deleted by the daily job `/api/cron/purge-enquiries`. Staff can delete one sooner (admin panel, audited) |
| 2 | Name, phone, optional email, business or property name, location message | Prospective partners (people acting for a business) | Partner form on the home page | Reply about a partnership | As row 1 | As row 1 | As row 1 | As row 1 |
| 3 | Possible health details typed into the free-text message | Clients | Free-text message field | Not requested. The form does not ask for it | Not sought. Sensitive in practice | As row 1 | As row 1 | As row 1 |
| 4 | IP address, stored only as a keyed hash in a rate-limit key (`enquiry:<hash>`, `storedKey()` in `src/lib/rate-limit.ts`) | Anyone who sends a form | `src/lib/rate-limit.ts` | Stop spam and repeated automated posts | Legitimate security purpose. Lawyer to confirm the basis | Vercel, Neon | `rate_limits` table in Neon | About 24 hours (same daily job) |
| 5 | Email and IP address, stored only as keyed hashes in rate-limit keys for failed sign-ins | Staff, and anyone who tries to sign in | `src/lib/auth.ts` | Stop password guessing | As row 4 | As row 4 | As row 4 | As row 4 |
| 6 | Name, email, bcrypt password hash, last sign-in time, session cut-off time | Staff (admins) | Created by `npm run admin` or the first-deploy seed | Admin panel access | Employment or engagement. Lawyer to confirm | Vercel, Neon | `admins` table | Until the admin is removed |
| 7 | Staff session cookie `__Host-gr_admin` (signed token holding the admin's ID) | Staff | `src/lib/auth.ts` | Keep staff signed in | Strictly necessary | None | Staff member's browser | 8 hours or until sign-out |
| 8 | Which admin did what, and when (action, record type, record ID) | Staff | `audit_log` table, written by admin actions and sign-in/out | Accountability for changes | Legitimate security purpose | Vercel, Neon | `audit_log` table | Kept until `AUDIT_LOG_RETENTION_MONTHS` is set; never less than 12 months (see gap 7) |
| 9 | Page views, referrer, browser and device type, country derived from IP and shown only as totals; page loading speed | All visitors | `<Analytics />` and `<SpeedInsights />` in `src/app/layout.tsx` (Vercel Web Analytics and Speed Insights) | Aggregate statistics about which pages are used and how fast they load | Lawyer to confirm. Vercel says these tools set no cookies | Vercel | Vercel | Set by Vercel: [[PLACEHOLDER: retention on the Vercel plan in use]] |
| 10 | Request logs (IP address, user agent, path, time) | All visitors | Vercel platform | Running and debugging the service | Lawyer to confirm | Vercel | Vercel | Set by Vercel: [[PLACEHOLDER: log retention on the Vercel plan in use]] |
| 11 | Clinic photos uploaded by staff | No personal data expected; a photo could show staff or clients | Admin panel, Vercel Blob (when `BLOB_READ_WRITE_TOKEN` is set) | Show clinics on the site | Consent of anyone pictured | Public (published on the site) | Vercel Blob | Until removed by staff |

## What the website does not do

Verified in the code at the commit above:

- No public user accounts and no payments.
- No email or SMS sending.
- No advertising, social media or cross-site tracking scripts, and no cookies for visitors.
- No automated decisions or profiling, and no AI processing of submitted data.
- No age check, so a child could send a booking request (see gap 10).

## Where processing happens

- **Vercel functions:** the live deployment of 28 November 2026 runs in the `iad1` region (Washington, D.C., USA). Form submissions are therefore processed in the United States.
- **Neon database:** region not confirmed: [[PLACEHOLDER: Neon region]].
- DPDP s.16 allows transfers outside India unless the Government restricts a country by notification. Lawyer to confirm there is no restriction that applies.

## Leaves the website directly, not through it

- **WhatsApp links** (`wa.me`) open WhatsApp with a pre-filled message. Anything sent there is handled by WhatsApp (Meta) and by whoever answers on the clinic's number, not by this website's database.
- **Phone calls** to the numbers shown on the site.
- **Google Maps links** open Google's own service.
- **Links to the sister brand,** Gloveda Experience, open that site.
