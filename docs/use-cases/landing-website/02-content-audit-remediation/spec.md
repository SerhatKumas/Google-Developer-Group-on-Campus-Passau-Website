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
public/images/{gallery,partners}/  # real, approved assets only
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

### Gallery (G1–G3)
- Service rule: a photo is returned only if its `eventSlug` event has `endDate < now` (Berlin time) or it has no event (team/community moment).
- Remove or replace photos 1, 2, 4 until real photos exist; fix dates by deriving `date` from the event (`formatBerlinDateTime`).
- Real photos go to `public/images/gallery/<event-slug>/`, with credit and consent noted in the data (`credit`, `consent: true`).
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
- Move hardcoded English strings (team/events/gallery/partners/contact/dashboard/legal pages and `MemberCard`, `PartnerCard`, `PillarCard`) into `Translations`.
- Server pages receive translated strings through a small client wrapper or the existing `LanguageContext`.
- `lang`: update `document.documentElement.lang` from the language-change **event handler** (not `setState` in an effect) and persist the choice (cookie/localStorage via `useSyncExternalStore`). Known limitation: static HTML is still `lang="en"` until hydration. **Decision needed:** accept this, or move to route-based i18n (`/de`) in a later use case.
- Metadata: `generateMetadata` titles/descriptions in both languages (requires a locale source; with client-only locale, keep EN metadata and add `alternates`/`hreflang` in the route-based follow-up).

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
