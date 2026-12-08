# API & Network Contracts: Scoped Assistant MVP (01)

> **Status:** Draft — awaiting lead review
> Envelope follows `docs/rules/04-backend-and-api.md` (`error` is a string) plus a machine-readable `code` field. See open question 2 in `spec.md`.

---

## 1. Endpoint Overview

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/chatbot/suggestions?locale=en` | Approved answer-bank entries marked `suggested` (chips) | None (cacheable, origin-checked) |
| `POST` | `/api/chatbot/query` | Chip or free-text question → one buffered, screened reply | None for visitors; signed session cookie + rate limits |

Both endpoints return `404` when `CHATBOT_ENABLED=false` (kill switch). Both routes run on the Node.js runtime (`export const runtime = "nodejs"`) because they use Google Cloud client libraries.

---

## 2. `GET /api/chatbot/suggestions`

### Query
| Param | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| `locale` | `en \| de` | yes | Invalid → `400` |

### `200 OK`
```json
{
  "success": true,
  "data": [
    { "answerId": "join-community", "label": "How do I join?" },
    { "answerId": "social-channels", "label": "Our channels" }
  ]
}
```
Headers: `Cache-Control: public, max-age=300, s-maxage=3600`.

---

## 3. `POST /api/chatbot/query`

### Request headers
```http
Content-Type: application/json
Origin: https://gdgpassau.de
Cookie: gdg_chat_sid=<uuid>.<hmac>     (absent on first request)
```

### Request body — free text
```json
{
  "locale": "en",
  "message": "When is the next workshop?",
  "history": [
    { "role": "user", "text": "Hi, what is GDG Passau?" },
    {
      "role": "model",
      "text": "GDG on Campus Passau is a student-led tech community…",
      "replyId": "0b6a7c2e-1f7e-4c55-9a51-3f7c1d2a9e10",
      "signature": "q3J8…43 chars…"
    }
  ]
}
```

### Request body — chip
```json
{ "locale": "de", "answerId": "join-community" }
```

Validation: see `ChatQueryRequestSchema` in `data-model.md`. Max body size 16 KB.

### `200 OK` — answer
```json
{
  "success": true,
  "data": {
    "reply": {
      "replyId": "7d1c…",
      "type": "answer",
      "source": "llm",
      "text": "The next workshop is \"Intro to Gemini APIs\" on Thu, 17 Dec 2026, 18:00 in room ITZ SR 001.",
      "links": [
        { "id": "event:intro-to-gemini-apis", "label": "Event details", "url": "/events/intro-to-gemini-apis" }
      ],
      "signature": "…"
    }
  },
  "meta": { "locale": "en", "remainingToday": 87 }
}
```

### `200 OK` — refusal (out of scope **or** blocked by Model Armor)
Both cases return the same body so attackers can't tell which layer stopped them.
```json
{
  "success": true,
  "data": {
    "reply": {
      "replyId": "…",
      "type": "refusal",
      "source": "system",
      "text": "I can only help with questions about GDG on Campus Passau, our events and team, and studying in Passau. For anything else, feel free to reach out to us directly!",
      "links": [
        { "id": "whatsapp", "label": "WhatsApp", "url": "https://chat.whatsapp.com/…" },
        { "id": "page-contact", "label": "Contact", "url": "/contact" }
      ],
      "signature": "…"
    }
  },
  "meta": { "locale": "en", "remainingToday": 86 }
}
```

### Response headers (all responses)
```http
Cache-Control: no-store
Content-Type: application/json
X-Content-Type-Options: nosniff
Set-Cookie: gdg_chat_sid=…; HttpOnly; Secure; SameSite=Strict; Path=/api/chatbot; Max-Age=86400   (first request only)
Retry-After: <seconds>   (429 only)
```

---

## 4. Error Catalog

Error responses still include a localized, user-safe `fallbackReply` so the UI can always show something helpful.

```json
{
  "success": false,
  "code": "RATE_LIMIT_EXCEEDED",
  "error": "You've reached today's message limit.",
  "data": { "fallbackReply": { "type": "rate_limited", "source": "system", "text": "…", "links": [ … ] } }
}
```

| HTTP | `code` | When | Notes |
| :--- | :--- | :--- | :--- |
| `400` | `INVALID_PAYLOAD` | Zod validation fails, both/neither `message` and `answerId` | `details` with Zod issues only in non-production |
| `403` | `FORBIDDEN_ORIGIN` | `Origin` not allowlisted | |
| `404` | `NOT_FOUND` | Kill switch off, or unknown / non-approved `answerId` | |
| `413` | `PAYLOAD_TOO_LARGE` | Body > 16 KB | |
| `415` | `UNSUPPORTED_MEDIA_TYPE` | Not `application/json` | |
| `429` | `RATE_LIMIT_EXCEEDED` | Session daily, IP burst or IP new-session limit | `Retry-After` set; same message for all three |
| `503` | `CHATBOT_UNAVAILABLE` | Global daily cap reached, **or** fail-closed (Model Armor / Vertex AI / Firestore error or timeout) | Same body for both; reason only in logs |
| `500` | `INTERNAL_ERROR` | Unexpected exception | Generic message; stack trace only in logs |

**Never returned to clients:** Model Armor verdict details, similarity scores, model names, prompt contents, stack traces.

---

## 5. Example Flow (sequence)

```mermaid
sequenceDiagram
    participant B as Browser
    participant R as /api/chatbot/query
    participant F as Firestore
    participant M as Model Armor
    participant V as Vertex AI
    B->>R: POST { message, history }
    R->>F: increment limits (session, ip)
    R->>M: sanitizeUserPrompt
    M-->>R: ok
    R->>V: embed(message)
    V-->>R: vector (no bank match)
    R->>F: increment global cap
    R->>V: generateContent (structured)
    V-->>R: { inScope, answer, linkIds }
    R->>M: sanitizeModelResponse
    M-->>R: ok
    R-->>B: 200 { reply }
```
