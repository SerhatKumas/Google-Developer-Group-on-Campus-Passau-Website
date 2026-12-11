# Plan: Stylish Team Profile UI — Experiments on a Dummy Branch

> **Purpose:** try several ways to showcase a team member's profile, compare them side by side, then pick one for the real implementation of `01-team-member-profiles`.
> **Status:** design chosen. The HTML mock-up is at [`mocks/team-profile-mockups.html`](./mocks/team-profile-mockups.html) (open by double-click).
> **Superseded (2026-12-08):** statements here and in the mock about hiding missing social links no longer apply. LinkedIn and Instagram are mandatory for published members.
> **Outcome (2026-12-06):** design **E**, full page, picture colour boundary off. Build steps: [`01-team-member-profiles/implementation-plan.md`](./01-team-member-profiles/implementation-plan.md). No Next.js experiments branch is needed.
> **Parent use case:** [`01-team-member-profiles`](./01-team-member-profiles/) — the chosen design is recorded in its `ui-ux.md`.
> **Decisions so far:** colours from the repo tokens; fonts as currently used in the repo (Plus Jakarta Sans + Inter); social buttons the member does not have are **hidden**; the key comparison is **full page vs. slide-over drawer**.
> **Throw-away branch (suggested):** `feat/team-profile-ui-experiments` (cut from `feat/landing-team-profiles`; never merged as-is — the winning layout is re-implemented cleanly on the real branch).

---

## 1. Fixed Constraints (apply to every variant)
- Google tokens only: Blue `#4285F4` (hover `#1A73E8`), Red `#EA4335`, Yellow `#FBBC04`, Green `#34A853`; neutrals per `docs/rules/03-frontend-standards.md`. No invented hex codes.
- Fonts stay Plus Jakarta Sans (display) + Inter (body).
- `rounded-full` buttons, `rounded-2xl/3xl` cards, 1px borders; light + dark mode.
- Must show: photo, name, role, degree, bio, tech stack, hobbies, extra photos, and whichever of LinkedIn / Instagram / GitHub the member has. A missing social link is **not rendered** (no empty or disabled button).
- React 19 rules, `<Image fill>` parents `relative` with `sizes`, `prefers-reduced-motion` respected.

## 2. Variants to Build

| # | Name | Idea | Strength | Risk |
| :-- | :--- | :--- | :--- | :--- |
| A | **Bento Profile** | Google-style bento grid: big portrait tile, bio tile, tech-stack tile, hobby tile, photo tiles, social tile | Very on-brand, scannable, handles missing sections by reflowing | Many tiles can look busy |
| B | **Spotlight Hero** | Google Blue backdrop with dot grid; green, yellow and red circles of different sizes drifting right → left; tilted portrait with green/yellow frame and an Instagram-style Google-colour timer bar on top; professional portrait first, then slides to 3 more photos every 4 s; no separate gallery section | Strong, lively first impression | Needs 4 good photos per person; motion must be pausable |
| C | **Story Scroll** | Sticky portrait on the left; sections (About → Stack → Hobbies → Gallery) scroll on the right | Feels editorial, great on desktop | Sticky layouts need careful mobile fallback |
| D | **Slide-over Drawer** | Click card → profile slides in from right (Next.js intercepting route) with deep-link fallback page | Keeps context on the team grid, fast | More routing complexity, a11y focus-trap work |
| E | **Flip / Trading Card** | Trading card on the same blue balloon backdrop as B, with Instagram-style stories in a straight (untilted) frame with exactly B's boundary (white border + green/yellow offsets) and size (no name plate or stack/hobby/photo counts on the card): 4 segmented timer bars in Google colours across the top, 4 photos rotating; flip for stack + hobbies; no separate gallery section | Playful, memorable, familiar gesture | Motion/a11y cost; poor for long bios; needs 4 photos per person |
| F | **Polaroid Gallery Focus** | Profile led by a collage of tilted photos with captions, text beside | Shows personality via photos | Depends on 3–4 good photos per person |

### Primary comparison: Full page vs. Slide-over drawer
Every layout A–F (except D, which is drawer-only) should be viewable **both** ways in the mock file so that *layout* and *container* are judged separately:
- **Full page:** profile opens as its own page (`/team/<slug>`), shareable and SEO-friendly.
- **Drawer:** profile slides in from the right over the team grid, with a close button, Esc to close, focus trap and backdrop.

## 3. Shared Micro-Elements to Test in Each
- **Tech-stack chips:** colored by cycling the four Google colors (soft backgrounds `--google-*-soft`) vs. single team accent.
- **Hobby display:** icon + label pills vs. plain list.
- **Quote / fun-fact block:** accent left border.
- **Social buttons:** icon-only circles (current) vs. labelled pills.
- **Motion:** none vs. subtle fade/translate on scroll (disabled under reduced motion).

## 3a. Mock-up Deliverable (HTML, before any real code)
Before building anything in Next.js, an agent produces a **single self-contained HTML mock file** so the designs can be reviewed quickly.

- **Output folder:** [`docs/use-cases/landing-website/mocks/`](./mocks/) — mock files live only here. The mock file now exists (see §3b).
- **File:** `docs/use-cases/landing-website/mocks/team-profile-mockups.html` — one file, inline CSS and JS, no build step, opens by double-click.
- **Contents:**
  - A top navigation / tab bar to switch between designs A–F and between **Full page** and **Drawer** presentation.
  - A sample selector to choose which team member's data is shown (also exercises members with missing socials).
  - A light/dark toggle.
  - A short note per design: idea, strengths, risks (copied from the table above).
  - Each design rendered with real member data and mobile / tablet / desktop width preview buttons.
