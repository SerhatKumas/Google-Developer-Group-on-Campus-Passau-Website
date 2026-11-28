# [Example / Template] Engineering Task Checklist: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail step-by-step engineering tasks to execute for this dashboard feature.

---

## Phase 1: Branch & Specification
- [ ] Create and switch to scoped branch (`git checkout -b feat/dashboard-attendance-history`)
- [ ] Create use case folder `docs/use-cases/community-dashboard/<feature-slug>/`
- [ ] Complete all 8 specification files
- [ ] Run `npm run audit:use-cases`

## Phase 2: Data Models & Service Layer
- [ ] Add attendance schemas to `src/services/types.ts`
- [ ] Implement `getMemberAttendanceHistory()` in `src/services/dashboard.ts`
- [ ] Decouple service methods from any direct database client imports

## Phase 3: Route Handlers & RBAC Guards
- [ ] Create `src/app/api/dashboard/attendance/route.ts`
- [ ] Add session authentication check
- [ ] Add role check (`CORE_TEAM` or `LEAD`) for verification endpoints

## Phase 4: UI Development & Design Tokens
- [ ] Build `AttendanceSummaryStats.tsx`
- [ ] Build `AttendanceTable.tsx`
- [ ] Style using Google design tokens (`--google-green` for verified status, `--google-blue` for CTAs)
- [ ] Follow React 19 safety (no sync `setState` in `useEffect`)

## Phase 5: Verification & Review
- [ ] Run `npm run audit:use-cases`
- [ ] Run `npm run audit && npm run lint && npm run build` (exit code 0)
- [ ] Submit PR with Conventional Commit title
