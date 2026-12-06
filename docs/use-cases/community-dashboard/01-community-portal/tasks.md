# Agile delivery and approval

**Review this PR first.** Record decisions about identity, department authority, event registration ownership and hosting on the PR. Revise this use case and its diagram on the same branch until the community explicitly approves the scope. Keep the branch available for the first approved implementation slice. Implementation and rollout each receive their own review.

| Increment | Deliverable and dependency | Demo / exit condition |
| --- | --- | --- |
| 1 · Identity and membership | After spec approval, implement Supabase Google Auth with `@supabase/ssr`, Supavisor transaction pooling for SQL from Vercel, enrollment, a private dashboard and an EN/DE privacy notice draft. Add session revocation and Supabase Auth deletion to the erasure flow. | A member joins once, returns to the intended event and can export or request erasure. Logout revokes the session. |
| 2 · Team governance | Build on active memberships. Bootstrap group leadership, add team-scoped assignments, atomic lead handover, suspension and audit. | Successor can publish in the policy test, predecessor loses that permission, another department remains isolated. |
| 3 · Event publication | Build on verified Events assignments. Implement draft, publish, details, calendar projection and cancellation. | An organizer drafts and the lead publishes a workshop visible on home, list and stable detail URL. |
| 4 · Member reservations | Build on published native events. Add seat allocation, cancellation, FIFO waitlist, private roster and My events. | Two members contest the last seat. The organizer sees one confirmation, then the correct promotion. |
| 5 · Community pilot | Select one workshop, verify retention, deployment costs, community-owned recovery, restore and erasure. Retain external registration for existing events. | An organizer reconciles the pilot's seat count. Group leadership reviews member feedback and chooses the next slice. |

- [x] Group leadership confirmed Google/Gmail OAuth/OIDC. The login and join screens explain the separate university `@uni-passau.de` SSO.
- [x] Only the Community Lead and Vice/Assistant Lead (`SUPER_ADMIN`) appoint and replace department leads. Department leads, including the Tech Lead, manage their own organizers.
- [x] Native workshops run independently of Bevy integration or reporting.
- [x] V1 uses Vercel Hobby and Supabase Free in Frankfurt (`eu-central-1`), at $0/month pending cloud credits.
- [ ] Get approval of this revised use case before starting Increment 1.
- [ ] Technical lead names the service and recovery owners. Plan for a pause after seven days of inactivity. Free Tier excludes automated daily backups and PITR. Schedule an encrypted `pg_dump` in GitHub Actions within the free budget and rehearse restoration with the independent erasure log before public access resumes.
- [ ] Verify login, RSVP, export and erasure rate limits, including `429` responses from separate function instances.
- [ ] Coordinate `Cancelled` and bilingual event fields with `feat/landing-team-profiles` before changing the shared type.
- [ ] Events lead names a new workshop whose seat list the dashboard will own.
- [ ] Implement the EN/DE notice in `src/app/privacy/page.tsx`. Obtain legal review of Supabase, Google sign-in, cookies, RSVPs, retention, export and erasure before production. Verify `supabase.auth.admin.deleteUser()` cleanup in staging.
- [ ] At each increment, agree on the acceptance rows, demo a vertical slice, record feedback and revise the plan before expanding scope.

For each subsequent major feature, add or revise a numbered use case under this category, submit the documentation first and continue on its branch after approval. Candidate follow-ups are QR check-in (including duplicate scans), an opt-in directory (including withdrawal), and aggregate attendance reports (including small-group privacy). Prioritize these using observed pilot needs.
