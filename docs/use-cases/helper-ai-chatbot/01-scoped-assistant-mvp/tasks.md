# Engineering Task Checklist: Scoped Assistant MVP (01)

> **Status:** Draft — awaiting lead review
> Phase 0 is this PR. Phases 1+ start only after the use case is approved, and continue on the same branch.

---

## Phase 0: Specification (this PR)
- [x] Create branch `feat/chatbot-scoped-assistant`
- [x] Copy template to `01-scoped-assistant-mvp/` and write all 8 files
- [x] Add use case and planned future use cases to `helper-ai-chatbot/README.md`
- [ ] `npm run audit:use-cases && npm run lint && npm run build` pass
- [ ] Open PR for lead review; resolve open questions in `spec.md` §12
- [ ] **Approval received** → continue with Phase 1

## Phase 1: Google Cloud Setup
- [ ] 1.1 Confirm GCP project, enable APIs: Vertex AI, Model Armor, Firestore, Secret Manager, Cloud Run
- [ ] 1.2 Create service account `chatbot-sa` with least-privilege roles (`spec.md` §2.1)
- [ ] 1.3 Create Firestore (Native, EU) + TTL policy on `chatbotRateLimits.expiresAt`
- [ ] 1.4 Add test runner (Vitest + RTL) and `npm test` script *(needs reviewer agreement)*
- [ ] 1.5 Create Model Armor template `gdg-chatbot-v1` (EU location) per `spec.md` §5.2
- [ ] 1.6 Create secrets `CHATBOT_HMAC_SECRET`, `CHATBOT_IP_SALT` in Secret Manager
- [ ] 1.7 Billing budget ($ amount approved by lead) with alerts at 50 / 90 / 100%
- [ ] 1.8 Add env vars to `.env.example` (no real values) and Cloud Run config

## Phase 2: Answer Bank Content
- [ ] 2.1 Create `src/data/chatbot-answer-bank.ts` with schema validation at load
- [ ] 2.2 Draft ~30 entries (EN + DE, ≥ 2 phrasings each, stable topics only) as `status: "draft"`
- [ ] 2.3 Draft the short "Passau & University basics" block with official links
- [ ] 2.4 Add the answer-bank file to `.github/CODEOWNERS` (lead required reviewer)
- [ ] 2.5 Lead reviews and flips approved entries to `status: "approved"` with `approvedBy` / `approvedAt`

## Phase 3: Service Layer (`src/services/chatbot/`, server-only)
- [ ] 3.1 `schemas.ts` (from `data-model.md`) + unit tests
- [ ] 3.2 `src/config/chatbot.ts`: env parsing with Zod, link allowlist from `siteConfig`
- [ ] 3.3 `session.ts`: signed cookie, history signatures + tests
- [ ] 3.4 `rate-limit.ts`: Firestore counters, IP hashing + emulator tests
- [ ] 3.5 `context.ts`: grounded context from existing services, public fields only, deterministic ordering + tests
- [ ] 3.6 `gemini.ts`: Vertex AI client (`@google/genai`), embeddings + structured generation, timeouts
- [ ] 3.7 `model-armor.ts`: prompt/response screening, timeouts, fail closed
- [ ] 3.8 `answer-bank.ts`: approved-only loading, chip lookup, lazy embedding index, cosine match + tests
- [ ] 3.9 `output.ts`: URL stripping, linkId resolution, length clamp + tests
- [ ] 3.10 `messages.ts`: EN/DE refusal, fallback and limit texts
- [ ] 3.11 `index.ts`: `handleChatQuery()` pipeline exactly as `spec.md` §3, structured logging

## Phase 4: API Routes
- [ ] 4.1 `src/app/api/chatbot/suggestions/route.ts`
- [ ] 4.2 `src/app/api/chatbot/query/route.ts` (origin check, size limit, cookie, envelope, headers)
- [ ] 4.3 Kill switch `CHATBOT_ENABLED`
- [ ] 4.4 Integration tests for every error code in `api.md` §4

## Phase 5: UI
- [ ] 5.1 Add i18n keys (EN/DE parity) incl. thinking messages
- [ ] 5.2 `ChatbotLoader` (`next/dynamic`, ssr false) in `app/layout.tsx`
- [ ] 5.3 `ChatbotLauncher`, `ChatbotPanel`, `ChatbotHeader`, `ChatbotDisclosure`
- [ ] 5.4 `ChatbotMessages`, `ChatbotMessage` (plain text), `ChatbotLinks`
- [ ] 5.5 `ChatbotThinking` (rotating messages, reduced-motion support)
- [ ] 5.6 `ChatbotSuggestions`, `ChatbotInput` (500 limit, counter, disabled while thinking)
- [ ] 5.7 Focus trap, `Esc`, ARIA per `ui-ux.md` §6; verify no `setState` in `useEffect`
- [ ] 5.8 Update `/privacy` page (EN/DE) with chatbot section

## Phase 6: Verification & Launch
- [ ] 6.1 `npm run audit && npm run lint && npm run build && npm test` exit 0
- [ ] 6.2 Deploy to staging Cloud Run; run red-team suite; tune Model Armor thresholds and bank threshold
- [ ] 6.3 Run quality golden set; check p95 latency targets
- [ ] 6.4 Lighthouse + axe checks
- [ ] 6.5 Log-based metrics and alerts configured
- [ ] 6.6 Attach red-team + eval report to PR; lead approval
- [ ] 6.7 Production deploy with `CHATBOT_ENABLED=true`; monitor first week, then tune limits from real data
