# Screen flows for design review

| Route | First meaningful action | States to demonstrate |
| --- | --- | --- |
| /events/{slug} | Read time, venue and registration owner, then register | Native sign-in / reserve / booked / waitlisted / closed / cancelled. External events open the labeled provider. Calendar remains available. |
| /login | Continue with Google | Returning session, provider cancelled, provider unavailable. Retrying preserves a safe event return path. |
| /dashboard/join | Review notice and confirm chapter membership | First-time visitor, duplicate submit, outdated notice, accessible error summary. |
| /dashboard | View upcoming reservations and browse events | New member empty state, confirmed or waitlisted, cancellation and promotion. Leads see links for their assignments. |
| /dashboard/events | Prepare a draft or manage a published workshop | Draft preview, publish confirmation, capacity conflict, roster counts, cancelled status. |
| /dashboard/teams/{team} | View department roster and assign a member | Lookup by shared membership ID, empty roster, stale version. Chapter admins see lead handover with outgoing and incoming names before confirmation. |
| /dashboard/account | Update display name, export data or request erasure | Confirmation, recent sign-in, request received, successor required for last chapter admin. |

## Member journey on a phone

1. Event detail shows the workshop title, Berlin date/time, venue, then one registration action. A signed-out visitor sees **Sign in to reserve**.
2. Google returns a new visitor to chapter enrollment. The member sees which data will be stored and confirms **Join community**. The next screen names the original event and offers **Reserve seat**.
3. On success the heading shows **Seat confirmed** or **On the waitlist**. A waitlisted member sees that promotion is automatic before the cutoff and can check **My events** for the authoritative status. The pilot uses in-dashboard status. Email alerts are a separate feature decision.
4. **Cancel reservation** identifies the workshop and explains the effect before confirmation. On a network error, offer a retry and fetch the current reservation before promising a seat.

## Organizer workspace

Place event title, status and primary action above the roster. On desktop, show details alongside the confirmed and waitlisted counts. On a narrow viewport stack these sections and retain visible text labels. In team management, distinguish **Add organizer** from **Replace department lead**. Show which other team assignments the operation preserves where relevant.

Build with Server Components for reads and interactive leaves for forms and confirmations. Reuse the site's language and theme providers, Google color tokens and Berlin date formatter. Pair status colors with text, retain visible focus, announce mutation results, and focus the first invalid field. Keep private routes out of the public sitemap and set private page metadata accordingly.
