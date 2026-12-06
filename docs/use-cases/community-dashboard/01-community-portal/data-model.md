# Records and invariants

| Record | Keys and fields | Invariant |
| --- | --- | --- |
| Account | UUID, opaque shareable membership ID, display name, status (active, suspended, erasure pending), created time | An active community account implies PUBLIC_MEMBER. Use UUIDs internally and expose the shareable ID for team assignment. |
| ExternalIdentity / Session | Account links to a unique Supabase Auth user UUID. Supabase owns the verified Google issuer/subject mapping and session lifecycle. | Unique issuer + subject. Use a request-scoped SSR client and verify live account status for protected operations. Revoke sessions on suspension, erasure and logout. |
| PolicyRecord | Account FK, purpose, policy version, action, recorded time | Record membership notice acknowledgment. Future optional directory publication needs its own grant and withdrawal history. |
| Team / TeamAssignment | Team ID and stable slug. Assignment has team FK, account FK and CORE_MEMBER or TEAM_LEAD. | Unique team + account. A partial unique index allows at most one lead per operational team. An account may work in several teams. |
| GroupGrant | Account FK, SUPER_ADMIN, grant time | Unique active grant per account. Serialize changes affecting the last active admin. Executive public profiles remain editorial records. |
| Event | Stable ID and slug, owner team, title, display fields compatible with EventItem, start/end, cutoff, capacity, registration mode, external URL, lifecycle, version | Unique slug. End follows start. Native capacity is a positive integer and cutoff is at or before start. External mode requires a valid HTTPS registration URL. |
| Registration | Event FK, account FK, state, joined-at, queue sequence, updated-at | Unique event + account, including cancellations. Assign a fresh increasing queue sequence on rejoin. Count only confirmed records against capacity. |
| GovernanceAudit | Opaque actor/target references, action, scope, time, previous and new grant/status | Record a successful mutation in the same transaction. Restrict reads, apply retention and unlink identifiers when required. Audit links can still be personal data. |

## State transitions

- **Enrollment.** Verified identity → explicit join → active account. Suspension revokes access and all sessions. For the pilot, suspension cancels upcoming native registrations using the same operation as erasure. Reactivation restores membership. The member books future seats again.
- **Handover.** Lock the team row, verify actor authority and expected team version, demote the outgoing lead to core and promote the active successor. Increment the version and record both changes together. The former lead can subsequently be removed from the roster. A lead vacancy may be filled directly.
- **Event.** Draft → published → completed after the end instant. Draft or published → cancelled by an authorized lead. A cancelled event is terminal. Map a published cancellation to `EventItem.status = Cancelled`; coordinate bilingual `{ en, de }` display fields and legacy fixtures with the landing website. Return only previously published cancelled events to public readers. Track first publication time to distinguish them from cancelled drafts. Preserve calendar metadata and public status messaging.
- **Registration.** Absent or cancelled → confirmed if capacity permits, otherwise waitlisted. Confirmed or waitlisted → cancelled on member cancellation. When a seat is freed before cutoff, promote active waitlisted members in queue order up to capacity. Increasing capacity follows the same rule. A reduction below confirmed count conflicts. Event cancellation marks all open registrations cancelled without promotion. After cutoff, show final status and allow withdrawal without promotion.
- **Erasure.** Mark the account erasure pending and revoke sessions immediately. A restartable job cancels future registrations (acquiring event locks in stable ID order), removes identity and profile data, and deletes or de-identifies remaining records under the approved retention policy. Retain a server-only work item with the Supabase user UUID while cleanup retries. Delete the Supabase Auth user with `supabase.auth.admin.deleteUser(userId)` and verify both systems before recording completion. Keep the minimal erasure marker independently of the dump for restore reconciliation. Apply the last-admin check before starting.

## Transaction example for review

Use synthetic accounts Ada and Bo, an Events-owned workshop with capacity one, and an open registration window. Ada books, Bo joins the waitlist, and Ada repeats the request. The stored count is still one confirmed plus one waitlisted. When Ada cancels, the same transaction marks Bo confirmed. If Ada rejoins, she receives a new queue position. Readers never observe two confirmed seats.

Use Zod strict input objects for enrollment, events, assignment, handover and RSVP. Validate IDs, field lengths, allowed enums and timezone-bearing instants. Derive account ID for self-service and the owner team for Events creation on the server. Enforce uniqueness, state transitions and capacity in storage-backed services even after request validation.
