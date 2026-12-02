# Technical Specification: Team Member Profiles

## 1. Architecture & File Tree
```text
src/app/team/
├── page.tsx                      # existing — counts from data, i18n headings
└── [slug]/page.tsx               # NEW — SSG profile page (server component)

src/components/team/
├── TeamView.tsx                  # existing — translated, passes slug links
├── ProfileHero.tsx               # NEW — layout chosen after UI experiments
├── ProfileSections.tsx           # NEW — tech stack, hobbies, gallery, fun fact
└── ProfileNav.tsx                # NEW — prev/next teammate

src/components/cards/MemberCard.tsx   # add "View profile" + 2-line description

src/data/team.ts                  # real members (replaces placeholders)
src/services/index.ts             # + getTeamMemberBySlug, getAdjacentMembers
src/types/index.ts                # extend TeamMember (see data-model.md)
src/i18n/translations/{en,de}.ts  # + team.* keys
public/images/team/<slug>/        # photos
```

If the **drawer** container is chosen, add a parallel intercepting route so `/team/<slug>` opens as a drawer over `/team` on in-app navigation and as a full page on direct load / refresh:
```text
src/app/team/@modal/(.)[slug]/page.tsx   # drawer (intercepted)
src/app/team/@modal/default.tsx          # null
src/app/team/layout.tsx                  # renders {children}{modal}
```
Reference implementation of both behaviours (visual only): `../mocks/team-profile-mockups.html`.

## 2. Implementation Rules
1. Branch: `feat/landing-team-profiles`; spec PR first, implementation on the same branch after approval.
2. Server components by default; client only for filter tabs, lightbox/gallery interactions.
3. All data through `src/services/`. Member text stored as `{ en, de }` objects, resolved by locale helper.
4. Colors from tokens; each team keeps its accent (Blue / Blue / Red / Yellow / Green per `team.ts`).
5. Profile layout is implemented behind one component (`ProfileHero`) so the experimental layouts in `../profile-ui-experiments-plan.md` can be swapped.

## 2a. Companion Documents
- UI options + review process: `../profile-ui-experiments-plan.md`
- Clickable prototype of all designs: `../mocks/team-profile-mockups.html` (throw-away review aid, not shipped)
- Content findings that this use case resolves (T1–T8): `../content-audit-report.md`

## 3. Decisions
- **Fonts / colours (decided):** current repo fonts and Google tokens from the docs.
- **Social links (decided):** a link the member does not have is not shown. This **conflicts with** `docs/rules/03-frontend-standards.md` §4 (LinkedIn + Instagram MUST be present), CLAUDE.md rule 6 and the `audit:team` module → this PR must propose updating those rules and the audit; reviewers (CODEOWNERS) need to approve that change.
- **Container (pending):** full page (`/team/[slug]`) vs slide-over drawer (intercepting route) — to be decided after reviewing the HTML mock-ups (`../profile-ui-experiments-plan.md` §3a). The data model and services are identical for both.

## 3a. Open Questions
- Language switching: current `<html lang="en">` is fixed; fix as part of this work or a separate `fix/` PR?

## 4. Verification
```bash
npm run audit:use-cases
npm run audit && npm run lint && npm run build
```
Exit code must be 0.
