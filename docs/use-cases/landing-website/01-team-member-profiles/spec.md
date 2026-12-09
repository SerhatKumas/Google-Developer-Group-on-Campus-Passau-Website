# Technical Specification: Team Member Profiles

> Updated 2026-12-08 to match the prototype (commit `1c93f92`, to be kept on branch `blat`).

## 1. Architecture & File Tree
```text
src/app/team/
├── page.tsx                    # server: hero + <Suspense> around the filtered view
└── [slug]/page.tsx             # server: static params, metadata, notFound, dynamicParams = false
src/app/sitemap.ts              # + one URL per member

src/components/team/
├── TeamHeroText.tsx            # translated hero copy
├── FilteredTeamView.tsx        # reads/writes ?team=<slug>
├── TeamView.tsx                # executive tier, chip bar, team sections, join CTA
├── CardPhotos.tsx              # card photo + hover/focus slideshow
├── MemberBadges.tsx            # LeadBadge, RoleBadge, Degree
├── PoppableBalloons.tsx        # drifting, clickable circles (team + profile variants)
├── Reveal.tsx                  # fade in on scroll (IntersectionObserver)
└── profile/
    ├── ProfileView.tsx         # breadcrumb, hero, details
    ├── FlipCard.tsx            # front: photos; back: stack, hobbies, fun fact
    ├── StoryPhotos.tsx         # profile slideshow
    ├── ProfileSocials.tsx
    ├── ProfileNav.tsx          # previous | back to team | next
    ├── SectionHeading.tsx
    └── Balloons.tsx            # circle positions used by PoppableBalloons

src/components/cards/MemberCard.tsx
src/data/team.ts                # synthetic sample members for development and tests only (never real people)
src/data/team.preview.ts        # invented sample extras, development only
src/services/index.ts           # team queries
src/services/teamSchema.ts      # Zod validation, runs on import
src/lib/team.ts                 # localize(), fill()
src/lib/utils.ts                # getInitials()
src/types/index.ts              # Localized, TeamMemberProfile, MemberPhoto
src/i18n/types.ts, translations/{en,de}.ts   # team.* keys
src/i18n/pages/{types,en,de}.ts              # teamPage.* and common.member(s)
src/app/globals.css             # tp-* (profile), team-* and tc-* (team page) styles
public/images/team/_synthetic/ # generated placeholder portraits; no real member photos
```

## 2. Implementation Rules
1. Branch: `feat/landing-team-profiles`. The spec PR contains no `src/` changes; implementation follows on the same branch after approval.
2. Server components by default. Client components are used wherever the selected language, interaction or browser APIs are needed.
3. All data through `src/services/`. Member text is stored as `{ en, de }` and resolved with `localize()`.
4. Colors from tokens; each team keeps its accent (Blue / Blue / Red / Yellow / Green per `team.ts`).
5. Only design E (flip card), full page. Visual reference: `../mocks/team-profile-mockups.html`.
6. `team.preview.ts` is active only when `NODE_ENV !== "production"` and `TEAM_PREVIEW_DATA !== "0"`. Real member content always wins. Delete the file once real content exists.

## 3. Behaviour Notes
| Area | Behaviour |
| :--- | :--- |
| Card slideshow | Extra images load after the first activation; broken images are skipped; progress bar hidden under reduced motion, so no autoplay |
| Profile slideshow | Timer uses `requestAnimationFrame`; reduced motion starts paused, Play stays available; state resets per member |
| Flip card | Hidden face is `inert` and `aria-hidden` |
| Member number | `#NN` is the position in the full team-page order, not within the team |
| Circles | Decorative (`aria-hidden`), mouse/touch only; still under reduced motion |
| Language | Chosen in the browser and stored locally; `<html lang>` updates after load |

## 3a. Companion Documents
- UI options + review process: `../profile-ui-experiments-plan.md`
- Clickable prototype: `../mocks/team-profile-mockups.html` (review aid, not shipped)
- Content findings (T1–T8): `../content-audit-report.md`

