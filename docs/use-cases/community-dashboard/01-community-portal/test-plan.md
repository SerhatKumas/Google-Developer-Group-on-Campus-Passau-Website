# Pilot verification plan

Use synthetic accounts in two departments, including an Events lead, core organizer, Marketing lead, two public members and two group admins. Freeze the clock around the RSVP cutoff and include a workshop on a Berlin daylight-saving transition. Test through both the browser and the server contract.

| Requirements | Exercise | Expected evidence |
| --- | --- | --- |
| F1, F6 | Follow a native event through first login, cancel a callback, retry, enroll and return. Visit an existing external event. | One active account, no seat until explicit confirmation, original event restored, external registration still works. |
| F2, F3, F8 | Hand over Events while the old lead has the edit screen open. Submit concurrently from two admin tabs with the same version. Try a cross-team assignment. | One handover, one conflict, denied stale or cross-team operations, correct scoped grants and audit history. |
| F4 | Draft, publish a new slug after build, edit and cancel. Exercise home, list, public API and detail without a session. | Draft stays private, public surfaces agree after revalidation, calendar fields survive and cancellation closes booking. |
| F5 | Send ten distinct RSVP requests against one seat, retry one success, cancel the winner twice and increase capacity. | One initial confirmation, no duplicates, deterministic promotion exactly once per seat. |
| F5 | Race cancellation with registration cutoff, capacity decrease and event cancellation. | Committed event state determines outcome, count stays within capacity, cancelled events never promote. |
| F7, F8 | Export as two users, request erasure with active bookings, interrupt and resume cleanup, attempt last-admin erasure. | Isolated exports, revoked sessions, reconciled seats, completed cleanup and a successor requirement for the last admin. |
| All | Disable storage mid-request, lose a response after commit, restore a backup in staging. | Safe retry, private error response, roster reconciled, erasures reapplied, no mock success. |
| Usability | Use keyboard and screen reader, mobile/tablet/desktop, English/German and both themes. | Focus follows actions, booking states are understandable without color, no clipped actions and correct Berlin times. |

## Review acceptance checks

| Area | Exercise and expected result |
| --- | --- |
| Sign-in and discovery | Follow the navbar CTA while signed out. Public resource links and Google sign-in are visible. Check Google/Gmail versus university SSO copy on both login and join in EN/DE. Check that `/dashboard` is in the sitemap, is indexable and contains only public information for a signed-out visitor. An enrolled member reaches `/dashboard/my-events`. Verify `/login` and `/dashboard/*` are absent from the sitemap, login and private views declare noindex/nofollow, and signed-out requests cannot read bookings. |
| Department scope | A Tech Lead adds a Tech core organizer. Attempting to replace the Tech or Events lead fails. Both group leadership accounts can perform handovers. |
| Events and calendars | Run legacy string fixtures and bilingual `{ en, de }` fixtures through the homepage, event cards, filters, public events API, calendar and detail pages. Check both locales against the agreed fallback. Publish a new slug between builds, then cancel it. Verify consistent cancellation status, closed booking and matching Berlin times in Google Calendar and .ics for a confirmed seat before cancellation. |
| Free-tier limits | From two function instances, exceed each configured login, RSVP, export and erasure limit. Expect 429, RATE_LIMITED and Retry-After with no duplicate business operation. Retry after expiry. |
| Enrollment during erasure (Increment 1, F1/F7) | Accept erasure for a synthetic member. Delay Auth deletion until the worker has removed the membership, then make `deleteUser` fail once. Sign in again as the still-existing Auth user and POST enrollment with the same verified UUID during the delay and after the failure. Each attempt returns 403 `ERASURE_PENDING`, with no membership or notice acknowledgment created. Restart the worker and retry cleanup. Verify the work item clears only after app cleanup and Auth deletion are confirmed. A previously issued token still cannot enroll the deleted UUID. |
| Enrollment racing erasure (Increment 1, F1/F7) | Submit repeat enrollment and erasure for one member in both lock orders. If enrollment commits first, it returns the existing membership and erasure then marks it pending. If erasure commits first, enrollment returns 403 `ERASURE_PENDING`. Neither order leaves an active membership after erasure is accepted. |
| Erasure and recovery | Interrupt cleanup before Auth deletion, retry, and check Supabase Auth, app rows, blocked old sessions and released seats. Follow the [isolated restore rehearsal](./spec.md#free-tier-backup-and-recovery). Verify a surviving Google identity opens the same member UUID and bookings, an erased UUID stays absent and an old session fails. A missing or duplicate identity link must block reopening. Exercise a paused-project recovery. |
| Notice | Verify both language versions cover providers, cookies, RSVP data, retention, export and erasure; check version and timestamp on acknowledgment and withdrawal where applicable. Record legal review before rollout. |

Review React 19 components for synchronous `setState` in `useEffect`, raw `<script>` tags and arbitrary hex colors. Use the existing Google tokens from `globals.css`. Check translation keys in `en.ts` and `de.ts` with `npm run audit:i18n`; run `npm run audit:use-cases` for the specification suite.

For each approved implementation slice run `npm run audit`, `npm run lint` and `npm run build` in order. Collect evidence against the relevant rows. For this planning PR, also parse the draw.io XML, check connectors and local document links, and verify that the diff contains only the proposal and its index entry.
