# Task Checklist: Team Member Profiles

> Implementation boxes stay unchecked: the prototype (commit `1c93f92`, to be kept on `blat`) is not part of the spec PR and is not approved.

## Phase 0 — Content intake (start now, longest lead time)
- [ ] Get the team list: number of teams, number of members per team, who leads
- [ ] Send each member the intake form: mandatory name, role EN/DE, study programme EN/DE, portrait, LinkedIn, Instagram and consent; optional bios, tech stack, hobbies, GitHub, extra photos
- [ ] Photo spec: portrait 4:5, ≥ 800×1000, plus up to 3 extra photos with EN/DE captions; written consent to publish
- [ ] Track responses in a checklist; chase missing members
- [ ] Leave out anyone missing a mandatory item; never guess a link
- [ ] Name who handles withdrawal requests and keeps the consent records

## Phase 1 — Specification
- [x] Branch `feat/landing-team-profiles`
- [x] HTML mock-ups and design choice (E, full page, boundary off)
- [x] Build plan: `implementation-plan.md`
- [x] Align spec files with the prototype (2026-12-08)
- [x] Social links mandatory; German server output deferred (2026-12-08)
- [ ] Reviewer decides: hero colour, back-to-team behaviour, dropped fields, photos in Git history
- [ ] `npm run audit:use-cases`
- [ ] Spec-only PR with description filled in; wait for approval / feedback

## Phase 2 — Restore and data (after approval)
- [ ] Restore team code (`spec.md` §7), leaving site-wide translations to use case `02`
- [ ] Replace placeholders in `src/data/team.ts` with verified, consented members
- [ ] Add photos in `public/images/team/<slug>/`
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
- [ ] Ask for permission before any commit/push
