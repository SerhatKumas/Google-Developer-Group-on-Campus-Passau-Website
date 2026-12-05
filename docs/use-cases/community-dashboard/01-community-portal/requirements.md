# Permissions and acceptance criteria

An active community member always has the public-member capabilities. Additional permissions come from active assignments on the particular team. A technical lead who also volunteers in Events can draft an event under their Events assignment. Publishing still requires Events lead authority or group-wide authority.

| Capability | PUBLIC_MEMBER | CORE_MEMBER | TEAM_LEAD | SUPER_ADMIN |
| --- | --- | --- | --- | --- |
| Manage own profile, join/cancel a native event, see own status | Own | Own | Own | Own |
| Prepare and edit a draft event | — | Events team | Events team | Community |
| Publish, cancel, change capacity, see attendee roster | — | — | Events team | Community |
| Add/remove core organizers | — | — | Own department | Any department |
| Appoint or replace department lead | — | — | — | Any operational department |
| Suspend/reactivate a community account, review governance history | — | — | — | Community |
| Self-service export and erasure request | Own | Own | Own | Own |

Guests can browse published event details. Team leads add a member via an exact membership ID shared by that member. Their roster lookup reveals only people on their team. Group leads may search active accounts to make assignments. Public profile listings never confer authority.

| ID | Requirement | Observable acceptance condition |
| --- | --- | --- |
| F1 | Shared sign-in and explicit community enrollment | A signed-out visitor follows an event link through login and enrollment, returns to the same event, then confirms RSVP. Repeat sign-in resolves the same account. Abandoning login or enrollment reserves zero seats. |
| F2 | Permission changes take effect on the next protected operation | When the group lead replaces the Events lead, the successor can publish immediately. An already-open tab belonging to the former lead receives a denial on its next publish attempt. Actions in other teams keep their original grants. |
| F3 | Delegate people management within team scope | A Marketing lead can add an active member to Marketing, remove them, and see an updated roster. Attempting to change Events or grant a lead/admin role fails and leaves the roster unchanged. Suspended accounts cannot use existing sessions. |
| F4 | Events department manages the publication lifecycle | A draft is invisible on home, public API and event detail. Publishing exposes the stable slug and calendar information. Edits use a version check. Cancellation closes registration and shows a cancellation notice on the public detail and affected members' dashboards. |
| F5 | One booking per member and event | For the last seat, two simultaneous requests yield one confirmed and one waitlisted registration. A repeated request returns the current booking. Confirmed cancellation promotes the earliest eligible waitlisted member while registration is open. |
| F6 | Members can distinguish registration systems | An external event displays the external registration link. Only native events offer an in-dashboard RSVP and appear in personal booking history. |
| F7 | Account privacy through the full lifecycle | A member can retrieve their own records and request erasure. Erasure revokes sessions, cancels bookings and frees seats where promotion is open. An operator can verify completion. |
| F8 | Governance remains recoverable | Concurrent replacements of the same lead produce one winner and one conflict. Suspension or erasure of the last active group admin requires a successor first. Successful privileged changes create a restricted audit entry. |

## Quality targets for the pilot

- **Isolation.** Two signed-in members sharing a browser in turn see only their own registrations. Private responses are never served from public page caches. Authorization and storage failures return an actionable error.
- **Usability.** A first-time visitor can sign in, book, read their status and cancel by keyboard on a 375 px viewport. Status changes are announced to assistive technology. English and German flows use the existing language mechanism and Berlin-local event times.
- **Reliability.** Ten concurrent RSVP attempts at capacity one produce one confirmation. Recovering a database backup in staging reproduces the pilot roster. A retry after a network interruption yields the committed result.
- **Operations.** Count login failures, RSVP errors and database latency in aggregate. Exclude event attendees' names, email addresses, tokens and form contents from application logs.
