# [Example / Template] Technical Specification: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail the technical architecture, component breakdown, schemas, and verification plan here before creating files or modifying code.

---

## 1. Technical Architecture & File Tree

```text
src/components/chatbot/
├── ChatbotWidget.tsx                  # Main widget container
├── ChatbotSuggestions.tsx             # [New Component] Suggestion pills container
└── ChatbotPill.tsx                    # [New Component] Individual accessible chip

src/services/
└── chatbot.ts                         # Service method: getSuggestedPrompts(locale)
```

---

## 2. Data Contracts & Zod Schemas

```typescript
import { z } from "zod";

export const ChatbotSuggestionSchema = z.object({
  id: z.string(),
  label: z.string().min(1).max(50),
  prompt: z.string().min(1).max(200),
  category: z.enum(["events", "onboarding", "tech", "general"])
});

export type ChatbotSuggestion = z.infer<typeof ChatbotSuggestionSchema>;
```

---

## 3. Implementation Rules & Constraints
1. **Decoupled Service Layer:** Data fetching must flow through `/src/services/chatbot.ts`. No direct database or external fetch calls inside the component.
2. **React 19 State Discipline:** Handle user clicks through pure callbacks (`onSelect(prompt)`). Do NOT sync state inside `useEffect`.
3. **No Raw Script Tags:** Must render purely through Next.js TSX components; zero raw `<script>` tags.

---

## 4. Verification & Audit Plan
Before marking the feature complete, the agent or developer MUST run:
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code MUST be 0.
