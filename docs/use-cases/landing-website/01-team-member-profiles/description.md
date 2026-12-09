# Use Case Description: Team Member Profiles (Team Section Revamp)

> **Status:** Draft, awaiting spec review (updated 2026-12-08). A prototype was built before approval (commit `1c93f92`, to be kept on branch `blat`). No implementation merges until this spec is approved.
> **Branch:** `feat/landing-team-profiles`
> **Companion documents:** UI options plan → [`../profile-ui-experiments-plan.md`](../profile-ui-experiments-plan.md) · clickable mock-ups → [`../mocks/team-profile-mockups.html`](../mocks/team-profile-mockups.html) · content findings → [`../content-audit-report.md`](../content-audit-report.md) (team items T1–T8)

---

## 1. Executive Summary
The Team section becomes a showcase of real people. Each team can have *n* members. A card shows photo, name, role, degree, a short description and connection links (LinkedIn, Instagram, optional GitHub). Selecting a card or "View profile" opens a detailed profile page with a longer introduction, tech stack, hobbies and extra photos.

## 2. Target Personas
- **Prospective member (student):** wants to see who runs the chapter and who to approach for a team they want to join.
- **Partner / sponsor / speaker:** wants to identify the right contact (events, partnerships, legal) and verify the people are real.
- **Team member:** wants an accurate, flattering profile and control over what is published about them.
- **Chapter organizer:** wants to add/remove members and teams by editing data only, without touching components.

## 3. Problem Statement
*(State of `main`.)*
- Today 14 of 15 members are placeholders (stock photos, invented names, guessed social URLs). Only the lead appears real.
- Team and member counts are unknown and hard-coded copy ("4 teams", "250+") may not match reality.
- Cards show a 3-line bio only; there is no way to learn more about a person.
- Member copy is English-only; DE visitors get no translation.

## 4. Value & Success Metrics
- 100% of published members are real, consented and have a photo, role, degree, LinkedIn and Instagram.
- Every member has an EN and DE short bio and a profile page.
- Click-through from card to profile and from profile to LinkedIn/Instagram (measure manually at first).

## 5. Scope

### In-Scope
- Data model extension for profiles (headline, bios EN/DE, tech stack, hobbies, gallery, fun fact).
- Redesigned `MemberCard` with "View profile" affordance (keeps mandatory fields).
- Profile route `/team/[slug]` (statically generated) with the chosen showcase layout.
- Team counts derived from data (no hard-coded numbers).
- EN/DE strings for all new UI labels.
- Member intake process and consent (see `tasks.md`).
- Reading published member profile data and photos from the chapter database through the service layer, with bounded server-side caching.
- Card photo slideshow on hover and keyboard focus.
- Team jump navigation with a shareable URL (`/team?team=<slug>`).
- Decorative motion: drifting circles that can be popped, and cards fading in on scroll.
- Profile URLs in the sitemap and per-profile metadata.
- Development-only sample profile content for design review (never in production builds).

### Out-of-Scope
- Building the management CMS or any admin interface (see `docs/rules/05-database-and-cms.md`). Member data is only *read* from the database; it is loaded by the chapter owner outside this use case.
- Member login / self-service editing.
- Building *all* experimental layouts in Next.js — the six designs are only prototyped in the HTML mock (`../mocks/team-profile-mockups.html`); only the chosen design is implemented, and any further Next.js experiments follow `../profile-ui-experiments-plan.md` on a separate dummy branch.
