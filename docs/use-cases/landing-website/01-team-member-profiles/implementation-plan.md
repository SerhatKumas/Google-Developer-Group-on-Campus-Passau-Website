# Implementation Plan: Team & Profile Pages (Finalized UI)

> **Finalized look:** design **E (Flip / Trading Card)** · picture colour boundary **Off** · container **Full page** (`/team/[slug]`).
> **Visual reference:** [`../mocks/team-profile-mockups.html`](../mocks/team-profile-mockups.html). Open with `?view=profile&design=E&container=page&boundary=off`.
> **Branch:** `feat/landing-team-profiles`. Per the team workflow, code starts only **after the spec PR is approved**.
> **Prototype note (2026-12-08):** this plan was carried out before approval (commit `1c93f92`, to be kept on branch `blat`). Differences and open gaps are listed in [`spec.md`](./spec.md) §5 and §6.
> **Decisions (2026-12-08), replacing Q4, Q5 and any text below about optional socials or members without a portrait:** LinkedIn, Instagram, portrait and study programme are mandatory; German server output is deferred.
> **Routing (2026-12-11):** replaces any `dynamicParams = false` or build-time slug list below; see `spec.md` §3b and K14–K19.

---

## 1. What Gets Built

### Profile page `/team/[slug]` (top to bottom)
1. Existing site `Navbar`.
2. Breadcrumb: `Team / <Team name> / <Member name>`.
3. **Blue hero**: Google Blue background, white dot grid, rounded bottom corners, 18 red/yellow/green balloons of different sizes drifting right → left.
   - **Left: flip card** (4:5, max 360px wide, straight, 6px white edge, soft shadow, **no** green/yellow boundary, no name plate, no counts).
     - Front: up to 4 photos (portrait first), cross-fade every 4 s, Google-colour story bar, "Lead" badge, member number `#01`, photo caption, pause/play button.
     - Back: tech stack chips (cycling the four Google colours), hobby pills, fun fact. Scrolls if long.
     - "Flip card" / "Show front" button below.
   - **Right: details**: Lead badge, team chip, name, role badge, degree, existing social buttons only, "Full profile" bio.
