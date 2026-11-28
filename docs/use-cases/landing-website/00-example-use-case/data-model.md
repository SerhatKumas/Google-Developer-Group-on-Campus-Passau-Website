# [Example / Template] Data Model & Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the data contracts, state interfaces, and mock fixtures for Landing Website features here.

---

## 1. Entity Definitions & TypeScript Interfaces

```typescript
export interface CountdownEventSummary {
  id: string;
  slug: string;
  title: string;
  startDateIso: string;
  location: string;
  category: "workshop" | "hackathon" | "talk" | "social";
  rsvpUrl: string;
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}
```

---

## 2. Validation Schemas (Zod)

```typescript
import { z } from "zod";

export const CountdownBannerConfigSchema = z.object({
  targetEventSlug: z.string().optional(),
  bannerVisible: z.boolean().default(true),
  ctaTextEn: z.string().default("Register Now"),
  ctaTextDe: z.string().default("Jetzt Anmelden")
});

export type CountdownBannerConfig = z.infer<typeof CountdownBannerConfigSchema>;
```

---

## 3. Mock Fixtures for Development & Testing

```json
{
  "id": "event-sample-01",
  "slug": "coffee-and-tech-cloud-architecture-101",
  "title": "Coffee & Tech: Cloud Architecture 101",
  "startDateIso": "2026-12-15T18:00:00+01:00",
  "location": "ITZ 017, University of Passau",
  "category": "workshop",
  "rsvpUrl": "https://gdg.community.dev/events/passau-cloud-101"
}
```
