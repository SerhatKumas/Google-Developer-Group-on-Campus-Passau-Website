# [Example / Template] Engineering Task Checklist: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Break down development into ordered, manageable steps. Track progress by checking off tasks (`[x]`).

---

## Phase 1: Specification & Branch Setup
- [ ] Create and switch to scoped branch (`git checkout -b feat/chatbot-suggestion-pills`)
- [ ] Verify use case folder and specification files in `docs/use-cases/helper-ai-chatbot/<feature-slug>/`
- [ ] Run `npm run audit:use-cases` (ensure specifications pass checks)

## Phase 2: Data Models & Service Layer
- [ ] Define TypeScript types and Zod schemas in `src/services/chatbot.ts`
- [ ] Implement `getChatbotSuggestions(locale)` service method
- [ ] Provide fallback fixtures for offline/test environments

## Phase 3: Route Handlers & API
- [ ] Create route handler `src/app/api/chatbot/suggestions/route.ts`
- [ ] Add input query parameter validation (`locale`)
- [ ] Add standard JSON envelope response format (`{ success, data, meta }`)

## Phase 4: UI Components & Styling
- [ ] Create `ChatbotPill.tsx` with Google pill tokens (`rounded-full`, `--google-blue`)
- [ ] Create `ChatbotSuggestionsContainer.tsx` with horizontal scroll wrapper
- [ ] Integrate into `ChatbotWidget.tsx`
- [ ] Verify zero synchronous `setState` in `useEffect` (React 19 Rule)

## Phase 5: Verification & Deterministic Checks
- [ ] Run `npm run audit:use-cases` (must exit 0)
- [ ] Run `npm run audit` (all 25+ modules pass)
- [ ] Run `npm run lint` (0 ESLint errors)
- [ ] Run `npm run build` (Turbopack compile passes)
- [ ] Push scoped branch and open Pull Request with Conventional Commit title
