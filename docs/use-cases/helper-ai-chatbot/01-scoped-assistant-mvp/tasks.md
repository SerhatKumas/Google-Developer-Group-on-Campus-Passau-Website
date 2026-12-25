# Engineering Task Checklist: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review
> Phase 0 is this PR. Phases 1+ start only after the use case is approved.

---

## Phase 0: Specification (this PR)
- [x] Create branch `feat/chatbot-scoped-assistant`
- [x] Copy template to `01-scoped-assistant-mvp/` and write all 8 files
- [x] Add use case and planned future use cases to `helper-ai-chatbot/README.md`
- [x] Address first round of review feedback
- [ ] `npm run audit:use-cases && npm run lint && npm run build` pass
- [ ] **Approval received** → continue with Phase 1

## Phase 1: Free-Tier Setup (Vercel + Supabase)
- [ ] 1.1 Confirm Vercel Hobby eligibility (`spec.md` §14) and create the Vercel project, function region `fra1`
- [ ] 1.2 Create the Supabase project in an EU region
- [ ] 1.3 Migration: `chatbot_rate_limits` table, `increment_rate_limit` function, Row Level Security, `pg_cron` cleanup
- [ ] 1.4 Add test runner (Vitest + RTL) and `npm test` script *(needs reviewer agreement)*
- [ ] 1.5 Set secrets and env vars in Vercel (`spec.md` §11); add names (no real values) to `.env.example`
- [ ] 1.6 Review Vercel and Supabase processor terms for the privacy page

## Phase 2: Answer Bank Content
- [ ] 2.1 Create `src/data/chatbot-answer-bank.ts` with schema validation at load
- [ ] 2.2 Draft ~30 entries (EN + DE, ≥ 5 phrasings per language, stable topics only) as `status: "draft"`
- [ ] 2.3 Draft the "Passau & University basics" entries with official links
- [ ] 2.4 Add the answer-bank file to `.github/CODEOWNERS`
- [ ] 2.5 Lead reviews and flips entries to `status: "approved"` with `approvedBy` / `approvedAt`

## Phase 3: Service Layer (`src/services/chatbot/`, server-only)
- [ ] 3.1 `schemas.ts` + unit tests
- [ ] 3.2 `src/config/chatbot.ts`: env parsing with Zod, link allowlist from `siteConfig`
- [ ] 3.3 `session.ts`: signed cookie, `Secure` only in production + tests
- [ ] 3.4 `rate-limit.ts`: `RateLimitStore` interface, Supabase implementation, IP hashing + tests
- [ ] 3.5 `answer-bank.ts`: approved-only loading, chip lookup, lexical match (`spec.md` §3.1) + tests
- [ ] 3.6 `output.ts`: linkId resolution + tests
- [ ] 3.7 `messages.ts`: EN/DE no-match, fallback and limit texts
- [ ] 3.8 `index.ts`: `handleChatQuery()` pipeline as `spec.md` §3, structured logging

## Phase 4: API Routes
- [ ] 4.1 `src/app/api/chatbot/suggestions/route.ts`
- [ ] 4.2 `src/app/api/chatbot/query/route.ts` (origin check, size limit, cookie, envelope, headers)
- [ ] 4.3 Kill switch `CHATBOT_ENABLED`
- [ ] 4.4 Integration tests for every error code in `api.md` §4

## Phase 5: UI
- [ ] 5.1 Add i18n keys (EN/DE parity)
- [ ] 5.2 `ChatbotLoader.tsx` (`'use client'` wrapper with `dynamic(..., { ssr: false })`); `app/layout.tsx` renders `<ChatbotLoader enabled={...} />`
- [ ] 5.3 `ChatbotLauncher`, `ChatbotPanel`, `ChatbotHeader`, `ChatbotDisclosure`
- [ ] 5.4 `ChatbotMessages`, `ChatbotMessage` (plain text), `ChatbotLinks`
- [ ] 5.5 `ChatbotThinking` (typing indicator, reduced-motion support)
- [ ] 5.6 `ChatbotSuggestions`, `ChatbotInput` (500 limit, counter, disabled while waiting)
- [ ] 5.7 Focus trap, `Esc`, ARIA per `ui-ux.md` §6; verify no `setState` in `useEffect`
- [ ] 5.8 Update `/privacy` page (EN/DE) with chatbot section

## Phase 6: Verification & Launch
- [ ] 6.1 **Launch dependency:** team, event and partner data verified (`spec.md` §4.2)
- [ ] 6.2 `npm run audit && npm run lint && npm run build && npm test` exit 0
- [ ] 6.3 Run abuse suite and golden set on a Vercel preview; tune the match threshold
- [ ] 6.4 Lighthouse + axe checks
- [ ] 6.5 Lead approval
- [ ] 6.6 Production deploy with `CHATBOT_ENABLED=true`; check logs and quotas during the first week

## Later: LLM Mode (GCP credits, separate approval)
- [ ] Complete the gate in `spec.md` §1.3
- [ ] GCP project, service account, Secret Manager, Cloud Run, billing budget with alerts
- [ ] `gemini.ts`, `model-armor.ts`, history signatures, embedding match, global cap
- [ ] Red-team suite against the live model; update privacy copy