4. Previous / Back to team / Next navigation (within the member's own team, no wrap-around).
5. Existing `Footer`.

Below 760px the card sits above the details (card width `min(80%, 340px)`).

### Team page `/team`
Matches the mock's team screen: hero with computed counts, sticky team filter, cards grouped by team, "classic" card (photo/initials, Lead badge, name, role, degree, short bio, existing socials, one "View profile" link).

### Not shipped from the mock
Workbench controls, scorecard, designs A–D and F, drawer, green/yellow boundary, "Sample" tags, sample stack/hobby/fact/photo data, stress-test profiles, the reduced-motion hint text.

---

## 2. Confirm Before Coding

| # | Question | Proposed default |
| :-- | :--- | :--- |
| Q1 | White text on `#4285F4` is about 3.6:1, below WCAG AA (4.5:1) for the bio and other small text, and balloons pass behind it. | Use `--google-blue-hover` `#1A73E8` (about 4.5:1) for the hero and keep large balloons out of the text column. Alternative: keep `#4285F4` and put a light panel behind the text. |
| Q2 | Other micro-elements were not mentioned. | Mock defaults: 4-colour chips, icon pills, icon social buttons, classic team card, motion on. |
| Q3 | Is the `/team` redesign included, or only the profile page? | Included (Phase 4). |
| Q4 | Optional socials conflict with `CLAUDE.md` rule 6 and rule 03 §4. | **Decided:** keep the rule; both links mandatory. |
| Q5 | What appears for members who have not sent extra photos or profile text? | **Decided:** portrait only, no story bar; empty sections hidden. No portrait means not published. |

---

## 3. Steps

### Phase 0: Spec approval (no code)
1. Record the decision in `ui-ux.md` §6 (done) and settle Q1–Q5.
2. `npm run audit:use-cases`.
3. Commit and open the **spec-only PR** (only with your permission). Wait for approval or feedback.

### Phase 1: Content intake (start now, runs in parallel)
Per member: name, role (EN/DE), degree (EN/DE), short and long bio (EN/DE), tech stack (≤12), hobbies with emoji, fun fact, LinkedIn and Instagram (mandatory), GitHub (if any), **1 professional portrait + up to 3 pictures** with captions (EN/DE), written consent.
Photo spec: 4:5, at least 800×1000, JPG/WebP, about 200 KB or less. Real photos go into the chapter database, never into Git; only synthetic images are committed to `public/images/team/_synthetic/`.

### Phase 2: Data and services
| File | Change |
| :--- | :--- |
| `src/types/index.ts` | Add `Localized`, `TeamMemberProfile`, `slug`, optional `profile`; `role`/`major` become `Localized`; `linkedin` and `instagram` required, `github` and `website` optional. Extra photos: `gallery` max **3**. |
| `src/data/team.ts` | Slugs and converted fields for **synthetic sample members only**; real members are loaded into the database. |
| `src/services/index.ts` | Add `getTeamMemberBySlug`, `getTeamMemberSlugs`, `getAdjacentMembers`, member number. Read members from the database with bounded server-side caching and on-demand purge; validate records with `zod` and do not publish invalid ones. |
| `MemberCard.tsx`, `TeamView.tsx` | Update for the new types **in the same commit** so the build stays green. Always render LinkedIn and Instagram; others only if present. |

Check: `npm run lint && npm run build`.

### Phase 3: Profile page
```text
src/app/team/[slug]/page.tsx          server: generateStaticParams returns [], dynamicParams true, revalidate 60, generateMetadata, notFound for unknown or withdrawn slugs (spec §3b)
src/components/team/profile/
├── ProfileView.tsx                   client: useLanguage, breadcrumb, hero layout, details
├── Balloons.tsx                      fixed list of 18 {size, top, left, colour, duration}
├── FlipCard.tsx                      client: flip state, front/back faces
├── StoryPhotos.tsx                   client: slides, story bar, tap zones, pause/play
├── ProfileNav.tsx                    previous / back / next
└── (styles live in src/app/globals.css, `tp-` classes; CSS modules do not build with this config)
```
1. **CSS first:** `next.config.ts` runs every `*.css` file through the Tailwind loader. Confirm a CSS module builds; if not, put the rules in `globals.css`. Use existing tokens; add `--paper`/`--ink` for the fixed white and `#202124`. No new hex values.
2. **Route:** follow the pattern in `src/app/events/[slug]/page.tsx`. Resolve everything through services.
3. **Hero and balloons:** CSS-only animation (`translateX(calc(-100cqi - size))` on a size container). Values are fixed, not random, to avoid hydration mismatches.
4. **Card:** `aspect-ratio: 4/5`, `border: 6px solid`, radius 28px, large soft shadow; flip with `rotateY(180deg)`; set `inert` and `aria-hidden` on the hidden face.
5. **Photos:** `next/image` with `fill`, a `relative` parent, `sizes="(min-width: 760px) 360px, 80vw"`, `priority` on the portrait only; initials fallback on error.
6. **Slideshow behaviour** (from the mock):

   | Behaviour | Rule |
   | :--- | :--- |
   | Timing | 4 s per photo, loops |
   | Story bar | one segment per photo, colours blue → red → yellow → green, light tint when unfilled; click to jump |
   | Tap zones | left 35% previous, right 65% next; press and hold pauses |
   | Pause | pause/play button; also paused while flipped |
   | Reduced motion | no autoplay, still balloons, instant flip; Play stays available |
   | One photo | no bar, zones or button |

   React 19: drive the timer with `requestAnimationFrame` (state updates only inside the callback), read `prefers-reduced-motion` with `useSyncExternalStore`, and give the component `key={slug}` so it resets per member.
7. **Accessibility:** story segments and buttons have translated labels, touch targets of at least 24px, visible focus.

### Phase 4: Team page
- `team/page.tsx` + `TeamView.tsx`: hero, computed counts, sticky filter, grouped grid.
- `MemberCard.tsx`: link to `/team/<slug>` with one stretched "View profile" link; social links sit above it, not nested.
- Filter in the URL (`/team?team=<slug>`) so the breadcrumb can return to it; wrap `useSearchParams` in `<Suspense>` to keep static rendering.

### Phase 5: i18n, SEO, rules
- New `team.*` keys in `i18n/types.ts`, `en.ts`, `de.ts` (Lead, Flip card, Show front, Full profile, Tech stack, Hobbies, Fun fact, Previous, Next, Back to team, photo controls, member/members).
- Locale is client-side, so static HTML and metadata are English; German applies after load.
- `src/app/sitemap.ts`: add one URL per member.

### Phase 6: Verification
```bash
npm run audit && npm run lint && npm run build
```
Manual (`npm run dev`), compared side by side with the mock:
- [ ] 360 / 768 / 1280px, light and dark, EN and DE; no horizontal scroll
- [ ] Card is 360×450 on desktop; no green/yellow boundary
- [ ] Autoplay, pause, tap zones, hold, segment jump, flip, keyboard only
- [ ] Reduced motion on
- [ ] Member with no extra photos, no profile text, one social link; very long name and bio
- [ ] Unknown slug gives 404; previous/next and breadcrumb work
- [ ] No hydration warnings; balloons animate smoothly on a phone

---

## 4. Suggested Commits (after spec approval)
1. `feat(team): extend member data model and services`
2. `feat(team): add member profile page with flip card`
3. `feat(team): redesign team page with profile links`
4. `feat(team): add profile translations and sitemap entries`

## 5. Risks
| Risk | Mitigation |
| :--- | :--- |
| Member content arrives late | Page works with portrait or initials and hidden sections |
| Placeholder or unconsented people go live | The database holds only verified, consented members; `team.ts` holds synthetic data only |
| Contrast and constant motion | Q1; reduced-motion rules; pause button. A pause control for the balloons may be needed to meet WCAG 2.2.2 |
| Heavy photos on mobile | `sizes`, size limit, only the portrait is prioritised |
