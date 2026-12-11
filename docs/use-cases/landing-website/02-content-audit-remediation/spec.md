# Technical Specification: Content Audit Remediation

## 1. Architecture & File Tree
```text
src/config/site.ts                 # stats become { value, verifiedOn } or computed; pillars/nav duplicates removed
src/data/events.ts                 # Localized fields, speakers by memberSlug, corrected dates
src/data/gallery.ts                # real photos only; event-linked; no future events
src/data/partners.ts               # approved flag, optional logo, corrected names
src/data/faq.ts                    # removed (source = translations) or generated
src/services/index.ts              # getUpcoming/Past, getGalleryPhotos (ended events only), getStats (computed)
src/i18n/translations/{en,de}.ts   # wording fixes + new keys for hardcoded pages
src/app/layout.tsx                 # lang attribute follows locale
scripts/audit/content.mjs          # NEW content checks (wired into scripts/audit/index.mjs, npm run audit:content)
public/images/partners/          # approved logos only; photos of people are stored in the database, not in Git
```

## 2. Solutions per Finding

### Numbers & claims (N1–N4) — "verify or remove"
- Create a **Content Verification Register** (table in `tasks.md` Phase 1) with columns: claim · where used · owner · evidence · status (`confirmed` / `rewritten` / `removed`).
- Stats: `siteConfig.stats` → `{ key, value, verifiedOn }`. `events` = count of past events in data, `partners` = count of approved partners, `coreTeams` = count of non-executive teams (computed). Members = one owner-confirmed value; if unknown, display "Growing community" wording instead of "250+".
- Remove "250+" duplicates from `en.ts`, `de.ts` FAQ and hero by interpolating the single value.
- Unconfirmed numeric claims in events ("over 100 students", "€3,000 prizes", "40–80 students", "80 students") are removed or reworded ("a large number of students") until confirmed.
- Names such as "Dr. Stefan Meier / Passau Tech Initiative" stay only with written confirmation; else the speaker line is removed.

### Events (E1–E6, T4, T5)
- **E1:** organizers confirm the real dates. Default proposal: Fri 15 Jan 2027 18:00 → Sun 17 Jan 2027 16:00 (matches agenda Fri/Sat/Sun; ≈46 h → write "weekend hackathon" instead of "48-hour" unless it is 48 h).
- **E2:** replace "Gemini 1.5 Pro and Flash" with "the latest Gemini models" (or exact names confirmed by the speaker).
- **E3/E4:** venue, room and address confirmed with Google / the university room booking; unconfirmed rooms become "Room to be announced".
- **E5:** event text fields become `Localized`.
- **T4/T5:** `EventSpeaker` gains `memberSlug?: string`; role/LinkedIn resolved from the member record (single source); `organization` only for external speakers.
- **Cache policy:** event pages that show member data (speaker lines resolved by `memberSlug`) use the same shared member-data cache entry, tag and 60-second lifetime as use case `01` (spec `3b`), so a withdrawn member disappears from event pages without a redeploy. Event detail pages currently have no revalidate setting.

### Gallery (G1–G3)
- Service rule: a photo is returned only if its `eventSlug` event has `endDate < now` (Berlin time) or it has no event (team/community moment).
- Remove or replace photos 1, 2, 4 until real photos exist; fix dates by deriving `date` from the event (`formatBerlinDateTime`).
- Real photos of people are stored in the chapter database, not in Git, and loaded through the service layer like member photos (see use case `01`). Credit and consent are recorded with each photo (`credit`, `consent: true`); removal follows the same procedure as `01`.
- Empty state: "Photos from our next events will appear here."
- Stock images remain only as clearly decorative backgrounds, never with factual captions.

### Partners (P1–P5)
- Type: `logoUrl?: string; approved: boolean; approvedOn?: string`.
- Render: approved + logo → logo; approved without logo → monogram/text card in the partner's tier colour; not approved → not listed.
- Rename "Faculty of Computer Science and Mathematics (FMI)" → "Faculty of Computer Science and Mathematics (FIM)" / DE "Fakultät für Informatik und Mathematik (FIM)".
- Re-categorise `type` (LegalTech Lab → `university`).
- Tier names (Platinum/Gold) only if agreed; otherwise use neutral "Partner".
- Link check script verifies all `websiteUrl` respond (manual run, not CI).

### Translations & wording (L1–L14) — see glossary in §4.

### i18n coverage (§7)
- Move hardcoded English strings (team/events/gallery/partners/contact/dashboard pages and `MemberCard`, `PartnerCard`, `PillarCard`) into `Translations`. Legal pages are excluded from this release.
- Server pages receive translated strings through a small client wrapper or the existing `LanguageContext`.
- **Locale source (decided 2026-12-08):** the visitor's choice stored in the browser, read through `LanguageContext` with `useSyncExternalStore`. `document.documentElement.lang` is set when that choice is applied or changed.
- **First load (decided 2026-12-08):** server HTML has `lang="en"` with English text, titles and descriptions. Bilingual server output (`/de` routes, `hreflang`) is deferred to a later use case. This release verifies German only after the page has loaded in the browser.

### Legal (§8)
- Replace "§ 5 TMG / Telemediengesetz" by "§ 5 DDG / Digitale-Dienste-Gesetz" (DE and EN headings).
- Checklist for the authorized reviewer: responsible person & address, contact, hosting provider, contact-form/inquiry processing, cookies/localStorage (theme + language), published member data/photos and the right to removal, Google Fonts (self-hosted by `next/font`).
- No legal wording is changed without written approval.