## 4. Decisions
- **Fonts / colours (decided):** current repo fonts and Google tokens.
- **Design and container (decided 2026-12-06):** design E, full page, picture colour boundary off. No drawer.
- **Previous / next:** within the member's team, no wrap-around.
- **Social links (decided 2026-12-08):** LinkedIn and Instagram are mandatory, following the existing member-card rule. No rule, checklist or audit changes. GitHub and website are optional.
- **Language (decided 2026-12-08):** one locale source for use cases `01` and `02`: the visitor's choice in the browser. German server output is deferred to a later `/de` routes use case.
- **Data strategy (decided 2026-12-10):** Published member profile data and photos are held in the chapter's database, never in Git. The site loads them once through the service layer (`src/services/`), caches the result on the server for a short, bounded time, and renders from that cache. The data rarely changes, so reads are rare. Git holds only synthetic sample data for development and tests. Database design and hosting are decided at implementation.
- **Photo ownership (proposed):** the GDG on Campus Lead owns member data and photos; the Technical Lead is the backup. Names to be approved by the reviewer.
- **Rules (updated in this PR):** `docs/rules/03-frontend-standards.md` §3, `docs/agents/AGENTS.md` §4.3 and `docs/rules/05-database-and-cms.md` §3 now say that real photos and personal data stay out of Git and `public/`, and that only synthetic placeholders are committed. Approval of this PR by CODEOWNERS approves the rule change.
- **Hero colour (proposed):** `#1A73E8` for contrast.
- **Back to team (proposed):** keep the team in the URL.

## 5. Differences from the Original Spec
| Original | Prototype |
| :--- | :--- |
| `ProfileHero`, `ProfileSections` | Replaced by the `profile/` components above |
| `profile.module.css` | Styles are in `globals.css`; a leftover, unused `profile.module.css` exists and should be dropped |
| Fields `headline`, `quote`, `joinedYear` | Not built, proposed to drop |
| Gallery up to 4, `alt` required | Up to 3 extra photos, `alt` optional (falls back to caption) |
| Separate gallery section | Photos are shown only in the slideshow |
| Not specified | Card slideshow, poppable circles, scroll reveal, jump navigation, preview data |

## 6. Known Gaps (fix before release)
| ID | Gap | Where | Requirement |
| :-- | :--- | :--- | :--- |
| K1 | 14 of 15 members are placeholders (already on `main`); the lead's photo is stock. The prototype adds profile pages and sitemap entries for them | `data/team.ts` | NFR-09 |
| K2 | Card profile link has no visible keyboard focus | `MemberCard.tsx` | NFR-06 |
| K3 | State updated during render | `CardPhotos.tsx` | NFR-03 |
| K4 | Hover and focus share one flag; touch focus may start the slideshow (verify) | `MemberCard.tsx` | FR-09 |
| K5 | White on `#4285F4` about 3.6:1 | `globals.css` `.tp-hero` | NFR-07 |
| K6 | Drifting circles cannot be paused | `PoppableBalloons.tsx` | NFR-08 |
| K7 | Breadcrumb and "Back to team" lose the team | `ProfileView.tsx`, `ProfileNav.tsx` | FR-04 |
| K8 | `/team` server HTML has no member cards (likely the empty `Suspense` fallback) | `app/team/page.tsx` | NFR-10 |
| K9 | Skip link is English | `app/layout.tsx` | FR-06 |
| K10 | Flip button combines `aria-pressed` with a changing label | `FlipCard.tsx` | NFR-06 |
| K11 | No test runner; stress fixtures exist only in the HTML mock | repo | test plan |
| K12 | Social links, study programme and portrait are optional in types and schema; nothing enforces publishability | `types/index.ts`, `services/teamSchema.ts` | FR-14 |
| K13 | Prototype reads members from `team.ts` in Git; the database read path, bounded cache and on-demand purge are not built | `services/index.ts` | NFR-11 |

## 7. Restoring the Prototype after Approval
`git merge blat` will **not** restore code that was removed with a later commit on this branch. Apply the source changes instead, then resolve conflicts:
```bash
git diff 767a325 1c93f92 -- src | git apply --3way
```
This diff also contains the site-wide translation work of use case [`02`](../02-content-audit-remediation/). Keep only the team parts in this feature's PR (see `02` `tasks.md`).

## 8. Removal Procedure (consent withdrawn)
1. The data owner deletes the member's record and photos from the database, and any event speaker entry naming them.
2. Purge the server cache on demand, and the CDN and image-optimizer caches for the member's URLs, including resized variants.
3. Run test cases TC-22 to TC-25 and record the date of the request and of the check.

Real member data and photos are never in Git, so repository history holds nothing to remove. Consent records are kept by the chapter outside the repository.

## 9. Verification
```bash
npm run audit:use-cases
npm run audit && npm run lint && npm run build
```
Exit code must be 0.
