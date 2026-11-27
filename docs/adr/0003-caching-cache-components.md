# ADR 0003: Cache Components with tag invalidation

Status: accepted (2026-11-27)

## Context
Next.js 16 enables Cache Components. Public pages must be fast and indexable, and they must show admin changes immediately.

## Decision
Clinic reads (`src/lib/clinics.ts`) use `'use cache'` with `cacheTag("clinics")` and `clinic:<slug>`. Admin writes call `updateTag()` for read-your-own-writes. Public pages prerender statically. Clinic pages listed by `generateStaticParams` are static, and new clinics render on first request, then cache. Admin pages read cookies inside `<Suspense>` and set `instant = false`.

## Consequences
- A publish or edit shows on the public site and in the sitemap on the next request, with no redeploy.
- Anything that reads request data (cookies, headers) must sit inside a Suspense boundary, or the build fails.
