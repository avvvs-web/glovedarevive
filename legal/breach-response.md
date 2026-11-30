# Personal data breach response: Gloveda Revive website

Version 0.1 (draft), 30 November 2026. Owner: [[PLACEHOLDER: name]]

> **Draft for review by a qualified lawyer in India. Not legal advice.** The DPDP Act (s.8(6)) requires a Data Fiduciary to tell the Data Protection Board and each affected person about a personal data breach. Under the DPDP Rules, 2025 a detailed report to the Board is due within 72 hours. That Rule is expected to apply from 13 May 2027. Confirm the current timelines, and whether CERT-In's six-hour cyber-incident reporting direction (April 2022) also applies, before relying on this.

## What counts

A personal data breach is any unauthorised processing, or accidental disclosure, access, change or loss of personal data, that compromises its confidentiality, integrity or availability. Examples for this site:

- someone signs in to the admin panel who should not;
- the database connection string leaks, for example in a public repository or a screenshot;
- an export or screenshot of the enquiry inbox is sent to the wrong person.

## Steps

1. **Contain** (first hour).
   - Rotate the leaked secret: `DATABASE_URL` through Neon, `AUTH_SECRET` in Vercel, then redeploy. Rotating `AUTH_SECRET` signs out every admin.
   - Remove or reset the affected admin account with `npm run admin`.
   - If a bad deploy caused it, roll back the deploy in Vercel.
2. **Preserve evidence.**
   - Export the relevant `audit_log` rows and Vercel logs before they expire.
   - Write down the timeline as it happens.
3. **Assess.** Work out what data was involved, how many people, from when to when, and the likely harm. Enquiries hold names, phone numbers and possibly health details people typed in.
4. **Notify.** The Grievance Officer decides, with the lawyer:
   - **Data Protection Board:** an initial report without delay, and a detailed report within [[PLACEHOLDER: 72 hours, confirm]].
   - **Affected people:** without delay, in plain language. Say what happened, what data was involved, what we have done and what they can do. Give them a contact.
   - **CERT-In,** if the incident is in scope: [[PLACEHOLDER: lawyer to confirm]].
5. **Fix and review.** Fix the cause, then within [[PLACEHOLDER: period]] write a short review covering:
   - what happened;
   - why it happened;
   - what changes, and who owns each change.

## Contacts

| Role | Name | Phone | Email |
| --- | --- | --- | --- |
| Grievance Officer | [[PLACEHOLDER]] | [[PLACEHOLDER]] | [[PLACEHOLDER]] |
| Website developer | [[PLACEHOLDER]] | [[PLACEHOLDER]] | [[PLACEHOLDER]] |
| Lawyer | [[PLACEHOLDER]] | [[PLACEHOLDER]] | [[PLACEHOLDER]] |
| Vercel account owner | [[PLACEHOLDER]] | [[PLACEHOLDER]] | [[PLACEHOLDER]] |
