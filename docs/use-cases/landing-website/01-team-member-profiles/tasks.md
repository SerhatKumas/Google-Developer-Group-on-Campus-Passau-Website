# Task Checklist: Team Member Profiles

> Implementation boxes stay unchecked: the prototype (commit `1c93f92`, to be kept on `blat`) is not part of the spec PR and is not approved.

## Phase 0 — Content intake (start now, longest lead time)
- [ ] Get the team list: number of teams, number of members per team, who leads
- [ ] Send each member the intake form: mandatory name, role EN/DE, study programme EN/DE, portrait, LinkedIn, Instagram and consent; optional bios, tech stack, hobbies, GitHub, extra photos
- [ ] Photo spec: portrait 4:5, ≥ 800×1000, plus up to 3 extra photos with EN/DE captions; written consent to publish
- [ ] Track responses in a checklist; chase missing members
- [ ] Leave out anyone missing a mandatory item; never guess a link
- [ ] Reviewer confirms the owner (proposed: GDG on Campus Lead) and backup (proposed: Technical Lead) for member data and photos
- [ ] Name who handles withdrawal requests and keeps the consent records

## Phase 1 — Specification
- [x] Branch `feat/landing-team-profiles`
- [x] HTML mock-ups and design choice (E, full page, boundary off)
- [x] Build plan: `implementation-plan.md`
- [x] Align spec files with the prototype (2026-12-08)
- [x] Social links mandatory; German server output deferred (2026-12-08)
- [x] Data strategy: database with server-side bounded cache; no real photos in Git (2026-12-10)
- [ ] Reviewer decides: hero colour, back-to-team behaviour, dropped fields
- [ ] `npm run audit:use-cases`
- [ ] Spec-only PR with description filled in; wait for approval / feedback

## Phase 2 — Restore and data (after approval)
- [ ] Restore team code (`spec.md` §7), leaving site-wide translations to use case `02`
- [ ] Chapter owner loads verified, consented members and photos into the database (outside Git)
- [ ] Build the service-layer read path with bounded caching and on-demand purge; validate records on load
- [ ] One shared, tagged cache entry (tag `team`, 60 s) read by `/team`, profile pages, sitemap and event pages
- [ ] Profile route: `generateStaticParams` returns `[]`, `dynamicParams` true, `revalidate = 60` (K14)
- [ ] Sitemap with `revalidate = 60` (K15)
- [ ] Service throws on data errors; remove the mock fallback in production (K16)
- [ ] `POST /api/revalidate` with secret, rate limit and tests (K17)
- [ ] Event pages follow the same policy (K18)
- [ ] `images.remotePatterns` for the photo host and an explicit low `minimumCacheTTL` (K19)
- [ ] `team.ts` keeps synthetic samples only
- [ ] Generate synthetic portraits for development in `public/images/team/_synthetic/`
- [x] Rule update for real member photos (rules 03 and 05, AGENTS.md) made in the spec PR; needs CODEOWNERS approval
- [ ] Delete `team.preview.ts` once real content exists

## Phase 3 — Fix known gaps (`spec.md` §6)
- [ ] K2 visible card focus
- [ ] K3/K4 card slideshow state
- [ ] K5 hero contrast
- [ ] K6 pause control for circles
- [ ] K7 keep team on the way back
- [ ] K8 server-rendered member cards
- [ ] K9 German skip link
- [ ] K12 enforce mandatory fields
- [ ] K10 flip button semantics
- [ ] Remove unused `profile.module.css`

## Phase 4 — Verification
- [ ] `npm run audit && npm run lint && npm run build`
- [ ] Manual cases in `test-plan.md` with evidence
- [ ] Production-mode publish/withdraw test (TC-31) passes, and fails when `dynamicParams = false` is put back
- [ ] Ask for permission before any commit/push
