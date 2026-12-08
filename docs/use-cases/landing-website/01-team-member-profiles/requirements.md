# Requirements: Team Member Profiles

> Updated 2026-12-08 to cover the prototype. "Gap" marks a requirement the prototype does not yet meet (details in `spec.md` §6).

## 1. Functional Requirements
- **FR-01 (Teams of n):** A team has 1..n members; UI must work for 1 member and for 20+ (grid wraps, no fixed counts).
- **FR-02 (Card):** Card shows photo (initials fallback), name, role badge, degree (`major`), 2-line short description (`bioShort`, else the start of `bioLong`), a "View profile" affordance, and a button for **each social link the member has** (LinkedIn, Instagram, GitHub, website). Missing links are not rendered. The whole card opens the profile; social buttons stay separately clickable.
- **FR-03 (Profile page):** `/team/[slug]` shows breadcrumb, photos, name, role, team, degree, long bio, social links, and on the back of a flip card the tech stack, hobbies and fun fact.
- **FR-04 (Navigation):** Previous / next move within the member's own team, without wrap-around. "Back to team" and the team breadcrumb return to `/team?team=<slug>`. **Gap:** both currently link to plain `/team`.
- **FR-05 (Counts):** Team member counts are computed from data, with singular/plural in EN and DE.
- **FR-06 (i18n):** All labels and all member text (short bio, long bio, hobbies, photo captions, role titles, degree names) exist in EN and DE.
- **FR-07 (Missing data):** Optional sections (hobbies, tech stack, fun fact, extra photos) are hidden when empty. Without any back-side content there is no flip button; with one photo there are no slideshow controls.
- **FR-08 (Lead emphasis):** Team leads are listed first with a translated "Lead" badge. Executive leads appear first in a wider card layout.
- **FR-09 (Card slideshow):** On mouse hover or keyboard focus, a card with extra photos cycles through them (1.8 s each) with a progress bar and captions, and restarts from the portrait each time. It stays active while either hover or focus applies. Touch does not start it. **Gap:** hover and focus share one flag, so ending one stops the slideshow.
- **FR-10 (Profile slideshow and flip):** Portrait plus up to 3 photos, 4 s each, with pause/play, previous/next zones, segment jump and press-and-hold to pause. Paused while the card is flipped.
- **FR-11 (Team jump navigation):** A sticky chip bar ("All teams" plus one per core team) scrolls to the section and writes `?team=<slug>`. Opening such a URL scrolls there. It does not hide other teams.
- **FR-12 (Decoration):** Drifting Google-colour circles on the team and profile heroes pop on click and return on reload. Cards and headings fade in on first scroll into view. Decoration never blocks links or buttons.
- **FR-13 (Join CTA):** The team page ends with a call to action linking to the contact page.

## 2. Non-Functional Requirements
- **NFR-01 (Design):** Google tokens only (`--google-blue/red/yellow/green`, neutrals per `docs/rules/03-frontend-standards.md`, plus fixed `--paper`/`--ink`); `rounded-full` buttons, `rounded-2xl/3xl` cards; light + dark mode.
- **NFR-02 (Fonts):** Keep the project's current fonts (Plus Jakarta Sans display, Inter body, via `next/font`). Decided.
- **NFR-03 (React 19):** No synchronous `setState` in `useEffect`; no raw `<script>`. Slideshow resets are driven from event handlers or remounting, not by updating state during render. **Gap:** `CardPhotos` updates state during render.
- **NFR-04 (Images):** `<Image fill>` parents are positioned and set `sizes`; photos stored under `public/images/team/<slug>/`, max ~200 KB each, WebP/JPG, alt text per photo. No stock photos for real people. **Gap:** all current photos are hot-linked stock images.
- **NFR-05 (Service layer):** Components read via `src/services/`.
- **NFR-06 (Keyboard and screen reader):** WCAG 2.1 AA. Every interactive element has a **visible focus indicator** and an accessible name; the hidden card face is not focusable. **Gap:** the card's profile link removes its focus outline.
- **NFR-07 (Contrast):** Text contrast ≥ 4.5:1 in light and dark. The profile hero therefore uses `--google-blue-hover` (`#1A73E8`). **Gap:** prototype uses `#4285F4` (about 3.6:1 with white).
- **NFR-08 (Motion):** With reduced motion there is no autoplay, drifting, flip animation or scroll fade. Auto-moving content lasting over 5 s can be paused (WCAG 2.2.2). **Gap:** drifting circles have no pause control.
- **NFR-09 (Privacy / GDPR):** Publish only data the member consented to in writing; removal within 7 days of request. Photos of minors not allowed. **No invented or unverified member data is released.**
- **NFR-10 (SEO/Perf):** Static generation via `generateStaticParams`, per-profile metadata, sitemap entry per member. Member names and profile links are present in the server-rendered `/team` HTML. **Gap:** they appear only after JavaScript runs.

## 3. Acceptance Criteria (Given-When-Then)
1. **Given** a team with 1 member, **when** `/team` loads, **then** the card renders correctly with no layout gaps.
2. **Given** a member card, **when** the user selects it, **then** `/team/<slug>` opens.
3. **Given** the language is DE, **when** the profile opens, **then** every label and member text is German.
4. **Given** a member without extra photos, **when** their card or profile renders, **then** no slideshow controls appear.
5. **Given** a member with no Instagram, **when** the card or profile renders, **then** no Instagram button appears and no gap is left.
6. **Given** keyboard-only use, **when** tabbing through `/team`, **then** the focused card and each social button are clearly visible.
7. **Given** reduced motion, **when** either page loads, **then** nothing moves on its own.
8. **Given** the first member of a team, **then** there is no "previous" link; the last member has no "next" link.
9. **Given** optional social links are approved, **then** `docs/rules/03-frontend-standards.md`, `CLAUDE.md` rule 6, the PR template and `npm run audit:team` are updated to match.
