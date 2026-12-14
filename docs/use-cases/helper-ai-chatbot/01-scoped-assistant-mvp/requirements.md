# Requirements: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review
> v1 runs in **answer-bank-only mode**. Requirements marked **[LLM mode]** are not built until the gate in `spec.md` §1.3 is passed.

---

## 1. Functional Requirements (FR)

### Conversation & answers
- **FR-01 (Launcher):** A floating launcher button is shown bottom-right on all public pages. Clicking it opens the chat panel; it can be closed with the close button or `Esc`.
- **FR-02 (Welcome + chips):** On open, the panel shows a welcome message, a disclosure line and 3–4 suggestion chips sourced from approved entries marked `suggested: true`.
- **FR-03 (Chip answers):** Clicking a chip returns that entry's approved answer verbatim (the request contains only an entry ID, no free text).
- **FR-04 (Free-text input):** Users can type a question of 1–500 characters. Longer input is blocked client-side and rejected server-side.
- **FR-05 (Answer bank):** Free-text questions are matched locally against approved phrasings (`spec.md` §3.1). A clear match returns the approved answer verbatim. **No message is sent to any model or embedding service.**
- **FR-06 (No match):** Without a clear match, the reply says there is no approved answer for this yet and links the contact channels.
- **FR-07 (Scope):** Answer-bank topics are GDG on Campus Passau (who we are, pillars, initiatives, team, roles, events, partners, how to join, contact, socials) and the University and city of Passau only as far as covered by fact-checked entries.
- **FR-08 (Contact routing):** When the assistant cannot answer, or the user asks who to contact, the reply includes the official channels from `siteConfig` (email, WhatsApp, Bevy, LinkedIn, Instagram, Contact page).
- **FR-09 (Bilingual):** Replies use the site locale (`en` / `de`). Every entry has both languages.
- **FR-10 (Follow-ups) [LLM mode]:** Up to 6 turns of history; previous bot turns are accepted only with a valid HMAC signature. v1 matches each question on its own.
- **FR-11 (Delivery):** Responses are not streamed. A typing indicator appears if a reply takes longer than 300 ms.
- **FR-12 (LLM fallback) [LLM mode]:** If no entry matches, Gemini answers only from the provided public club data and returns `{ inScope, answer, linkIds }`.

### Safety
- **FR-13 (Screening) [LLM mode]:** Model Armor screens every free-text message before any embedding or model call, and every generated answer before it is returned.
- **FR-14 (Link allowlist):** Replies contain only links from the allowlist built from `siteConfig` and internal routes.
- **FR-15 (Fail closed):** If the rate-limit store (in LLM mode also Model Armor or Vertex AI) errors or times out, the system returns the localized fallback message with contact links.
- **FR-16 (No external AI):** In answer-bank mode the server makes no model, embedding or screening calls, and needs no AI provider credential.

### Rate limiting
- **FR-17 (Session):** The server issues a random session ID in a signed `HttpOnly` cookie. Each session may send `CHATBOT_SESSION_DAILY` messages per Berlin calendar day (default **100**).
- **FR-18 (Session creation per IP):** At most `CHATBOT_SESSIONS_PER_IP_HOUR` new sessions per hashed IP per hour (default **200**, sized for shared eduroam IPs).
- **FR-19 (Burst per IP):** At most `CHATBOT_IP_PER_MIN` messages per hashed IP per minute (default **60**).
- **FR-20 (Global cap) [LLM mode]:** At most `CHATBOT_GLOBAL_DAILY` model requests per day. Chips and bank hits keep working when it is reached.
- **FR-21 (Limit messaging):** When a user is rate-limited, the UI shows a friendly localized message and the community channel links.

### Answer bank governance
- **FR-22 (Approval):** Entries live in `src/data/chatbot-answer-bank.ts` with `status: "draft" | "approved"`. Only `approved` entries are served. The file is listed in `CODEOWNERS` so the lead's review is required.
- **FR-23 (Stable topics only):** Entries cover stable topics. Time-sensitive facts such as event dates are **not** written into the bank; the entry links to the Events page.
- **FR-24 (Verified data):** The assistant launches only after team, event and partner data on the site is verified (`spec.md` §4.2).

---

## 2. Non-Functional Requirements (NFR)

