# [Example / Template] Technical Specification: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the technical architecture, component breakdown, schemas, and verification plan here before creating files or modifying code.

---

## 1. Technical Architecture & File Tree

```text
src/components/home/
└── EventCountdownBanner.tsx           # Client component mounted inside Hero

src/services/
└── events.ts                          # Reads getUpcomingEvents()

src/lib/
└── utils.ts                           # Uses calculateTimeRemaining(targetDate)
```

---

## 2. Data Contracts & Schemas

```typescript
export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  isExpired: boolean;
}
```

---

## 3. Implementation Rules & Constraints
1. **Never Develop on `main` Branch:** Must be developed on an isolated branch (`feat/countdown-banner`).
2. **Decoupled Architecture:** Must import `getUpcomingEvents` from `src/services/events.ts`. No raw database connections.
3. **Deterministic Timestamps:** Must use `formatBerlinDateTime()` to prevent timezone differences across client machines.

---

## 4. Verification & Audit Plan
Before opening a Pull Request, the agent or developer MUST run:
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code MUST be 0.
