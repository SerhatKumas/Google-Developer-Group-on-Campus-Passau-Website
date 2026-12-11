# Task Checklist: Content Audit Remediation

## Phase 1 — Verification (owners must answer; no code)
Content Verification Register — fill the owner/status columns:

| Claim | Owner to ask | Status |
| :--- | :--- | :--- |
| Active member count (250+?) | Lead | open |
| Number of events held / partners | Lead / Events lead | open |
| Hackathon real dates & duration (E1) | Events lead | open |
| Venues, rooms, Google Munich address (E3, E4) | Events lead / Google contact | open |
| "100 students", "€3,000 prizes", "40–80 students", "80 students" (N3) | Events lead | open |
| Speaker "Dr. Stefan Meier / Passau Tech Initiative" (N4) | Events lead | open |
| Each partner agreed to be listed; tier; logo permission (P2) | Events & Partnerships lead | open |
| Partner URLs (P4) | Tech lead | open |
| FAQ-5 resources from Google (cloud credits? speaker contacts?) (L6) | Lead | open |
| Legal pages reviewer | Lead / university | open |

## Phase 2 — Specification
- [x] Findings documented (`../content-audit-report.md`)
- [ ] Complete this folder, `npm run audit:use-cases`
- [ ] Spec-only PR; wait for approval / feedback
- [x] Decision: one browser-side locale source; German server output and legal pages deferred (2026-12-08)
- [ ] Decisions: events bilingual scope (FR-06); wording glossary approval
- [ ] Decision: translation overlays (prototype) or `Localized` data fields (`spec.md` §6.1)

## Phase 3 — Implementation as separate PRs (after approval, one topic each)
- [ ] **PR-A** `fix/content-de-translations` — L1–L14 wording, FAQ single source (L4/FR-11), pluralisation (T8), tone (T7)
- [ ] **PR-B** `fix/events-data-accuracy` — E1, E2, rooms/addresses, remove unconfirmed claims, speakers by `memberSlug` (depends on `01` slugs)
  - Event pages with member data: revalidate and tag as in use case `01` (TC-34 there)
- [ ] **PR-C** `fix/gallery-and-partners` — gallery rule + empty state, partner `approved`/monogram, FIM rename, re-categorise
- [ ] **PR-D** `feat/landing-i18n-coverage` — hardcoded pages to translations, `lang` after load, form messages, bilingual events
  - Prototype exists in commit `1c93f92` (`spec.md` §6); close gaps I1–I10 before review
- [ ] **PR-E** `fix/legal-ddg-update` — § 5 DDG wording after reviewer approval; privacy mention of team data
- [ ] **PR-F** `chore/content-audit-script` — `scripts/audit/content.mjs` + `npm run audit:content`, CI

## Phase 4 — Verification
- [ ] `npm run audit && npm run lint && npm run build` on each PR
- [ ] EN/DE manual walkthrough (all pages, 360/768/1280)
- [ ] Update `../content-audit-report.md` status column; re-audit remaining unreviewed pages (events/*, partners/page, contact/*, dashboard, section components, remaining gallery entries)
- [ ] Ask for permission before any commit/push
