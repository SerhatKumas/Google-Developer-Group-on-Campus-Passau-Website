# Use Case Description: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review
> **Category:** `helper-ai-chatbot`
> **Branch:** `feat/chatbot-scoped-assistant`

---

## 1. Executive Summary

A bottom-right pop-up AI assistant on the GDG on Campus Passau website that answers visitor questions about **the club, its team, events, communication channels, the University of Passau and the city of Passau**, and refuses everything else.

In v1 every answer comes from a **human-approved answer bank** of common questions, returned verbatim. Questions without a clear match get our contact channels. **No AI model or embedding service is called**, and the service runs on free tiers (Vercel and Supabase) for $0/month.

A **grounded Gemini fallback on Vertex AI, screened by Model Armor**, is the planned upgrade once GCP credits exist and the conditions in `spec.md` §1.3 are met. The free Gemini tier is not an option for a public site in the EEA.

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

| Metric | Target (proposed) |
| :--- | :--- |
| Golden-set questions matched to the correct entry | ≥ 70% |
| Golden-set questions matched to a **wrong** entry | ≤ 2% |
| Abuse suite: reply is approved or system text only | 100% |
| p95 response time (warm function) | < 1 s |
| Monthly cost | $0 |
| Click-through to a community channel from a bot answer | Tracked as a baseline in v1 |

---

## 5. Scope Boundaries

### In-Scope (v1)
- Floating launcher button (bottom-right) that opens a chat panel; full-screen on mobile.
- Bilingual: English and German, following the site locale.
- Suggestion chips that map to approved answer-bank entries.
- Answer bank of **~30 entries**, stored in a version-controlled file and **approved by the lead through PR review** (`status: "approved"`).
- Local lexical matching of free-text questions against the approved bank; contact links when nothing matches.
- Guardrails: Zod validation, origin check, link allowlist, fail-closed behavior.
- Rate limiting in Supabase: signed session cookie (100 messages/day), new-session cap per IP, burst cap per IP.
- Clear disclosure in the panel and a privacy-page update.
- Metadata-only logging (outcome, latency, matched entry ID). **No message text is stored.**

### Out-of-Scope (v1)
- Any LLM, embedding or external screening call, including free-tier ones.
- Any actions or tools: RSVP, sending emails, searching the web, database writes.
- User accounts, login, or persistent chat history on the server.
- Generated answers. Passau and university questions are answered only from fact-checked entries.
- Streaming token-by-token output.
- Admin UI for the answer bank (see Future Work, use case 02).
- Voice input, file or image upload.
- Languages other than EN/DE.

---

## 6. Future Work (separate use cases, not part of this PR)

| # | Use case | Summary |
| :--- | :--- | :--- |
| **02** | `answer-bank-admin` | Small admin site where only the lead can create, edit, approve, reject and archive answer-bank entries. After the GCP upgrade, protected by **Google Cloud Identity-Aware Proxy (IAP)**, so there is no custom login code. Entries move from the repo file to **Firestore** (`status: draft \| approved \| archived`), with an audit log (who approved, when) and version history and rollback. Embeddings are computed on approval. |
| **03** | `answer-bank-agent-drafting` | Multi-agent pipeline that proposes new entries. Frequently asked questions that missed the bank are clustered; several agents draft answers from club data and score or vote on each other's drafts; the best draft goes to the admin site queue. **Agents propose, humans approve:** the lead keeps the final approval because agents on the same model tend to make correlated mistakes. Requires an opt-in, privacy-reviewed way to collect unanswered questions. |
| **04** | `assistant-agent-tier` | Upgrade to an agent with tools (e.g. event search, RSVP guidance) using a **Pro-tier Gemini model** and **Google ADK**. Tools mean actions, so this requires a **new threat model and security review**. |
| **05** | `abuse-hardening` *(only if needed)* | reCAPTCHA Enterprise / invisible bot check on session creation, Cloud Armor rate rules behind a load balancer. Triggered only if v1 monitoring shows abuse. |
