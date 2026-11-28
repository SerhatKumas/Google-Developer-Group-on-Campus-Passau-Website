# [Example / Template] Technical Specification: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the technical architecture, component breakdown, schemas, and verification plan here before creating files or modifying code.

---

## 1. Technical Architecture & File Tree

```text
src/app/dashboard/history/
└── page.tsx                          # Server Component (fetches attendance)

src/components/dashboard/
├── AttendanceList.tsx                # Client leaf component
└── AttendanceCard.tsx                # Event history card item

src/services/
└── dashboard.ts                      # Function: getMemberAttendanceHistory(memberId)
```

---

## 2. Data Contracts & Zod Schemas

```typescript
import { z } from "zod";

export const AttendanceRecordSchema = z.object({
  id: z.string().uuid(),
  eventId: z.string(),
  eventTitle: z.string(),
  date: z.string(),
  hours: z.number().positive(),
  verifiedBy: z.string()
});

export type AttendanceRecord = z.infer<typeof AttendanceRecordSchema>;
```

---

## 3. Implementation Rules & Constraints
1. **Never Develop on `main` Branch:** Must be developed on an isolated branch (`feat/member-attendance-history`).
2. **Decoupled Architecture:** Must route through `src/services/dashboard.ts`.
3. **Deterministic Timestamps:** Must format dates using `formatBerlinDateTime()`.

---

## 4. Verification & Audit Plan
Before submitting for review, the agent or developer MUST run:
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code MUST be 0.
