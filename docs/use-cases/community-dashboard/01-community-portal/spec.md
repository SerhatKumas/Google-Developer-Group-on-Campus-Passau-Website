# Community dashboard architecture

The pilot uses **Vercel Hobby** for the existing Next.js website and **Supabase Free** in Frankfurt (`eu-central-1`) for PostgreSQL and Google Auth. The infrastructure budget is **$0/month** pending GDG management's decision on cloud credits. The technical lead checks plan eligibility and quotas before deployment. At a limit, pause the affected operation and review capacity with leadership before enabling any paid resource. [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [Supabase Free](https://supabase.com/pricing)

## Entry and permissions

The navbar’s **Member Dashboard** link continues to open `/dashboard`. Signed-out visitors see **Sign in with Google**, public learning resources and the partner link. A returning member sees their private bookings and the tools assigned to their team. Both `/login` and `/dashboard/join` explain in English and German that members use a Google/Gmail account and that the university’s `@uni-passau.de` SSO is a separate service.

Use Supabase Auth’s Google OIDC provider and `@supabase/ssr` with request-scoped clients, cookie-based sessions and server-verified identity. Validate the callback and allow only local return paths. Link the app account to the verified Supabase user UUID and retain the Google issuer/subject identity mapping. Enrollment records the notice version and creates one public membership after explicit confirmation. [Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client) · [Google sign-in](https://supabase.com/docs/guides/auth/social-login/auth-google)

Only the Community Lead and Vice/Assistant Lead (the group lead and vice lead, both `SUPER_ADMIN`) may appoint or replace department leads. The Tech Lead is `TEAM_LEAD` of `tech` and may manage core organizers there. On every private operation, verify the session, active app account, current assignment and resource scope. Keep the last active admin guard and audited, out-of-band bootstrap for the first group lead. The [permission matrix](./requirements.md) defines all four roles.

## Database access and public pages

- Server Components and API handlers share server-only services under `src/services/`. Validate mutation input with Zod, check origin/CSRF on cookie-authenticated writes and derive the actor from the verified session. Use private, no-store responses for personal data. Apply per-action rate limits as specified in the [API contract](./api.md).
- For SQL in Vercel functions, use the **Supavisor transaction pooler** with a bounded client pool and prepared statements disabled. Every atomic seat allocation or lead handover uses a single transaction. Supabase SSR handles Auth over HTTPS. Direct database connections are reserved for operator jobs such as migrations and dumps. [Supabase connection guide](https://supabase.com/docs/guides/database/connecting-to-postgres)
- Remove the current `/dashboard` entry from `src/app/sitemap.ts` and omit `/dashboard/*` and `/login`. Set `robots: { index: false, follow: false }` on the dashboard and login views. In `src/app/robots.ts`, retain the API exclusion and allow crawlers to see the noindex directive on the public-facing portal. Private data always requires server authorization.
- In `src/app/events/[slug]/page.tsx`, keep `generateStaticParams()` for existing slugs and specify `dynamicParams = true` so newly published slugs work between builds. After a successful publish, edit or cancellation, call `revalidatePath("/events", "layout")`, ``revalidatePath(`/events/${slug}`)`` and revalidate the homepage. Expose previously published cancellations clearly. Never expose a cancelled draft.
- Coordinate the shared `EventItem` contract with `landing-website/02-content-audit-remediation` on `feat/landing-team-profiles` before editing the type. Agree on the `Cancelled` status and bilingual `{ en, de }` display fields. Map legacy string fixtures to a display fallback and test the home page, cards, filters, API, calendar and detail page with both shapes.
- Keep one registration owner per event. Native RSVPs and community management operate independently of Bevy, with no sync or reporting workflow. Existing external registration links remain usable. Private reads and writes fail closed on storage failure. The public adapter must never loop back into its own `/api/events`.
- Store event times as instants and render them in Europe/Berlin. Serialize reservations, capacity changes and cancellation on the event row. Check the expected team version and commit both role changes with their audit entry when handing over a department. If the pilot is paused, give the Events lead access to reconcile existing seats before reopening or moving a workshop to an external form.

## Erasure and privacy

`DELETE /api/dashboard/me` requires recent authentication. Check the last-admin guard, durably record the erasure request and mark the account pending so even a still-valid access token loses access. Revoke Supabase sessions, release bookings under the event lock and remove or anonymize app records under the approved retention policy. The server-only cleanup worker calls `supabase.auth.admin.deleteUser(userId)` to delete the Auth user. Retain the protected retry reference until both systems confirm completion. A retry treats an already-removed Auth user as complete. [Supabase Auth admin deletion](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser)

During Increment 1, draft a detailed EN/DE notice in `src/app/privacy/page.tsx` covering Supabase hosting and Auth, Google sign-in, session cookies, RSVP fields and purposes, who sees attendee lists, retention and self-service export/erasure. Record notice version and acknowledgment time at enrollment. Record optional consent and withdrawal separately by purpose. The legal team reviews and may replace the draft before production rollout.

## Free-tier backup and recovery

Supabase Free projects can pause after seven days of inactivity. Automated daily backups and point-in-time recovery (PITR) are outside the Free plan. Before the workshop, the technical lead checks availability and resumes a paused project. During an outage, show a retry message and reconcile committed bookings before reopening registration. [Free plan limits](https://supabase.com/pricing) · [Supabase backup guidance](https://supabase.com/docs/guides/platform/backups)

Plan a scheduled GitHub Actions job within free quotas. Run a consistent logical `pg_dump` of the application tables and required Auth identity data using a backup-only credential and a dump-compatible connection. Encrypt the dump before storage, verify its checksum, and keep it in restricted storage separate from the repository. Keep the recovery key separate. Alert the technical lead on a missed backup or expired archive. The privacy owner approves backup retention and deletion windows before collecting live data.

Restore to an isolated EU environment with sign-in and public access disabled. Reapply the independently stored erasure log through the recovery cutoff to both app rows and Auth identities. Invalidate restored sessions, verify deleted users cannot return, and compare the remaining confirmed seats with event capacity before reopening. Restrict and expire pseudonymous erasure markers only after all backups that could restore those accounts expire. Rehearse this with synthetic data before the live pilot.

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
