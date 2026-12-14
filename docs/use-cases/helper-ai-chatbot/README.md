# Project 1: Helper AI Chatbot

> **Scope:** The embedded AI Assistant on the GDG on Campus Passau landing website. It answers visitor questions, provides event details, guides students on joining, and assists campus partners.

---

## 🎯 Project Overview

The **Helper AI Chatbot** serves as a 24/7 intelligent guide for students, faculty, and visitors at University of Passau.

### Key Capabilities:
- **Event Information:** Instant answers regarding upcoming workshops, hackathons, and speaker sessions.
- **Onboarding & FAQ:** Guiding students on how to join the GDG chapter, tech stack information, and community guidelines.
- **Multilingual Support:** Seamless English and German conversational capability matching the site's i18n system.
- **Strict Grounding:** Zero hallucinations; responses are strictly grounded in GDG verified data sources.

---

## 📁 Active & Example Use Cases

> **Rule for Contributors & AI Agents:** Never start coding a feature without first creating its numbered use case folder (e.g. `01-feature-name/`) containing `description.md`, `requirements.md`, and `spec.md`. Duplicate `00-example-use-case/` as your starting blueprint.

| Slug | Feature Name | Status |
| :--- | :--- | :--- |
| **[`00-example-use-case`](./00-example-use-case/)** | [Template / Blueprint] Example Use Case Specification | Reference Template |
| **[`01-scoped-assistant-mvp`](./01-scoped-assistant-mvp/)** | Scoped Assistant MVP: approved answer bank only ($0, no external AI calls), rate limiting; Gemini fallback gated for later | Draft — In Review |
| `02-answer-bank-admin` | Lead-only admin site (IAP + Firestore) to approve answer-bank entries | Planned |
| `03-answer-bank-agent-drafting` | Multi-agent drafting & voting of new entries; human approves | Planned (idea) |
| `04-assistant-agent-tier` | Pro model + ADK agent with tools; requires new security review | Planned (idea) |
