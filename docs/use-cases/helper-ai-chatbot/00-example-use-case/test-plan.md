# [Example / Template] Test & Verification Plan: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail unit, integration, and manual QA acceptance test scenarios here.

---

## 1. Test Matrix

| Test Level | Target | Test Objective | Tool |
| :--- | :--- | :--- | :--- |
| **Unit** | `ChatbotPill.tsx` | Renders label, icon, and responds to click | React Testing Library / Jest |
| **Unit** | `ChatbotSuggestionSchema` | Rejects malformed payload or missing required fields | Zod parse tests |
| **Integration**| `/api/chatbot/suggestions` | Returns localized suggestions matching requested locale | Node fetch / Next.js route test |
| **A11y** | Pill Group | Passes automated accessibility audit (no missing labels) | Axe-core / Lighthouse |

---

## 2. Edge Case Matrix

- **Empty Suggestions:** If no upcoming events match, fallback to general onboarding pills without throwing errors.
- **Rapid Clicking:** Rapidly clicking a pill multiple times must debounce and trigger only 1 query submission.
- **Long Text Label:** If a pill has a long prompt, truncate gracefully (`truncate max-w-[200px]`) without horizontal layout overflow.

---

## 3. Deterministic CI Verification Commands
All four commands MUST exit code `0` before PR submission:
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
