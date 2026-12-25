# Technical Specification: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review
> Provider terms, free-tier limits, model names and prices must be re-checked when implementation starts.

---

## 1. Technology Decision

### 1.1 v1 is answer-bank-only ($0/month)

| Area | v1 (this MVP) | Target upgrade (when GCP credits are approved) |
| :--- | :--- | :--- |
| Hosting | **Vercel** Hobby, functions in `fra1` | Cloud Run (`europe-west3`) |
| Secrets | **Vercel Environment Variables** | Secret Manager + service account |
| Rate-limit store | **Supabase** free tier (Postgres, EU region) | Firestore (EU) or keep Supabase |
| Answers | **Human-approved answer bank only** | Answer bank + grounded Gemini fallback on **Vertex AI** |
| Matching | Local lexical matching (no external call) | Embedding similarity |
| Screening | Not needed: no model reads user text | **Model Armor** on prompts and responses |
| External model / embedding calls | **Disabled** | Enabled only after the gate in §1.3 |

The mode is set by `CHATBOT_MODE` (`answer_bank` \| `llm`). v1 ships only `answer_bank`; `llm` is not implemented in Phase 1.

### 1.2 Why no free-tier Gemini
The [Gemini API Additional Terms](https://aistudio.google.com/docs/terms#use-restrictions) (effective 23 March 2026) state:
- only **Paid Services** (a Cloud project with active billing) may be used when making API clients available to users in the EEA, Switzerland or the UK;
- the APIs may not be used in an app that is directed towards, or likely to be accessed by, people under 18.

A public university website in Passau is affected by both. A free AI Studio key therefore cannot serve the public site.

### 1.3 Gate for enabling LLM mode
LLM mode stays off until **all** of the following are recorded in this spec and approved by the lead:

| Item | Recorded value |
| :--- | :--- |
| Provider, product and the terms that apply to it | *not decided* |
| Billing account and usage limits | *not decided* |
| Audience eligibility (including under-18 visitors) | *not decided* |
| Data handling (region, retention, training use, processor agreement) | *not decided* |

Enabling it also requires the API, requirements, privacy copy and tests to be switched to the LLM-mode sections.

### 1.4 Other options considered

| Option | Verdict |
| :--- | :--- |
| Next.js route handler in the existing app | ✅ **Chosen**: one codebase, follows the `src/app/api/*` and `src/services/*` patterns |
| Separate Python FastAPI service | ❌ Second service to deploy, secure and monitor |
| Google ADK / Genkit | ⏭️ Not needed without tools; revisit for use cases 03 / 04 |
| RAG with a vector database | ❌ The knowledge base is small enough not to need it |

---

## 2. Architecture

### 2.1 Deployment topology (v1)

```text
 Browser (gdgpassau.de)
     │  HTTPS  POST /api/chatbot/query   (JSON)
     ▼
 Vercel  (Next.js app, function region fra1)
     │     env vars: CHATBOT_HMAC_SECRET, CHATBOT_IP_SALT, SUPABASE_SERVICE_ROLE_KEY
     │
     ├──► answer bank (in the deployment, matched in memory)
     └──► Supabase Postgres (EU)        rate-limit counters (deleted within 48 h)
```

### 2.2 File tree (planned)

```text
src/config/
└── chatbot.ts                      # mode, limits, thresholds, link allowlist (from env)

src/data/
└── chatbot-answer-bank.ts          # ~30 human-written EN/DE entries, status draft|approved (CODEOWNERS: lead)

src/services/chatbot/               # server-only (import "server-only")
├── index.ts                        # handleChatQuery(): the pipeline orchestrator
├── schemas.ts                      # Zod schemas (see data-model.md)
├── answer-bank.ts                  # approved entries, chip lookup, lexical match
├── rate-limit.ts                   # RateLimitStore interface + Supabase implementation
├── session.ts                      # signed cookie issue/verify
├── output.ts                       # link ID → allowlisted URL resolution
├── messages.ts                     # localized no-match / fallback / limit texts
├── gemini.ts                       # LLM mode only (not in Phase 1)
└── model-armor.ts                  # LLM mode only (not in Phase 1)

supabase/migrations/                # rate-limit table, increment function, cleanup job

src/app/api/chatbot/
├── query/route.ts                  # POST — thin wrapper around handleChatQuery()
└── suggestions/route.ts            # GET  — approved entries with suggested: true

src/components/chatbot/
├── ChatbotLoader.tsx               # 'use client' wrapper around next/dynamic
└── …                               # see ui-ux.md
```

UI components never call Supabase (or, later, Vertex AI) directly (Rule 05 / service layer). `rate-limit.ts`, `gemini.ts` and `model-armor.ts` sit behind small interfaces so the GCP upgrade changes implementations, not callers.

### 2.3 Widget loading (Next.js 16)
`src/app/layout.tsx` is a Server Component, and `next/dynamic` with `ssr: false` is not allowed there. `ChatbotLoader.tsx` is a `'use client'` component that calls `dynamic(() => import("./ChatbotWidget"), { ssr: false })`. The layout reads `CHATBOT_ENABLED` on the server and renders `<ChatbotLoader enabled={…} />`.

---

## 3. Request Pipeline (v1)

```text
POST /api/chatbot/query
 1. Kill switch                                                   ─ off  → 404
 2. Origin check                                     ─ missing or not allowed → 403
 3. Content type, body size ≤ 16 KB, Zod validation               ─ fail → 415 / 413 / 400
 4. Session: verify signed cookie or issue new one
      new session → check ip-sessions/hour limit                  ─ fail → 429
 5. Rate limits: ip-burst/min, session/day                        ─ fail → 429
      rate-limit store error or timeout → fallback                ─ 503 (fail closed)
 6. CHIP?  (payload has answerId, no message)
      → return approved entry verbatim                            ─ DONE (chip)
 7. Lexical match of the message against approved phrasings
      clear match → return approved entry verbatim                ─ DONE (bank_hit)
 8. Otherwise → localized "no approved answer" + contact links    ─ DONE (no_match)
```

v1 ignores `history`: each question is matched on its own, and the client does not send earlier turns.

**Origin handling.** Browsers send `Origin` on every `POST`, so a missing header is rejected like a disallowed one. The allowlist is `CHATBOT_ALLOWED_ORIGINS` (production domain, the current preview URL, and `http://localhost:3000` in development). `SameSite=Strict` is a second layer: a cross-site request carries no session cookie. `GET /api/chatbot/suggestions` returns public data and is **not** origin-checked, because same-origin `GET`s send no `Origin` and responses are cached.

**Timeouts:** rate-limit store 2 s, total 5 s.

### 3.1 Matching rules
- Normalize message and phrasings: lowercase, Unicode NFKD without diacritics, `ß` → `ss`, punctuation removed, whitespace collapsed.
- Score = 1 for an exact normalized match, otherwise the Dice coefficient of the two word sets.
- A match requires best score ≥ `CHATBOT_BANK_THRESHOLD` (default `0.75`, tuned with the golden set) **and** a margin of at least `0.10` over the best other entry. Otherwise it is `no_match`.
- Phrasings in both languages are searched; the answer is returned in the request `locale`.

Lexical matching recognizes fewer paraphrases than embeddings, so each entry carries several phrasings and the no-match reply offers the suggestion chips and contact links.

---

## 4. Content

### 4.1 Answer bank
- Only `approved` entries are loaded. Text is returned verbatim.
- Stable facts only (FR-23). Questions about event dates or current team members get a stable answer that links to the Events or Team page.
- A short "Passau & University basics" set of entries, each fact-checked and linking to official university pages.

### 4.2 Launch dependency: verified club data
`src/data/team.ts`, `events.ts` and `partners.ts` on `main` still hold placeholder or unverified entries. The chatbot must not launch until real, verified data is in place: bank answers must only state verified facts, and they link visitors to these pages.

---

## 5. Security Model (v1)

| Threat | Mitigation |
| :--- | :--- |
| Prompt injection / jailbreak / prompt extraction | No model reads user text; there is no system prompt |
| Harmful or off-brand content | Every reply is lead-approved text or a fixed system message |
| Phishing / malicious links | Links are IDs resolved from `siteConfig` / internal routes |
| XSS | Plain-text rendering; user input is never echoed by the server; no `dangerouslySetInnerHTML` |
| Abuse / free-tier exhaustion | Session and per-IP limits; no billing account, so there is no spend to run up |
| Rate-limit bypass via new IDs | Server-issued **signed** session cookie; new-session cap per IP |
| SQL injection | One parameterized Postgres function; keys are server-generated hashes and dates; user text never reaches the database |
| Credential leakage | The Supabase service-role key is used server-side only; Row Level Security is on with no public policies; nothing secret in the client bundle |
| PII leakage | No message text stored; IPs stored only as salted hashes |
| Rate-limit store outage | **Fail closed** (FR-15) |

### 5.1 Session cookie
`gdg_chat_sid` = `<uuid>.<HMAC-SHA256(uuid, CHATBOT_HMAC_SECRET)>`; `HttpOnly; SameSite=Strict; Path=/api/chatbot; Max-Age=86400`. `Secure` is added when `NODE_ENV === "production"`, so local development over `http://localhost:3000` also works in Safari.

---

## 6. Rate Limiting

| Limit | Key | Default | Env var |
| :--- | :--- | :--- | :--- |
| Messages per session / day | `s:{sessionId}:{yyyy-mm-dd}` | 100 | `CHATBOT_SESSION_DAILY` |
| New sessions per IP / hour | `ips:{ipHash}:{yyyy-mm-ddThh}` | 200 | `CHATBOT_SESSIONS_PER_IP_HOUR` |
| Messages per IP / minute | `ipm:{ipHash}:{yyyy-mm-ddThh:mm}` | 60 | `CHATBOT_IP_PER_MIN` |

- Table `chatbot_rate_limits(key text primary key, count int, expires_at timestamptz)`. A Postgres function `increment_rate_limit` upserts and returns the new count atomically.
- A scheduled `pg_cron` job deletes expired rows hourly, so rows live at most 48 h.
- `ipHash = HMAC-SHA256(clientIp, CHATBOT_IP_SALT)`. Raw IPs are never stored. The client IP comes from the `x-forwarded-for` header that Vercel sets.
- Days follow the Europe/Berlin calendar.
- Limits are sized for **shared eduroam / university NAT IPs**.
- A global daily LLM cap (`CHATBOT_GLOBAL_DAILY`) applies only in LLM mode.
- Free Supabase projects can be paused after a period of inactivity. The assistant then fails closed; monitor this after launch.

---

## 7. Response Delivery
Responses are a single JSON reply, not streamed. v1 answers quickly, so the client shows a short typing indicator only when a reply takes longer than 300 ms (see `ui-ux.md`).

---

## 8. Kill Switch and Caching
- `CHATBOT_ENABLED=false` hides the widget and makes both routes return `404`.
- On Vercel an environment variable change takes effect with a **redeploy**, which the person switching it off must trigger. A redeploy also replaces cached static pages and CDN entries.
- `GET /api/chatbot/suggestions` uses `Cache-Control: public, max-age=60, s-maxage=300` to keep stale copies short-lived. The widget visibility comes from the server layout, not from this endpoint, and every `POST` checks the switch.

---

## 9. Observability & Privacy
- Structured JSON logs to the Vercel runtime logs: `requestId`, `outcome`, `matchedEntryId`, `score`, latency, `locale`. **No message text, no raw IP, no plain session ID.**
- The free tier keeps logs only briefly and has no alerting, so checks are manual in v1.
- Privacy page: describe the assistant; that answers are pre-written and no AI model receives the message; Vercel and Supabase as processors with their regions; that messages are not stored; the rate-limit hashes and the cookie.

---

## 10. Cost
**$0/month.** No billing account is attached and no paid API is called. If a free-tier quota is exhausted, the service degrades or stops instead of charging.

---

## 11. Environment Variables (v1)

| Variable | Example | Notes |
| :--- | :--- | :--- |
| `CHATBOT_ENABLED` | `true` | Kill switch |
| `CHATBOT_MODE` | `answer_bank` | `llm` is gated by §1.3 |
| `CHATBOT_ALLOWED_ORIGINS` | `https://gdgpassau.de` | Comma-separated |
| `CHATBOT_BANK_THRESHOLD` | `0.75` | |
| `CHATBOT_SESSION_DAILY` | `100` | |
| `CHATBOT_SESSIONS_PER_IP_HOUR` | `200` | |
| `CHATBOT_IP_PER_MIN` | `60` | |
| `SUPABASE_URL` | `https://<project>.supabase.co` | |
| `SUPABASE_SERVICE_ROLE_KEY` | *(secret)* | Server only, never in the repo |
| `CHATBOT_HMAC_SECRET` | *(secret)* | Never in the repo |
| `CHATBOT_IP_SALT` | *(secret)* | Never in the repo |

---

## 12. Implementation Rules & Constraints
1. **Service layer:** all chatbot logic in `src/services/chatbot/` with `import "server-only"`; route handlers stay thin.
2. **React 19:** no synchronous `setState` in `useEffect`; use event handlers / `useTransition`.
3. **No raw `<script>` tags**; widget loaded as in §2.3.
4. **Dates** formatted with `formatBerlinDateTime()`.
5. **Brand tokens only**, dark-mode compatible.
6. **Kill switch** must exist before launch.

---

## 13. LLM Mode (target upgrade, not part of Phase 1)
Kept as the design to return to once §1.3 is complete.

- **Infrastructure:** Cloud Run (`europe-west3`) with a least-privilege service account, Secret Manager, Vertex AI and Model Armor in the EU. No API keys.
- **Pipeline:** Model Armor input screening → embedding match against the bank → global daily cap → Gemini Flash-Lite with structured output `{ inScope, answer, linkIds }` → link allowlist and length clamp → Model Armor output screening. Any safety-step error or timeout fails closed (Model Armor 2 s, embedding 2 s, Gemini 8 s, total 12 s).
- **Embedding cold start:** the bank index is built lazily per instance. If it is not ready within the 2 s embedding timeout, the request skips the bank match and continues to the model; a later request retries.
- **Grounding:** only public fields from the service layer, deterministic ordering, user text treated as data, links by `linkId` only, `temperature 0.2`, `maxOutputTokens 512`.
- **History:** up to 6 turns, bot turns accepted only with a valid `HMAC(sessionId + replyId + text)` signature.
- **Cost:** to be re-estimated and capped with `CHATBOT_GLOBAL_DAILY` and a billing budget before enabling.

---

## 14. Decisions and Open Questions

**Decided in review**
- $0/month on free tiers for v1; GCP is the credit-backed upgrade.
- v1 serves approved answers and contact links only, with external model and embedding calls disabled.
- Error envelope: `{ success: false, code, error, data }`, compatible with Rule 04.

**Open**
1. **Vercel Hobby eligibility:** Hobby is limited to non-commercial use. Does a club site with partners and sponsors qualify?
2. **Passau / University entries:** who writes and fact-checks them?
3. **Answer bank authorship:** the lead approves the first ~30 entries; who drafts them?
4. **Template hygiene:** the template `ui-ux.md` uses hex classes, which conflicts with the "no arbitrary hex" rule. Fix in a separate PR?

---

## 15. Verification & Audit Plan
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
All must exit with code 0. The abuse suite (`test-plan.md` §3) must pass before launch.
