# Pilot verification plan

Use synthetic accounts in two departments, including an Events lead, core organizer, Marketing lead, two public members and two chapter admins. Freeze the clock around the RSVP cutoff and include a workshop on a Berlin daylight-saving transition. Test through both the browser and the server contract.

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

For each approved implementation slice run `npm run audit`, `npm run lint` and `npm run build` in order. Collect evidence against the relevant rows. For this planning PR, also parse the draw.io XML, check connectors and local document links, and verify that the diff contains only the proposal and its index entry.
