# Use Case Description: Content Audit Remediation

> **Status:** Draft, awaiting spec review (updated 2026-12-08). Part of the i18n coverage (PR-D) was prototyped before approval (commit `1c93f92`, to be kept on branch `blat`). No implementation merges until this spec is approved.
> **Findings source:** [`../content-audit-report.md`](../content-audit-report.md) (item IDs T/N/E/G/P/L below refer to that report).
> **Related:** team items T1–T8 are fixed by [`../01-team-member-profiles/`](../01-team-member-profiles/); this use case covers everything else.

---

## 1. Executive Summary
An audit of the landing website content found content that is wrong (hackathon dates, gallery "photos" of future events), unverifiable (member counts, sponsor tiers, venue details), legally outdated (Impressum cites § 5 TMG) and inconsistent between English and German. This use case defines how each finding is fixed, who must confirm what, and how recurrence is prevented with a single source of truth and automated checks.

## 2. Target Personas
- **Prospective member / visitor:** needs accurate dates, venues and claims; German-speaking visitors need equal-quality German.
- **Partner / sponsor:** must not be shown with wrong logos or tiers they never agreed to.
- **Chapter organizers:** need one place to update numbers and facts, and to know which claims are verified.
- **University / legal stakeholders:** need compliant legal pages.

## 3. Problem Statement
- Misleading content damages trust (fake gallery photos, stock "logos", unconfirmed sponsors).
- Facts are duplicated in 3–5 places (`site.ts`, `en.ts`, `de.ts`, `faq.ts`, components) and have drifted.
- German is a translation of English that has diverged in meaning in several places and is missing entirely on many pages.
- Legal pages may not meet current German law.

## 4. Value & Success Metrics
- 0 🔴 findings and 0 unverified 🟠 claims left in the report at launch (each either fixed, confirmed by its owner, or removed).
- Each number/claim has exactly one source in the repo.
- `npm run audit:i18n` parity stays at 100% **and** every non-legal page has German visible text once the visitor selects DE.
- A new automated content check runs in CI and fails on date/weekday mismatches, gallery items for future events, and unapproved partners.

## 5. Scope

### In-Scope
Remediation of report sections 2–8: numbers & claims, events, gallery, partners, EN/DE wording, i18n coverage (`lang`, metadata, hardcoded pages), legal page updates (technical part), single source of truth, content verification register, content audit script.

### Out-of-Scope
- Team members and profile pages (use case `01`).
- Legal *advice*: the Impressum/Privacy wording must be approved by an authorized person; this use case only prepares the technical change and the checklist.
- CMS / database migration (static data stays).
- Route-based i18n (`/de/...`) — evaluated as an option, not built here.
