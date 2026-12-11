# Content Audit Report — Landing Website

> **Date:** 2026-12-02 · **Branch:** `feat/landing-team-profiles` · **Scope:** content shown on the site (data files, EN/DE translations, config).
> **Method:** read-only review of the source files listed below. Nothing was changed in the code.
> **Note (2026-12-08):** findings describe `main`. A later prototype addresses parts of §7; see [`02-content-audit-remediation/spec.md`](./02-content-audit-remediation/spec.md) §6.
> **Remediation plan:** [`02-content-audit-remediation`](./02-content-audit-remediation/) (team items T1–T8 → [`01-team-member-profiles`](./01-team-member-profiles/)).
> **Severity:** 🔴 wrong/misleading or legally risky · 🟠 inconsistent/unverified · 🟡 polish.

**Fully reviewed:** `src/data/{team,events,partners,faq,initiatives}.ts`, first half of `src/data/gallery.ts`, `src/i18n/translations/{en,de}.ts`, `src/config/site.ts`, `TeamView.tsx`, `MemberCard.tsx`, `team/page.tsx`.
**Only spot-checked:** `impressum/page.tsx` (header lines), `privacy/page.tsx`.
**Not reviewed yet:** remaining gallery entries, `events/*`, `partners/page.tsx`, `contact/*`, `dashboard/page.tsx`, hero/section components' hardcoded text, `PartnerInquiryForm`. Facts below marked *verify* could not be checked from the code alone.

---

## 1. Team content (highest priority)

