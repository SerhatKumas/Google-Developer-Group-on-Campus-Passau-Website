# Community dashboard architecture

The pilot uses **Vercel Hobby** for the existing Next.js website and **Supabase Free** in Frankfurt (`eu-central-1`) for PostgreSQL and Google Auth. The infrastructure budget is **$0/month** pending GDG management's decision on cloud credits. The technical lead checks plan eligibility and quotas before deployment. At a limit, pause the affected operation and review capacity with leadership before enabling any paid resource. [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Supabase Free](https://supabase.com/pricing)

## Entry and permissions

The navbar’s **Member Dashboard** link continues to open `/dashboard`. Signed-out visitors see **Sign in with Google**, public learning resources and the partner link. An enrolled member who opens the portal is redirected to `/dashboard/my-events` for private bookings and team tools. Both `/login` and `/dashboard/join` explain in English and German that members use a Google/Gmail account and that the university’s `@uni-passau.de` SSO is a separate service.

Use Supabase Auth’s Google OIDC provider and `@supabase/ssr` with request-scoped clients, cookie-based sessions and server-verified identity. Validate the callback and allow only local return paths. Link the app account to the verified Supabase user UUID and retain the Google issuer/subject identity mapping. Enrollment records the notice version and creates one public membership after explicit confirmation. [Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client) · [Google sign-in](https://supabase.com/docs/guides/auth/social-login/auth-google)

Only the Community Lead and Vice/Assistant Lead (the group lead and vice lead, both `SUPER_ADMIN`) may appoint or replace department leads. The Tech Lead is `TEAM_LEAD` of `tech` and may manage core organizers there. On every private operation, verify the session, active app account, current assignment and resource scope. Keep the last active admin guard and audited, out-of-band bootstrap for the first group lead. The [permission matrix](./requirements.md) defines all four roles.

## Database access and public pages

- Server Components and API handlers share server-only services under `src/services/`. Validate mutation input with Zod, check origin/CSRF on cookie-authenticated writes and derive the actor from the verified session. Use private, no-store responses for personal data. Apply per-action rate limits as specified in the [API contract](./api.md).
- For SQL in Vercel functions, use the **Supavisor transaction pooler** with a bounded client pool and prepared statements disabled. Every atomic seat allocation or lead handover uses a single transaction. Supabase SSR handles Auth over HTTPS. Direct database connections are reserved for operator jobs such as migrations and dumps. [Supabase connection guide](https://supabase.com/docs/guides/database/connecting-to-postgres)
- Keep the public `/dashboard` portal indexable and listed in `src/app/sitemap.ts`. Exclude `/login` and all `/dashboard/*` subroutes from the sitemap. Apply `robots: { index: false, follow: false }` to login and private pages, including My events and enrollment. Scope this metadata to those pages so the public portal can be indexed. Keep the existing API exclusion in `src/app/robots.ts` and enforce access on the server for every private read.
- In `src/app/events/[slug]/page.tsx`, keep `generateStaticParams()` for existing slugs and specify `dynamicParams = true` so newly published slugs work between builds. After a successful publish, edit or cancellation, call `revalidatePath("/events", "layout")`, ``revalidatePath(`/events/${slug}`)`` and revalidate the homepage. Expose previously published cancellations clearly. Never expose a cancelled draft.
- Before either workstream changes `EventItem`, the dashboard and landing website maintainers must record their agreed type and legacy-string fallback on the PR. Coordinate with `landing-website/02-content-audit-remediation` on `feat/landing-team-profiles`. The proposal adds `Cancelled` and bilingual `{ en, de }` display fields. Run both fixture shapes through the [compatibility checks](./test-plan.md).
- Keep one registration owner per event. Native RSVPs and community management operate independently of Bevy, with no sync or reporting workflow. Existing external registration links remain usable. Private reads and writes fail closed on storage failure. The public adapter must never loop back into its own `/api/events`.
- Store event times as instants and render them in Europe/Berlin. Serialize reservations, capacity changes and cancellation on the event row. Check the expected team version and commit both role changes with their audit entry when handing over a department. If the pilot is paused, give the Events lead access to reconcile existing seats before reopening or moving a workshop to an external form.

## Erasure and privacy

`DELETE /api/dashboard/me` requires recent authentication. Check the last-admin guard, durably record the erasure request and mark the account pending so even a still-valid access token loses access. Revoke Supabase sessions, release bookings under the event lock and remove or anonymize app records under the approved retention policy. The server-only cleanup worker calls `supabase.auth.admin.deleteUser(userId)` to delete the Auth user. Retain the protected retry reference until both systems confirm completion. A retry treats an already-removed Auth user as complete. [Supabase Auth admin deletion](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser)

During Increment 1, draft a detailed EN/DE notice in `src/app/privacy/page.tsx` covering Supabase hosting and Auth, Google sign-in, session cookies, RSVP fields and purposes, who sees attendee lists, retention and self-service export/erasure. Record notice version and acknowledgment time at enrollment. Record optional consent and withdrawal separately by purpose. The legal team reviews and may replace the draft before production rollout.

## Free-tier backup and recovery

Supabase Free projects can pause after seven days of inactivity. Automated daily backups and point-in-time recovery (PITR) are outside the Free plan. Before the workshop, the technical lead checks availability and resumes a paused project. During an outage, show a retry message and reconcile committed bookings before reopening registration. [Free plan limits](https://supabase.com/pricing) · [Supabase backup guidance](https://supabase.com/docs/guides/platform/backups)

| Pilot responsibility | Accountable role and duties |
| --- | --- |
| Backup service | The Tech Lead maintains the scheduled GitHub Actions job, its backup-only database credential and its public encryption key. They monitor job failures and the age and expiry of the latest usable archive, then rerun and verify failed or missed backups. |
| Recovery | The Vice/Assistant Lead holds the private recovery key in the community credential vault, manages key rotation with the Tech Lead, and performs the isolated restore. Keep old decryption keys until their last archive expires. The backup job only needs the public key. |
| Erasure and release | The Community & Legal Lead maintains the restricted erasure log separately from backup storage, approves retention, checks erasure replay and signs off before reopening. The Tech Lead independently verifies identity and booking integrity. |

Use one consistent logical `pg_dump` snapshot of the application tables and explicit data from `auth.users` and `auth.identities` in the Google-only pilot project. Use a dump-compatible connection. Encrypt before storage, verify the archive checksum and keep the archive in restricted EU storage outside the repository. The recoverable identity records include the Supabase user UUID and its Google provider/subject link at the time of the dump. Sessions and refresh tokens are excluded. Reconfigure Google OAuth credentials, callback URLs and project signing keys separately from the community vault and provider settings. [Supabase backup and restore](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore) · [Supabase identity fields](https://supabase.com/docs/guides/auth/identities)

Before collecting real member data, the role holders accept their duties and complete this rehearsal with synthetic accounts:

1. Restore the archive into an isolated EU project with a compatible Supabase Auth schema and public access disabled. Keep the original UUIDs. Use fresh signing keys and require fresh sign-in so pre-restore sessions cannot be used.
2. Replay the independent erasure log through the recovery cutoff against both application and Auth records. Keep pseudonymous markers until every archive that could reintroduce the account has expired.
3. For each surviving membership, verify its stored UUID resolves to one Auth user and the expected Google identity. Check for missing links, duplicate provider subjects and erased UUIDs. With access restricted to testers, sign in with a surviving test account and verify it opens the original membership and bookings. An erased test account must have no earlier membership, roles or bookings.
4. Reconcile confirmed seats against capacity. Record the archive date, replay cutoff and check results. Keep public access closed until the Tech Lead verifies the checks and the Community & Legal Lead signs off.

See the [data model](./data-model.md), [screen flows](./ui-ux.md), [test plan](./test-plan.md) and [delivery plan](./tasks.md).

## Existing website

| Surface in the clone | What exists today | Consequence for the pilot |
| --- | --- | --- |
| [Dashboard](../../../../src/app/dashboard/page.tsx) | A public portal with WhatsApp and GitHub links, a lead access button pointing to the contact form, and partner links | Send member and lead entry through one sign-in route. Keep public resource and partner links discoverable. |
| [Home](../../../../src/app/page.tsx), [events](../../../../src/app/events/page.tsx), [event details](../../../../src/app/events/%5Bslug%5D/page.tsx) | Shared event reads, a filterable list, stable slugs, calendar actions and external registration URLs | Preserve discovery and calendar links. Choose one registration owner per event so a member can tell where their seat is booked. |
| [Team](../../../../src/app/team/page.tsx) | Public editorial profiles grouped by team, with executive lead and vice lead | Keep public biography, publication consent and operational authority separate. A person can join without appearing here. |
| [Services](../../../../src/services/index.ts) and [public events API](../../../../src/app/api/events/route.ts) | Local fixtures, optional remote reads with fallback, public GET endpoint | Reuse the read interfaces. Private writes need durable storage and a real actor. |
| [Privacy](../../../../src/app/privacy/page.tsx), [imprint](../../../../src/app/impressum/page.tsx) | Notice covers forms, logs and external Bevy/Forms registration | Draft both languages during implementation and obtain legal review before production. |
| Gallery, partners and contact | Public media, partnerships and enquiries are already available | Keep these journeys public. A sponsor enquiry or a WhatsApp membership grants no dashboard role. |