- **Data:** taken from the repo, not invented. Source: `src/data/team.ts` (name, role, major, bio, socials, team + accent colour). Fields the repo does not have yet (tech stack, hobbies, extra photos, fun fact) are filled with clearly labelled **sample values** (e.g. "Sample") and can be replaced when real data arrives. Photos: use the photo URLs already in `team.ts`; if the HTML must work offline, fall back to the initials avatar.
- **Styling:** the repo tokens only (`--google-blue/red/yellow/green` and the neutrals from `docs/rules/03-frontend-standards.md`; copy the values from `src/app/globals.css`), fonts Plus Jakarta Sans + Inter via Google Fonts link.
- **Behaviour rules:** social buttons render only when the member has that link; team accent colour comes from the member's team; respect `prefers-reduced-motion`.
- **Not part of the product:** the mock file is a throw-away review aid; nothing from it is committed to `src/`.
- **Selection:** you pick a design (and container: page or drawer); the choice is recorded in `01-team-member-profiles/ui-ux.md`.

## 3b. What the Mock File Contains (as built)
File: [`mocks/team-profile-mockups.html`](./mocks/team-profile-mockups.html) — single file, no build step.

| Control | Options |
| :--- | :--- |
| **Screen** | Team page · Profile |
| **Viewport** | Mobile 360 · Tablet 768 · Desktop 1280 |
| **Design** | A Bento · B Spotlight · C Story Scroll · D Slide-over Drawer · E Flip Card · F Polaroid |
| **Container** | Full page · Drawer (D is drawer-only) |
| **Member** | the 15 members from `src/data/team.ts` + 2 stress-test profiles (*Minimal*: no photo/degree/hobbies/gallery, LinkedIn only; *Long*: very long name, role, bio, stack, captions) |
| **Micro-elements** | tech chips (cycle Google colours / team accent), hobbies (pills / list), socials (icons / labelled), team card (classic / photo overlay), picture colour boundary for B and E (green + yellow / off), motion on/off, photos (real / initials only), "Sample" tags on/off |
| **Theme** | light / dark |
| **Scorecard** | the §5 matrix with weighted totals; scores are saved in the browser only (`localStorage`) |

Behaviours already demonstrated: team filter, breadcrumbs, previous/next teammate, drawer with Esc / backdrop / × close, focus trap and focus return, deep-link URL `/team/<slug>` shown in the frame bar, only existing social links rendered, team accent colour per team, `prefers-reduced-motion` honoured. URL parameters can pre-select a state, e.g. `?view=profile&design=C&container=drawer&memberId=tech-lead&vp=mobile&theme=dark`.

Data: name, role, degree, bio, socials, team and photo come from `src/data/team.ts`; tech stack, hobbies, fun fact and gallery captions are **sample values** (tagged "Sample") because the repo has none yet. Gallery photos are drawn placeholders. Photos are hot-linked from the existing Unsplash URLs (initials fallback if offline).

How to finish the review: open the file, walk through A–F in both containers on all three viewports and both themes, score in the Scorecard, then tell the agent the winner (design + container + micro-element choices). That decision is written into `01-team-member-profiles/ui-ux.md` §6.

### Photo behaviour in B and E (as built)
- 4 pictures per person: slide 1 = professional portrait, slides 2–4 = personal/event pictures. Auto-advance every 4 s.
- Controls: pause/play button, tap/click left or right side of the photo, timer-bar segments; both pause on press-and-hold, E also while the card is flipped.
- With reduced motion (or Motion off) nothing auto-plays and circles stay still; manual controls work, and Play is user-initiated.
- A member without extra pictures shows the portrait/initials only, with no slider controls.
- Slides 2–4 are **sample** scene photos reused from the repo data, tagged "Sample".
- B and E have **no gallery section**; the other designs keep theirs.

## 4. How the Comparison Works
0. Review the HTML mock file (§3a/§3b) first; only build the shortlisted designs in Next.js (steps 1–5 may be skipped entirely if one design is an obvious winner).
1. Create dummy data for 3 profiles: *full* (all sections, 4 photos), *minimal* (no gallery/hobbies), *long text* (stress test).
2. Implement each variant as its own component under `src/components/team/experiments/` (`ProfileBento.tsx`, `ProfileSpotlight.tsx`, …).
3. Dev-only switcher on `/team/[slug]?layout=bento|spotlight|story|drawer|flip|polaroid` (guarded by `process.env.NODE_ENV !== "production"`).
4. Screenshot each variant × (mobile 360px, tablet 768px, desktop 1280px) × (light, dark).
5. Score with the matrix below, then agree on one (or a hybrid, e.g. Spotlight header + Bento body).

## 5. Scoring Matrix (1–5)

| Criterion | Weight | A | B | C | D | E | F |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Brand fit (Google look) | 3 | | | | | | |
| Works with missing data | 3 | | | | | | |
| Mobile quality | 3 | | | | | | |
| Accessibility effort | 2 | | | | | | |
| Performance (CLS, image weight) | 2 | | | | | | |
| Implementation / maintenance cost | 2 | | | | | | |
| "Wow" / personality | 1 | | | | | | |

## 6. Exit Criteria
- A winner is chosen and recorded in `01-team-member-profiles/ui-ux.md` (replace the baseline layout section).
- Experiments branch is deleted (or kept unmerged); only the chosen layout is ported.
- `npm run lint && npm run build` pass on the real branch.

## 7. Prerequisite
Realistic sample photos for the test profiles (use permission-cleared images or neutral placeholders; never real members' photos without consent).
