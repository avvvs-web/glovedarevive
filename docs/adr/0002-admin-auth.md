# ADR 0002: Admin authentication with signed cookies and database-backed revocation

Status: accepted (2026-11-27)

## Context
A handful of clinic staff need one role: manage clinics and read enquiries. No public sign-up.

## Decision
Email and password (bcrypt, cost 12). Sessions are HS256 JWTs (`jose`) in an httpOnly, SameSite=Lax cookie (`__Host-` prefixed in production), valid for 8 hours. `requireAdmin()` runs in every admin page and server action. It verifies the token, checks that the admin still exists, and rejects tokens issued before `admins.sessions_valid_after`, which sign-out and password reset move forward. Sign-in is rate-limited per email+IP and per IP, in Postgres. Admins are managed with `npm run admin`.

## Alternatives
- **Auth.js:** more moving parts for a single credentials provider.
- **Clerk or another hosted auth:** cost and a third-party dependency for a few users.

## Consequences
- There is no "forgot password" email: a developer resets it with the CLI.
- MFA is not implemented. It is recommended once more staff have access.
