# [Example / Template] Data Model & Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the database models, relations, Zod schemas, and mock fixtures for Community Dashboard features here.

---

## 1. Entity Definitions & Database Models

```typescript
export type CheckInStatus = "REGISTERED" | "ATTENDED" | "NO_SHOW" | "CANCELLED";

export interface AttendanceRecord {
  id: string;
  memberId: string;
  eventId: string;
  status: CheckInStatus;
  checkInTimestamp?: string;
  verifiedByUserId?: string;
  notes?: string;
}

export interface AttendanceSummary {
  memberId: string;
  totalEventsAttended: number;
  totalHours: number;
  records: AttendanceRecord[];
}
```

---

## 2. Validation Schemas (Zod)

```typescript
import { z } from "zod";

export const AttendanceRecordSchema = z.object({
  id: z.string().uuid(),
  memberId: z.string().min(1),
  eventId: z.string().min(1),
  status: z.enum(["REGISTERED", "ATTENDED", "NO_SHOW", "CANCELLED"]),
  checkInTimestamp: z.string().datetime().optional(),
  verifiedByUserId: z.string().optional(),
  notes: z.string().max(300).optional()
});

export const CheckInActionInputSchema = z.object({
  ticketToken: z.string().min(6).max(64),
  eventId: z.string().min(1),
  scannerLeadId: z.string().min(1)
});

export type AttendanceRecordDto = z.infer<typeof AttendanceRecordSchema>;
export type CheckInActionInput = z.infer<typeof CheckInActionInputSchema>;
```

---

## 3. Mock Data Fixtures

```json
[
  {
    "id": "att-98124-uuid",
    "memberId": "mem-01",
    "eventId": "event-gemini-championship",
    "status": "ATTENDED",
    "checkInTimestamp": "2026-10-20T17:05:00+02:00",
    "verifiedByUserId": "lead-serhat-kumas",
    "notes": "Verified at venue desk"
  }
]
```