| # | Sev | Issue | Where | Fix |
| :-- | :-: | :--- | :--- | :--- |
| T1 | 🔴 | 14 of 15 members look like placeholders: invented names, Unsplash stock photos, guessed LinkedIn/Instagram/GitHub URLs (likely dead or someone else's profile) | `src/data/team.ts` | Replace with real, consented data (use case `01`) |
| T2 | 🔴 | Even the lead's photo is a stock image | `team.ts` L57 | Real portrait |
| T3 | 🟠 | Team/member counts unknown; "4 Core Leadership Teams" and "4 specialized squads" hard-coded | `site.ts`, `TeamView.tsx`, `en/de.ts` | Derive from data after intake |
| T4 | 🟠 | Same person has different titles across the site: Serhat "GDG on Campus Lead" (team) vs "Chapter Lead" (events); Elena "GDG Vice Lead & Operations" vs "Vice Lead"; Maximilian "Technical Lead" vs "Tech Lead & Cloud Specialist" / "Tech Lead" | `team.ts` vs `events.ts` | Single role source; events reference members by id |
| T5 | 🟠 | Event speakers duplicate member data (names, LinkedIn URLs) and conflate affiliations: Lukas Wagner → "University of Passau AI Lab"; Hannah Becker → "Chair for Technical Law & Data Protection" while team says Community & Legal Lead | `events.ts` | Link speakers to members; verify affiliations |
| T6 | 🟡 | Role/degree strings are English-only; "Lead" badge hard-coded in English | `team.ts`, `MemberCard.tsx` L81 | `{en,de}` fields |
| T7 | 🟡 | Superlatives: "Bavaria's premier interdisciplinary student developer community", "premier" used 5+ times | `team/page.tsx`, `en.ts` | Tone down / back with facts |
| T8 | 🟡 | Singular/plural: "1 members" if a team has one member | `TeamView.tsx` L126 | Pluralize (i18n) |

## 2. Numbers & claims

| # | Sev | Issue | Where |
| :-- | :-: | :--- | :--- |
| N1 | 🟠 | "250+" members repeated in 5 places (stats, hero, FAQ EN/DE, site.ts) — *verify* and keep one source | `StatsStrip.tsx`, `site.ts`, `en/de.ts` |
| N2 | 🟠 | Stats say "18+ events" and "12+ partners", data holds 6 events and 8 partners — *verify* or compute | `site.ts` L28-30 |
| N3 | 🟠 | Event claims unverifiable: "over 100 students", "prizes worth over €3,000", "40–80 students", "80 students" at past mixer | `events.ts`, `partners.ts` |
| N4 | 🟠 | "Dr. Stefan Meier — Director of Digital Innovation, Passau Tech Initiative" and "Passau LegalTech Lab" — *verify* these people/organizations exist and agreed to be named | `events.ts`, `partners.ts` |

## 3. Events

| # | Sev | Issue | Where | Fix |
| :-- | :-: | :--- | :--- | :--- |
| E1 | 🔴 | **Hackathon dates wrong:** event runs Sat 2027‑01‑16 → Mon 2027‑01‑18, but the agenda says Friday / Saturday / Sunday and "48-hour" (actual span ≈ 46 h) | `events.ts` L104-105, L123-130 | Fix dates to Fri–Sun (probably 15–17 Jan) or fix agenda |
| E2 | 🔴 | Gemini workshop describes "Gemini 1.5 Pro and Flash" — outdated for Dec 2026 | `events.ts` L8 | Use current model names |
| E3 | 🟠 | Google Munich address "Arnulfstraße 126, 80636" — *verify* (Google Munich main office is on Erika-Mann-Straße) | `events.ts` L149 | Confirm with Google contact |
| E4 | 🟠 | Rooms/venues "IM 025 (CIP-Pool 1)", "JUR 014", "ITZ Auditorium", "Café Museum" — *verify* bookings | `events.ts` | Confirm with organizers |
| E5 | 🟠 | Event content is English-only (titles, summaries, agenda, prerequisites) | `events.ts` | `{en,de}` or accept EN-only for events (decision needed) |
| E6 | 🟡 | `+02:00`/`+01:00` offsets are correct for the dates given; keep using `formatBerlinDateTime()` for display | — | — |

## 4. Gallery

| # | Sev | Issue | Where |
| :-- | :-: | :--- | :--- |
| G1 | 🔴 | Gallery shows "photos" of events that have **not happened yet**: Gemini workshop (5 Dec 2026), Civic Hackathon (Jan 2027), Google Munich trip (Jan 2027) — all stock images with captions describing real moments | `gallery.ts` photo‑1, 2, 4 |
| G2 | 🔴 | Wrong dates: Hackathon and Munich trip labelled "January 2026" (events are Jan 2027) | `gallery.ts` |
| G3 | 🟠 | All images are Unsplash stock (also events, partners, hero, forms) presented as chapter photos | many files |

## 5. Partners

| # | Sev | Issue | Where | Fix |
| :-- | :-: | :--- | :--- | :--- |
| P1 | 🔴 | `logoUrl` points to unrelated stock photos, not logos — real company names shown with wrong imagery | `partners.ts` | Use official logos with permission, or text-only cards |
| P2 | 🔴 | Platinum/Gold sponsor tiers and "Hackathon Sponsor" for ONE LOGIC, msg, iteratec, Google imply real agreements — *verify* each partner approved being listed | `partners.ts` | Written confirmation before publishing |
| P3 | 🟠 | Faculty named "Faculty of Computer Science and Mathematics (**FMI**)" — Passau's faculty is "Fakultät für Informatik und Mathematik" (**FIM**, domain `fim.uni-passau.de`) | `partners.ts` L53 | Rename |
| P4 | 🟠 | Website URLs for Fachschaft, Enactus, LegalTech Lab look guessed — *verify* they resolve | `partners.ts` | Link check |
| P5 | 🟡 | Mixed `type` labels: LegalTech Lab and Juridicum tagged `student_group` | `partners.ts` | Re-categorize |

## 6. EN ↔ DE translation quality

Key parity is complete (172 keys each). Meaning/quality issues:

| # | Sev | EN | DE (current) | Problem → suggestion |
| :-- | :-: | :--- | :--- | :--- |
| L1 | 🟠 | `hero.bentoHackathonTag` "Civic Hackathon" | "Campus-Hackathon" | Different meaning → "Civic-Hackathon" / "Hackathon für Passau" |
| L2 | 🟠 | `pillars.sectionTag` "Core Architecture" | "Unsere Säulen" | Not equivalent; pick one concept ("Our Pillars"/"Unsere Säulen") |
| L3 | 🟠 | FAQ‑3: "…rolling basis" | "…auch unter dem Semester" | "unter dem Semester" is Austrian/Swiss usage → "im Laufe des Semesters" |
| L4 | 🟠 | FAQ‑3 EN (`faq.ts`) says apply via "Contact Page"; translations say "Join Us page" | — | Contradiction; also **two sources of truth** (`faq.ts` + `en/de.ts`) |
| L5 | 🟠 | FAQ‑4 EN: "Mentors provide 1-on-1 feedback…" | DE omits it, adds "ohne Leistungsdruck" | Align meaning |
| L6 | 🟠 | FAQ‑5 EN lists "cloud credits" | DE lists "Speaker-Kontakten" | Align claims (and verify them) |
| L7 | 🟡 | `hero.leadDescription` … "Technical Law", "to transform…" | "…Rechtsinformatik **um** innovative Ideen…" | Missing comma before "um"; "Macher" is informal → "Entwickler:innen" |
| L8 | 🟡 | "Technical Law" vs "Rechtsinformatik" | — | Terminology: Rechtsinformatik = legal informatics. Choose consistent EN term (Legal Tech / Legal Informatics) |
| L9 | 🟡 | `Bi-weekly`, `Bi-Monthly` | "Zweiwöchentliche", "Zweimonatlicher" | EN is ambiguous → "every two weeks / every two months" |
| L10 | 🟡 | "deploybaren Repositories" | — | Denglisch → "einsatzbereiten / lauffähigen Repositories" |
| L11 | 🟡 | `footer.rightsReserved` "Proprietary chapter website" | "Offizielle Chapter-Website" | Different meaning |
| L12 | 🟡 | `nav.memberDashboard` and `nav.joinCommunity` both "Member Dashboard" | duplicate | Remove or relabel `joinCommunity` |
| L13 | 🟡 | Initiative status shown as "Active" vs label `statusActive` "In aktiver Entwicklung" vs item status "Aktiv" | — | Use one status vocabulary |
| L14 | 🟡 | Uses "du" form (informal) | consistent so far | Confirm chapter voice (du vs Sie) |

## 7. i18n coverage gaps (content not translated at all)
- 🟠 Team page, `TeamView`, `MemberCard`, events, gallery, partners, contact, dashboard, privacy, impressum pages are English-only or untranslated (per structure review; confirm component by component).
- 🟠 `<html lang="en">` is fixed in `layout.tsx` — screen readers/SEO treat German text as English.
- 🟠 Page `metadata` (title/description) is English only.
- 🟡 Data in `faq.ts`, `initiatives.ts`, `site.ts` (pillars, stats, nav) duplicates `en.ts`/`de.ts` → drift risk (see L4, N1).

## 8. Legal pages (needs a legally-qualified review)
- 🔴 Impressum cites "§ 5 TMG / Telemediengesetz". The TMG was replaced by the **DDG (Digitale-Dienste-Gesetz)** in May 2024 → should read "§ 5 DDG". Content of the Impressum/Privacy pages was **not** reviewed in detail: confirm responsible person, address, hosting provider, Google Fonts (self-hosted via `next/font`), contact-form data handling, and that the newly published team data/photos are covered.

## 9. Recommended order of work
1. Team intake + real data (use case `01-team-member-profiles`).
2. Remove or correct misleading content before launch: E1, G1/G2, P1/P2, T1.
3. Single source of truth for numbers and FAQ; verify claims (N1–N4).
4. Translation fixes (section 6) — one small `fix/` PR.
5. i18n coverage + `lang` attribute (section 7) — part of use case [`02-content-audit-remediation`](./02-content-audit-remediation/).
6. Legal review (section 8).
