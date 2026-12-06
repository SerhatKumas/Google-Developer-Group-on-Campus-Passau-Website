# Screen flows for design review

| Route | First meaningful action | States to demonstrate |
| --- | --- | --- |
| /events/{slug} | Read time, venue and registration owner, then register | Native sign-in / reserve / booked / waitlisted / closed / cancelled. External events open the labeled provider. Calendar remains available. |
| /login | Continue with Google | Returning session, provider cancelled, provider unavailable. Retrying preserves a safe event return path. |
| /dashboard/join | Review notice and confirm community membership | First-time visitor, duplicate submit, outdated notice, accessible error summary. |
| /dashboard | Open the public portal for Google sign-in, learning resources and partner links | Signed-out visitors can browse the portal. Enrolled members continue to `/dashboard/my-events`. |
| /dashboard/my-events | Check or cancel a booking | New member empty state, confirmed or waitlisted, cancellation and promotion. Leads see links for their assignments. |
| /dashboard/events | Prepare a draft or manage a published workshop | Draft preview, publish confirmation, capacity conflict, roster counts, cancelled status. |
| /dashboard/teams/{team} | View department roster and assign a member | Lookup by shared membership ID, empty roster, stale version. Group admins see lead handover with outgoing and incoming names before confirmation. |
| /dashboard/account | Update display name, export data or request erasure | Confirmation, recent sign-in, request received, successor required for last group admin. |

Keep the existing **Member Dashboard** navbar link to `/dashboard`. On `/login` and `/dashboard/join`, use the same guidance in both languages:

- EN — “Use your Google or Gmail account. University single sign-on (@uni-passau.de) is a separate service.”
- DE — „Melde dich mit deinem Google- oder Gmail-Konto an. Der Single Sign-on der Universität (@uni-passau.de) ist ein eigener Dienst.“

The Tech Lead can edit their own organizer roster. Show the lead replacement action only to the Community Lead and Vice/Assistant Lead. Members manage native reservations directly in My events; Bevy integration and reporting are outside this flow.

## Member journey on a phone

1. Event detail shows the workshop title, Berlin date/time, venue, then one registration action. A signed-out visitor sees **Sign in to reserve**.
2. Google returns a new visitor to community enrollment. The member sees which data will be stored and confirms **Join community**. The next screen names the original event and offers **Reserve seat**.
3. On success the heading shows **Seat confirmed** or **On the waitlist**. A waitlisted member sees that promotion is automatic before the cutoff and can check **My events** for the authoritative status. The pilot uses in-dashboard status. Email alerts are a separate feature decision.
4. **Cancel reservation** identifies the workshop and explains the effect before confirmation. On a network error, offer a retry and fetch the current reservation before promising a seat.

For a confirmed seat, show **Google Calendar** and **Download .ics** inside My events. Reuse `generateGoogleCalendarUrl()` and `generateIcsFile()` from `src/lib/utils.ts` with the event's title, times and venue. Hide booking calendar actions for waitlisted or cancelled reservations. When throttled, show the supplied retry time and preserve the current booking status.

## Organizer workspace

Place event title, status and primary action above the roster. On desktop, show details alongside the confirmed and waitlisted counts. On a narrow viewport stack these sections and retain visible text labels. In team management, distinguish **Add organizer** from **Replace department lead**. Show which other team assignments the operation preserves where relevant.

Build with Server Components for reads and interactive leaves for forms and confirmations. Reuse the site's language and theme providers, Google color tokens and Berlin date formatter. Pair status colors with text, retain visible focus, announce mutation results, and focus the first invalid field. Keep the public `/dashboard` portal in the sitemap. Exclude `/login` and `/dashboard/*` and set `robots: { index: false, follow: false }` on login and private views. Check the session and permissions before showing any member data.

Follow the [frontend rules](../../../rules/03-frontend-standards.md). In React 19, avoid synchronous `setState` inside `useEffect`. Use Next.js Script for required scripts and avoid raw `<script>` tags. Use the existing surface tokens and `--google-blue`, `--google-red`, `--google-yellow` and `--google-green` in place of arbitrary hex colors. Add matching keys in `en.ts` and `de.ts`; run `npm run audit:i18n` and `npm run audit:use-cases`.

For public event pages, retain `generateStaticParams()` with `dynamicParams = true`. After publish or cancellation, revalidate the events layout and affected detail URL as specified in the [architecture](./spec.md). Check `Cancelled` and bilingual `{ en, de }` labels against the landing team's `02-content-audit-remediation` contract.
