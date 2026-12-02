# Requirements: Team Member Profiles

## 1. Functional Requirements
- **FR-01 (Teams of n):** A team has 1..n members; UI must work for 1 member and for 20+ (grid wraps, no fixed counts).
- **FR-02 (Card):** Card shows photo (initials fallback), name, role badge, degree (`major`), 2-line short description, a "View profile" link, and a button for **each social link the member has** (LinkedIn, Instagram, GitHub). Missing links are not rendered.
- **FR-03 (Profile page):** `/team/[slug]` shows photo, name, role, team, degree, long bio, tech stack, hobbies, extra photos, fun fact/quote and all social links.
- **FR-04 (Navigation):** Profile page has back link to `/team` (keeping team filter if possible) and previous/next teammate links.
- **FR-05 (Counts):** Team member counts and "N teams" copy are computed from data.
- **FR-06 (i18n):** All labels and all member text (headline, short bio, long bio, hobbies, role titles, degree names) exist in EN and DE.
- **FR-07 (Missing data):** Optional sections (hobbies, gallery, tech stack) are hidden when empty; no empty containers.
- **FR-08 (Lead emphasis):** Team leads are shown first with a "Lead" badge (translated).

## 2. Non-Functional Requirements
- **NFR-01 (Design):** Google tokens only (`--google-blue/red/yellow/green`, neutrals per `docs/rules/03-frontend-standards.md`); `rounded-full` buttons, `rounded-2xl/3xl` cards; light + dark mode.
- **NFR-02 (Fonts):** Keep the project's current fonts (Plus Jakarta Sans display, Inter body — Google Fonts via `next/font`). Decided.
- **NFR-03 (React 19):** No synchronous `setState` in `useEffect`; no raw `<script>`.
- **NFR-04 (Images):** `<Image fill>` parents are `relative` and set `sizes`; photos stored under `public/images/team/<slug>/`, max ~200 KB each, WebP/JPG, alt text per photo. No hot-linked stock photos for real people.
- **NFR-05 (Service layer):** Components read via `src/services/`; add `getTeamMemberBySlug`, `getAdjacentMembers`.
- **NFR-06 (A11y):** WCAG 2.1 AA, whole card focusable via the "View profile" link, social buttons with `aria-label`, `target="_blank"` + `rel="noopener noreferrer"`.
- **NFR-07 (Privacy / GDPR):** Publish only data the member consented to in writing; removal within 7 days of request. Photos of minors not allowed.
- **NFR-08 (SEO/Perf):** SSG via `generateStaticParams`, per-profile metadata, `Person` JSON-LD optional (no raw `<script>`: use Next metadata/`next/script`).

## 3. Acceptance Criteria (Given-When-Then)
1. **Given** a team with 1 member, **when** `/team` loads, **then** the card renders correctly with no layout gaps.
2. **Given** a member card, **when** the user clicks "View profile", **then** `/team/<slug>` opens with tech stack and hobbies visible.
3. **Given** the language is DE, **when** the profile opens, **then** every label and bio is German.
4. **Given** a member without gallery photos, **when** their profile opens, **then** no gallery section renders.
5. **Given** a member with no Instagram, **when** the card or profile renders, **then** no Instagram button appears and no gap is left.
6. **Given** `npm run audit:team`, **then** it is updated to accept members without every social link (see spec open decisions: rule 03 and the audit currently require LinkedIn + Instagram).
