# Requirements: Content Audit Remediation

## 1. Functional Requirements

| ID | Requirement | Fixes |
| :-- | :--- | :--- |
| FR-01 | Every public number (members, events, partners, teams) comes from one typed source. Event, partner and team counts are **computed** from data; the member count is a single owner-confirmed value with a `verifiedOn` date. | N1, N2, T3 |
| FR-02 | Each claim in the register (see `spec.md` §2) has an owner and a status; claims without confirmation are rewritten neutrally or removed before launch. | N3, N4, E3, E4, P2, P4 |
| FR-03 | Hackathon dates and agenda are consistent: weekdays in the agenda match the event dates and the stated duration is accurate. | E1 |
| FR-04 | Gemini workshop copy names currently supported models, or no model versions. | E2 |
| FR-05 | Event speakers reference chapter members by `slug` (name, role, LinkedIn come from the member); external speakers keep their own fields. | T4, T5 |
| FR-06 | Events content is available in EN and DE (title, summary, description, agenda titles, prerequisites, location notes). | E5 |
| FR-07 | The gallery/recap only shows items whose event has ended; each item links to a real photo owned by the chapter. Stock images are never presented as event photos. A friendly "photos coming soon" state is shown otherwise. | G1, G2, G3 |
| FR-08 | A partner card shows an official logo only if one is approved; otherwise a text/monogram card. Only partners with `approved: true` are listed; tier labels match the agreement. | P1, P2, P5 |
| FR-09 | Partner/organisation names and URLs are correct and link-checked (e.g. "FIM" not "FMI"). | P3, P4 |
| FR-10 | All EN↔DE wording issues L1–L14 are fixed according to the glossary in `spec.md` §4. | L1–L14 |
| FR-11 | FAQ text has one source (translations); `faq.ts` duplication is removed or generated from it; FAQ-3 names the correct page. | L4 |
| FR-12 | The visitor's language choice (one browser-side source, shared with use case `01`) switches visible text and `<html lang>` and survives a reload. Server HTML, page titles and descriptions stay English in this release; German server output is deferred to a `/de` routes use case. | §7 |
| FR-13 | Hardcoded English UI text on team, events, gallery, partners, contact and dashboard pages, including form validation, success and error messages, moves to the translation files. Legal pages stay English until an authorized person approves German wording. | §7 |
| FR-14 | The Impressum cites § 5 DDG; legal pages reviewed and approved by an authorized person; privacy notice mentions published team data/photos. | §8 |
| FR-15 | Singular/plural handled in UI strings ("1 member"). | T8 |

## 2. Non-Functional Requirements
- **NFR-01 (Tokens/fonts):** no visual redesign; existing Google tokens and fonts only.
- **NFR-02 (React 19):** no synchronous `setState` in `useEffect`; no raw `<script>`.
- **NFR-03 (Dates):** display via `formatBerlinDateTime()`.
- **NFR-04 (i18n parity):** `en.ts`/`de.ts` stay type-checked against `Translations`; `npm run audit:i18n` = 100%.
- **NFR-05 (Service layer):** all reads through `src/services/`.
- **NFR-06 (Reviewability):** delivered as small PRs by topic (see `tasks.md`), never mixed.
- **NFR-07 (Tone):** replace unbackable superlatives ("premier") with factual wording.

## 3. Acceptance Criteria
1. **Given** the Civic Hackathon, **when** its page is rendered, **then** the weekday names in the agenda match the dates and the duration statement is true.
2. **Given** today's date is before an event ends, **when** the gallery loads, **then** no photo for that event appears.
3. **Given** a partner without an approved logo, **when** `/partners` loads, **then** a text/monogram card appears and no stock photo.
4. **Given** the visitor has selected DE, **when** any non-legal public page has loaded, **then** its visible text is German and `<html lang="de">`.
5. **Given** the stats strip, **then** every number traces to one source with a verification date or is computed.
6. **Given** `npm run audit`, **then** the new content checks pass.
