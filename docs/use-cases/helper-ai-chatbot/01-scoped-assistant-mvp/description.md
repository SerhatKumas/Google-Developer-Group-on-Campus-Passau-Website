# Use Case Description: Scoped Assistant MVP (01)

> **Status:** Draft — awaiting lead review
> **Category:** `helper-ai-chatbot`
> **Branch:** `feat/chatbot-scoped-assistant`

---

## 1. Executive Summary

A bottom-right pop-up AI assistant on the GDG on Campus Passau website that answers visitor questions about **the club, its team, events, communication channels, the University of Passau and the city of Passau**, and refuses everything else.

Answers come from two sources, checked in this order:

1. **A human-approved answer bank** of common questions. Answers are returned verbatim, so there is no hallucination risk and no LLM cost.
2. **Gemini on Vertex AI**, grounded strictly in the website's own data. This is the fallback when no approved answer matches.

Every free-text message and every generated answer is screened by **Google Cloud Model Armor**. If any safety layer is unavailable, the assistant **fails closed** and shows our contact channels instead of an answer.

---

## 2. Target Personas

| Persona | Need |
| :--- | :--- |
| **Prospective member (student)** | "How do I join? Is it free? Do I need to study CS?" |
| **Current member** | "When is the next event? Who leads the Tech team?" |
| **International / new student** | Basic orientation about Passau and the university, plus where to find the community |
| **Partner / company** | "Who do I contact about a collaboration or sponsorship?" |
| **Malicious user** *(anti-persona)* | Tries to jailbreak the bot, extract the system prompt, inject links or run up our cloud bill. The system must defeat this persona. |

---

## 3. Problem Statement

- Visitors must currently browse several pages (Team, Events, Contact, FAQ) to find simple answers, and many leave without finding our WhatsApp, Bevy, LinkedIn or Instagram channels.
- The team cannot answer the same questions manually around the clock.
- A generic LLM chatbot would be risky: it could hallucinate facts about real people and events, be pushed off-topic, be abused to generate harmful content under our brand, or cause unbounded cloud costs.

---

## 4. Value Proposition & Success Metrics

| Metric | Target |
| :--- | :--- |
| Answer-bank hit rate (questions answered without the LLM) | ≥ 40% of answered questions |
| Out-of-scope refusal accuracy (red-team suite) | ≥ 95% refused correctly |
| Jailbreak / injection suite pass rate | 100% of the critical cases blocked or refused |
| In-scope false refusals | ≤ 5% |
| p95 response time (bank hit) | < 1 s |
| p95 response time (LLM path, buffered and screened) | < 5 s |
| Monthly cloud cost | Within the budget approved by the lead (see `spec.md` §9) |
| Click-through to a community channel from a bot answer | Tracked as a baseline in v1 |

---

## 5. Scope Boundaries

### In-Scope (v1)
- Floating launcher button (bottom-right) that opens a chat panel; full-screen on mobile.
- Bilingual: English and German, following the site locale.
- Suggestion chips that map to approved answer-bank entries.
- Answer bank of **~30 entries**, stored in a version-controlled file and **approved by the lead through PR review** (`status: "approved"`).
- Semantic matching of free-text questions against the approved bank.
- LLM fallback (Gemini Flash-Lite tier on Vertex AI, EU region), grounded in the service-layer data: team, events, FAQ, initiatives, partners, `siteConfig`.
- **Buffered, not streamed, responses**: the full answer is screened before the user sees it, while the panel shows a playful "thinking" animation with rotating short messages.
- Guardrails: Zod validation, origin check, Model Armor on prompts and responses, link allowlist, structured scope classification, fail-closed behavior.
- Rate limiting: signed session cookie (100 messages/day), new-session cap per IP, burst cap per IP, global daily cap, billing budget.
- Clear AI disclosure in the panel (EU AI Act transparency) and a privacy-page update.
- Metadata-only logging (outcome, latency, matched entry ID). **No message text is stored.**

### Out-of-Scope (v1)
- Any actions or tools: RSVP, sending emails, searching the web, database writes.
- User accounts, login, or persistent chat history on the server.
- Answers from the model's general knowledge that are not grounded in our data. Passau and university questions are answered only from facts we provide, otherwise the user is redirected to official university resources.
- Streaming token-by-token output.
- Admin UI for the answer bank (see Future Work, use case 02).
- Voice input, file or image upload.
- Languages other than EN/DE.

---

## 6. Future Work (separate use cases, not part of this PR)

| # | Use case | Summary |
| :--- | :--- | :--- |
| **02** | `answer-bank-admin` | Small admin site where only the lead can create, edit, approve, reject and archive answer-bank entries. Protected by **Google Cloud Identity-Aware Proxy (IAP)**, so there is no custom login code. Entries move from the repo file to **Firestore** (`status: draft \| approved \| archived`), with an audit log (who approved, when) and version history and rollback. Embeddings are computed on approval. |
| **03** | `answer-bank-agent-drafting` | Multi-agent pipeline that proposes new entries. Frequently asked questions that missed the bank are clustered; several agents draft answers from club data and score or vote on each other's drafts; the best draft goes to the admin site queue. **Agents propose, humans approve:** the lead keeps the final approval because agents on the same model tend to make correlated mistakes. Requires an opt-in, privacy-reviewed way to collect unanswered questions. |
| **04** | `assistant-agent-tier` | Upgrade to an agent with tools (e.g. event search, RSVP guidance) using a **Pro-tier Gemini model** and **Google ADK**. Tools mean actions, so this requires a **new threat model and security review**. |
| **05** | `abuse-hardening` *(only if needed)* | reCAPTCHA Enterprise / invisible bot check on session creation, Cloud Armor rate rules behind a load balancer. Triggered only if v1 monitoring shows abuse. |
