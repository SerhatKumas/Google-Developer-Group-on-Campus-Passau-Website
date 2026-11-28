# [Example / Template] Data Model & Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the data contracts, database entities, state schemas, and mock fixtures here before writing implementation code.

---

## 1. Entity Definitions & TypeScript Interfaces

```typescript
export type SuggestionCategory = "events" | "onboarding" | "tech" | "general";

export interface ChatSuggestionItem {
  id: string;
  label: string;
  prompt: string;
  category: SuggestionCategory;
  iconName?: string;
  order: number;
}

export interface ChatSessionContext {
  sessionId: string;
  locale: "en" | "de";
  activeTopic?: string;
  timestamp: string;
}
```

---

## 2. Validation Schemas (Zod)

```typescript
import { z } from "zod";

export const ChatSuggestionItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(50),
  prompt: z.string().min(1).max(200),
  category: z.enum(["events", "onboarding", "tech", "general"]),
  iconName: z.string().optional(),
  order: z.number().int().nonnegative().default(0)
});

export const ChatSuggestionsResponseSchema = z.object({
  suggestions: z.array(ChatSuggestionItemSchema),
  timestamp: z.string().datetime()
});
```

---

## 3. Entity-Relationship & State Lifecycle Diagram

```mermaid
stateDiagram-v2
    [*] --> Idle: Chat drawer opened
    Idle --> Loaded: Fetch suggestions
    Loaded --> Selected: User clicks suggestion pill
    Selected --> Dispatching: Query injected into chat stream
    Dispatching --> Idle: Stream completed
```

---

## 4. Test Mock Fixtures

```json
[
  {
    "id": "sug-01",
    "label": "Next Workshops",
    "prompt": "What workshops are scheduled for this month?",
    "category": "events",
    "order": 1
  },
  {
    "id": "sug-02",
    "label": "Join Community",
    "prompt": "How do I become a core team member at GDG Passau?",
    "category": "onboarding",
    "order": 2
  }
]
```
