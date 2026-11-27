# Gloveda Revive

Website and admin panel for **Gloveda Revive**, the everyday-price Ayur-Medi cosmetic clinic from Arya Vaidya Vilasini Vaidya Sala (est. 1921). Sister site to [Gloveda Experience](https://www.glovedaexperience.com), which serves luxury resorts.

- **Public site:** treatments, clinics, the Ayurveda centre, heritage, FAQ, partner enquiries and booking requests.
- **Admin panel (`/admin`):** staff add and edit clinics and spas as the business expands, publish or hide them, and work through booking enquiries.
- **Search and AI visibility:** per-page metadata, JSON-LD (MedicalClinic, Service, FAQPage, BreadcrumbList, Organization), sitemap, `robots.txt` that welcomes AI crawlers, and a generated `/llms.txt`.

Audience for this file: the developer or agency maintaining the site. Clinic staff should read [docs/admin-guide.md](docs/admin-guide.md).

## Quick start

Requires Node 20.9+ (tested on Node 25) and npm.

```powershell
npm install
copy .env.example .env.local
```

Edit `.env.local`: set `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12+ characters) and set `NEXT_PUBLIC_SITE_URL=http://localhost:3000`. Leave `DATABASE_URL` unset.

```powershell
npm run dev
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin.

Without `DATABASE_URL`, the app runs an embedded Postgres (PGlite) in `.data/pglite`. It migrates itself and seeds the Kannur clinic and the first admin on first use. To reset local data, stop the server and delete `.data`.

## Scripts

| Command | What it does | Safe to repeat |
| --- | --- | --- |
| `npm run dev` | Dev server on port 3000 | Yes |
| `npm run build` | Production build | Yes |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` | Yes |
| `npm run lint` | ESLint | Yes |
| `npm test` | Vitest: validation, auth, rate limiting (in-memory Postgres) | Yes |
| `npm run db:generate` | Creates a SQL migration in `drizzle/` after you change `src/db/schema.ts` | Yes |
| `npm run db:migrate` | Applies migrations to `DATABASE_URL` and seeds if empty. Does nothing without `DATABASE_URL` | Yes |
| `npm run admin -- list` | Lists admins in `DATABASE_URL` | Yes |
| `npm run admin -- add <email> "<name>"` | Adds an admin; password from the `ADMIN_PASSWORD` env var | No, the email must be new |
| `npm run admin -- reset <email>` | Sets a new password from `ADMIN_PASSWORD` and signs that admin out everywhere | Yes |
| `npm run admin -- remove <email>` | **Deletes** an admin. Their sessions stop at once | Destructive |

## Deploying to Vercel

> Untested here: no Vercel project or Neon database was available while building. The steps follow Vercel's standard flow.

1. Push the repository to GitHub and import it in Vercel. The framework preset is detected as Next.js.
2. In the project's **Storage** tab, add a **Neon Postgres** database. This sets `DATABASE_URL` for you.
3. Optional: add **Blob** storage for clinic photo uploads (sets `BLOB_READ_WRITE_TOKEN`).
4. In **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` and `CRON_SECRET` (see [.env.example](.env.example)).
5. Deploy. Vercel runs `npm run vercel-build`, which applies migrations, seeds the Kannur clinic and the first admin, then builds.
6. Sign in at `/admin`, then **remove `ADMIN_PASSWORD`** from Vercel. Manage admins afterwards with `npm run admin`.
7. Point the domain at Vercel, then submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

`vercel.json` schedules a daily job (`/api/cron/purge-enquiries`). It deletes enquiries older than 24 months, as the privacy policy promises.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/` | Brand facts, treatments, FAQs, navigation. **Edit copy here.** |
| `src/app/(site)/` | Public pages |
| `src/app/admin/` | Admin panel; all writes in `src/app/admin/actions.ts` |
| `src/db/` | Drizzle schema, connection (Neon or PGlite), seed |
| `src/lib/auth.ts` | Sessions, the `requireAdmin()` gate, login rate limits |
| `src/lib/seo.ts`, `src/app/llms.txt/` | Structured data and the AI-assistant summary |
| `src/app/tokens.css`, `globals.css` | Design tokens (see [DESIGN.md](DESIGN.md)) |
| `drizzle/` | SQL migrations, generated; do not edit by hand |
| `docs/adr/` | Architecture decisions |

### Editing content

- **Treatments:** `src/content/treatments.ts`. Set `priceFrom` (INR) on a treatment and the price appears on cards, treatment pages, structured data and `llms.txt`.
- **FAQs:** `src/content/faq.ts`. Every answer opens with a direct sentence so search engines and AI assistants can quote it.
- **Clinics, hours, phone numbers and photos** are managed in the admin panel, not in code.

## Security model (short)

- Every admin page and server action calls `requireAdmin()`. It checks the signed session cookie, checks that the admin still exists, and rejects sessions issued before the admin's last sign-out. The proxy redirect in `src/proxy.ts` is only a convenience.
- Passwords use bcrypt (cost 12). Sign-in is limited to 5 failures per email+IP and 20 per IP in 15 minutes. Public enquiries are limited to 5 per IP per hour, with a honeypot field.
- Security headers include a Content-Security-Policy. Admin actions are written to `audit_log`.
- Not built yet: multi-factor sign-in for admins, and email alerts for new enquiries.

## Open items for the business

- Treatment prices, clinic opening hours, a contact email and social profile links are not in the brochure. The site shows "call for today's price" and a dashed "hours to be confirmed" slot until they are added.
- In the brochure, the Hairfall Treatment description ("a purifying scalp ritual… cleanse away buildup") may be swapped with another treatment's. Please confirm.
- The privacy policy at `/privacy` is a draft. Have it reviewed against India's DPDP Act before launch.