### Tone (T7, NFR-07)
- "premier" → factual ("student-led", "interdisciplinary"), applied during the translation pass.

## 3. Content Audit Script (prevention)
`scripts/audit/content.mjs` (read-only, exit code ≠ 0 on failure):
1. Agenda weekday names vs `startDate`/`endDate`.
2. `endDate` ≥ `startDate`; offset matches Europe/Berlin DST.
3. Gallery items must not reference events that have not ended.
4. Partners without `approved: true` are not exported by the service.
5. Every `Localized` field has non-empty EN and DE.
6. Stats keys have `verifiedOn` not older than N months (warn only).
7. Duplicated literals: "250+" must not appear outside `site.ts`.

## 4. Wording Glossary & Proposed Fixes (L1–L14)
| ID | Current → Proposed |
| :-- | :--- |
| L1 | DE `bentoHackathonTag` "Campus-Hackathon" → "Civic-Hackathon" |
| L2 | EN `pillars.sectionTag` "Core Architecture" → "Our Pillars" (DE "Unsere Säulen") |
| L3 | DE "unter dem Semester" → "im Laufe des Semesters" |
| L4 | FAQ-3 EN: both languages → "Join Us" page; delete `faq.ts` duplicate |
| L5 | DE FAQ-4 add "individuelles 1:1-Feedback"; drop "ohne Leistungsdruck" or add to EN |
| L6 | Align FAQ-5 resources in EN/DE to the confirmed list (cloud credits? speaker contacts?) |
| L7 | DE hero: "…Rechtsinformatik, um innovative Ideen…"; "Macher" → "Entwickler:innen" |
| L8 | Term decision: DE "Rechtsinformatik / Legal Tech"; EN "Legal Tech" (avoid "Technical Law") |
| L9 | EN "Bi-weekly/Bi-Monthly" → "every two weeks / every two months" |
| L10 | DE "deploybaren" → "einsatzbereiten" |
| L11 | Align `rightsReserved` meaning (DE & EN: "All rights reserved. Official chapter website.") |
| L12 | Remove `nav.joinCommunity` duplicate or relabel |
| L13 | One status vocabulary: Active/Beta/Planning ↔ Aktiv/Beta/In Planung |
| L14 | Keep "du"; document in `docs/` style note |

## 5. Verification
```bash
npm run audit:use-cases
npm run audit && npm run lint && npm run build
```
Exit code 0. Manual: EN/DE walkthrough of every page.

## 6. Prototype Status: i18n Coverage (2026-12-08)

Commit `1c93f92` (to be kept on branch `blat`) covers part of FR-06, FR-12, FR-13 and FR-15. It was built before approval and in the same commit as use case `01`, against NFR-06. Wording fixes L1–L14 and all other findings are **not** addressed.

### 6.1 Approach used
- UI strings: `src/i18n/pages/{types,en,de}.ts`, spread into `translations/{en,de}.ts`. TypeScript enforces matching keys.
- Content: German **overlays** keyed by event slug, partner id, collaboration id and gallery id, applied by `src/i18n/localizeData.ts`; missing entries fall back to the English source. English overlays are empty. This replaces the `Localized` data fields proposed in `data-model.md`; **the reviewer should choose one approach.**
- Server pages render a client view: `ContactView`, `DashboardView`, `EventDetailView`, `PartnersView`; headers of events and gallery moved into `EventsView` and `GalleryView`.
- `formatBerlinDateTime(date, locale)` takes an optional locale.
- Form validation messages are built from translations.

### 6.2 Covered
Events list, cards and detail (including calendar text and German event content), gallery and lightbox, home gallery strip, partners page, cards and inquiry form, contact page, form and copy button, dashboard, theme toggle and menu button labels. The team page is covered by use case `01`.

### 6.3 Still open
| ID | Gap |
| :-- | :--- |
| I1 | Impressum and privacy pages are English only (excluded from this release) |
| I2 | Page titles and descriptions are English only (accepted; deferred) |
| I3 | Success and error messages returned by `/api/contact` and `/api/partners/inquire` are English and override the translated fallback |
| I4 | Skip link, some image `alt` texts on the home hero and some header/footer labels are hardcoded |
| I5 | `<html lang>` is `en` in the server HTML and updates after load (accepted; deferred) |
| I6 | German dates read "Sa., 5 Dez. 2026"; German style is "5. Dez." |
| I7 | `audit:i18n` checks only `translations/`, not `pages/` or the content overlays |
| I8 | Known content errors were carried into translations: "Gemini 1.5" (E2) and "250+" (N1) |
| I9 | German text has not been reviewed by a native speaker; no manual EN/DE walkthrough is recorded |
| I10 | Overlays for agenda and speakers match by position, so reordering the source data mismatches them |

### 6.4 Restoring after approval
`git merge blat` will not restore code removed by a later commit. Take the files in 6.1 and 6.2 from commit `1c93f92` on a separate branch (`feat/landing-i18n-coverage`). Shared files (`i18n/types.ts`, `translations/{en,de}.ts`, `pages/*`, `globals.css`, `lib/utils.ts`) contain both features and must be split by hand.
