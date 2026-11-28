# [Example / Template] Engineering Task Checklist: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail step-by-step engineering tasks to execute for this feature.

---

## Phase 1: Branch & Specification
- [ ] Create and switch to scoped branch (`git checkout -b feat/event-countdown-banner`)
- [ ] Create use case folder `docs/use-cases/landing-website/<feature-slug>/`
- [ ] Complete all 8 specification files
- [ ] Run `npm run audit:use-cases`

## Phase 2: Service Layer & Utilities
- [ ] Add `getNextFlagshipEvent()` method in `src/services/events.ts`
- [ ] Implement `calculateTimeRemaining()` utility in `src/lib/utils.ts`
- [ ] Write unit test verifying timezone calculation

## Phase 3: UI Component Development
- [ ] Create `EventCountdownBanner.tsx`
- [ ] Implement tick interval using safe React 19 callback patterns (no sync `setState` in `useEffect`)
- [ ] Add Google design tokens and responsive classes
- [ ] Mount component inside `src/components/home/Hero.tsx`

## Phase 4: Localization & Accessibility
- [ ] Add i18n keys to `src/locales/en.json` and `src/locales/de.json`
- [ ] Run `npm run audit:i18n` (ensure 100% key parity)
- [ ] Verify accessibility labels and keyboard tab order

## Phase 5: Verification & Review
- [ ] Run `npm run audit:use-cases`
- [ ] Run `npm run audit && npm run lint && npm run build` (exit code 0)
- [ ] Submit PR with Conventional Commit message