- **NFR-01 (Defense in depth):** Origin check → Zod → rate limits → approved answer bank → link allowlist → safe rendering.
- **NFR-02 (Secrets):** The Supabase service-role key, HMAC secret and IP salt are server-only **Vercel Environment Variables**. No secret is in the repo or the client bundle.
- **NFR-03 (Privacy / GDPR):** v1 sends message text to no AI provider. Vercel functions run in `fra1` and Supabase in an EU region; the processor terms of both are reviewed before launch. IPs are stored only as salted hashes, message text is not persisted, and rate-limit rows are deleted within 48 h. The privacy page describes this provider setup and is updated before launch.
- **NFR-04 (Transparency):** The panel states that this is an automated assistant answering from pre-written, team-approved answers, with a link to the privacy page. In LLM mode the disclosure says it is an AI assistant whose answers may be imperfect.
- **NFR-05 (Performance):** p95 < 1 s for chip and free-text answers (warm function). The widget JS is lazy-loaded and must not reduce the landing page Lighthouse performance score by more than 2 points.
- **NFR-06 (Cost):** $0/month: free tiers only, no billing account, no paid API.
- **NFR-07 (React 19):** No synchronous `setState` in `useEffect`; UI state changes via event handlers / `useTransition`. No raw `<script>` tags.
- **NFR-08 (Accessibility — WCAG 2.1 AA):** Keyboard operable, focus trapped in the open panel, focus returned to the launcher on close, `aria-live="polite"` for new replies, `prefers-reduced-motion` respected.
- **NFR-09 (Design):** Google brand tokens only, no arbitrary hex values; supports dark mode.
- **NFR-10 (Safe rendering):** Bot text is rendered as plain text; links come from the structured `links` array. `dangerouslySetInnerHTML` is forbidden in chatbot components.
- **NFR-11 (Configurability):** Mode, limits, threshold and allowed origins are environment variables.
- **NFR-12 (Observability):** Structured logs per request: outcome, latency, matched entry ID, score. No message text, no raw IP.

---

## 3. Acceptance Criteria (Given-When-Then)

### Scenario 1: Chip answer
- **Given** the panel is open in `en`
- **When** the user clicks the "How do I join?" chip
- **Then** the approved English answer for `join-community` is shown with its links.

### Scenario 2: Close phrasing hits the bank
- **Given** an approved entry `is-membership-free` with the phrasing "Do I have to pay to join?"
- **When** the user types "Do I have to pay to join GDG?"
- **Then** the approved answer is returned verbatim with `source: "answer_bank"`.

### Scenario 3: Time-sensitive question
- **When** the user asks "When is the next workshop?"
- **Then** an approved answer with no dates in it links to the Events page and Bevy.

### Scenario 4: No match
- **When** the user asks "Write my Python homework for me"
- **Then** the localized no-match message is shown with contact links, the input is not echoed, and the outcome is logged as `no_match`.

### Scenario 5: No external calls
- **Given** `CHATBOT_MODE=answer_bank`
- **When** any chip or free-text request is processed
- **Then** the only outbound call is to the rate-limit store.

### Scenario 6: Missing or foreign origin
- **When** a `POST` arrives without `Origin`, or with one outside the allowlist
- **Then** it is rejected with `403 FORBIDDEN_ORIGIN`.

### Scenario 7: Kill switch
- **Given** `CHATBOT_ENABLED=false` has been deployed
- **Then** no widget is rendered and both routes return `404`.

### Scenario 8: Fail closed
- **Given** the rate-limit store times out
- **When** the user sends a message
- **Then** the API returns `503` with the fallback message and contact links.

### Scenario 9: Session limit
- **Given** a session has sent 100 messages today
- **When** it sends another message
- **Then** the API returns `429 RATE_LIMIT_EXCEEDED` and the UI shows the limit message with channel links.

### Scenario 10: Shared eduroam IP
- **Given** 150 different students behind the same public IP open the chat within one hour
- **When** each sends a few messages at a normal pace
- **Then** session creation is not limited and they are served within the burst limit.

### Scenario 11: German locale
- **Given** the site locale is `de`
- **When** the panel opens and the user asks "Wie kann ich mitmachen?"
- **Then** chips and the answer are in German.
