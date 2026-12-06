# Task Checklist: Team Member Profiles

## Phase 0 — Content intake (start now, longest lead time)
- [ ] Get the team list: number of teams, number of members per team, who leads
- [ ] Send each member the intake form (name, role EN/DE, degree EN/DE, short + long bio, tech stack, hobbies, LinkedIn, Instagram, GitHub, photos, consent)
- [ ] Photo spec: portrait ≥ 800×800, plus 0–4 extra photos; written consent to publish
- [ ] Track responses in a checklist; chase missing members

## Phase 1 — Specification
- [x] Branch `feat/landing-team-profiles`
- [ ] Complete spec files (this folder)
- [x] HTML mock-ups built: `../mocks/team-profile-mockups.html` (plan: `../profile-ui-experiments-plan.md`)
- [x] Review the mock-ups and record the choice in `ui-ux.md` §6 (E, full page, boundary off)
- [x] Build plan written: `implementation-plan.md` (supersedes Phases 2–4 below where they differ)
- [ ] Answer `implementation-plan.md` Q1–Q5
- [ ] Propose rule 03 / CLAUDE.md rule 6 / `audit:team` change for optional social links
- [ ] `npm run audit:use-cases`
- [ ] Open spec-only PR, wait for approval / feedback

## Phase 2 — Data & services (after approval)
- [ ] Extend types; add Zod schema
- [ ] Replace placeholders in `src/data/team.ts` with real members
- [ ] Add photos in `public/images/team/<slug>/`
- [ ] Add service functions; derive counts

## Phase 3 — UI
- [ ] Update `MemberCard` (View profile, 2-line description, translated Lead badge)
- [ ] Build `/team/[slug]` and profile components
- [ ] Translate `TeamView` and `team/page.tsx`

## Phase 4 — Verification
- [ ] `npm run audit:i18n`, `npm run audit`, `npm run lint`, `npm run build`
- [ ] Manual QA matrix from `test-plan.md`
- [ ] Ask for permission before any commit/push
