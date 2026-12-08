# Proposed HTTP contracts

Protected routes use a Supabase SSR-verified identity, an active app account and resource-level permission checks. Each handler passes the verified actor into the corresponding service. JSON mutations reject unknown fields. Verify same-origin or CSRF protection for state changes. Inputs below describe client-supplied values only.

| Method and route | Input → result | Allowed actor |
| --- | --- | --- |
| GET /login and library callback | Allowlisted local return path → identity session or enrollment screen | Visitor |
| POST /api/dashboard/enrollment | Display name, accepted notice version → membership ID. Repeat returns existing enrollment only after the erasure check. | Verified Auth user with no pending erasure for that UUID |
| GET /api/dashboard/me | → Profile, membership ID, scoped capabilities | Active self |
| PATCH /api/dashboard/me | Display name → updated profile | Active self |
| GET /api/dashboard/me/registrations | → Own native bookings with event metadata and status | Active self |
| GET /api/dashboard/teams/{team}/members | Cursor → scoped roster and team version | Own team lead or group admin |
| PUT or DELETE /api/dashboard/teams/{team}/members/{membershipId} | Expected team version → add/remove core assignment | Own team lead or group admin |
| PUT /api/dashboard/teams/{team}/lead | Successor membership ID and expected team version → updated lead/version | Group admin |
| GET /api/dashboard/members | Query and cursor → limited account matches | Group admin |
| PATCH /api/dashboard/members/{id}/status | Active or suspended, expected version → new status | Group admin |
| POST /api/dashboard/events | Draft fields → ID, slug and version | Events organizer, Events lead or group admin |
| PATCH /api/dashboard/events/{id} | Draft edits or publication/cancellation/capacity change and expected version → event summary | Events organizer for draft edits. Events lead or group admin for all transitions. |
| GET /api/dashboard/events/{id}/roster | Cursor → confirmed and waitlisted display names with membership identifiers | Events lead or group admin, within event scope |
| PUT or DELETE /api/dashboard/events/{id}/my-registration | No member ID → current booking state or cancellation acknowledgment | Active self |
| GET /api/dashboard/me/export | → Private structured membership and registration export | Verified self |
| DELETE /api/dashboard/me | Recent sign-in → accepted erasure request reference | Verified self |
| GET /api/dashboard/audit | Cursor and team or date filter → limited governance entries | Group admin |

Use the existing public GET /api/events envelope and return only public display fields. Private roster, audit and session payloads must never appear in that projection. The auth library owns its redirect, callback and logout routes.

**Example.** A member reserves the last seat with PUT and receives HTTP 200 and `{"success":true,"data":{"status":"confirmed"}}`. After a lost response, retry returns the committed state. At capacity, a new booking returns HTTP 200 with status `waitlisted`. A stale handover returns HTTP 409 and `{"success":false,"code":"STALE_VERSION","error":"Team roster changed. Refresh and retry."}`.

Every error response keeps the human-readable `error` string. Clients may use the optional `code` for specific handling. For example, on `STALE_VERSION` refresh the roster before another handover attempt. When `code` is absent or unfamiliar, display `error`.

**Rate limits.** Count login attempts when starting Google sign-in from `/login`. Use a short-lived network key before authentication and an account key for RSVP PUT/DELETE, export and erasure. Use atomic shared counters with expiry across Vercel functions. Configure per-action limits within the free quota and document pilot values before launch. Apply limits before expensive work or mutations. Return 429 Too Many Requests, a `Retry-After` header and `{"success":false,"code":"RATE_LIMITED","error":"Please try again later."}`. The UI shows the retry time. Keep raw addresses out of logs.

**Enrollment.** Derive the Auth UUID from the verified session. If its erasure is pending, return 403 with code `ERASURE_PENDING` and no membership ID, including on retries after the membership row was removed. Use the [enrollment transaction](./data-model.md#state-transitions) for both first-time and repeat requests.

**Erasure.** After recent sign-in, accept the request with 202 and durably queue cleanup. Revoke sessions and deny app access immediately. Delete or anonymize app records and delete the corresponding Supabase Auth identity with server-only `supabase.auth.admin.deleteUser(userId)`. Resume after partial failure. See the [recovery and erasure contract](./spec.md).

Return 400 for invalid input, 401 for a missing session, 403 for a disallowed operation, 404 for an inaccessible private object where existence is sensitive, 409 for conflicting state and 503 for unavailable storage. Signup and drafts return 201 on creation, erasure returns 202 while processing. A repeated cancellation produces the same terminal result. Use request IDs for support without logging cookies or request bodies.
