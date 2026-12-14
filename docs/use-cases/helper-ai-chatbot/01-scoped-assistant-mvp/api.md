# API & Network Contracts: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review
> Envelope follows `docs/rules/04-backend-and-api.md` (`error` is a string) plus a machine-readable `code` field (approved in review).
> Contracts describe **answer-bank mode**; LLM-mode additions are in §6.

---

## 1. Endpoint Overview

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/chatbot/suggestions?locale=en` | Approved entries marked `suggested` (chips) | None (public, cacheable) |
| `POST` | `/api/chatbot/query` | Chip or free-text question → one reply | Allowed `Origin`, signed session cookie, rate limits |

Both endpoints return `404` when `CHATBOT_ENABLED=false`. Both run on the Node.js runtime (`export const runtime = "nodejs"`).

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
Headers: `Cache-Control: public, max-age=60, s-maxage=300`. No `Origin` check (see `spec.md` §3).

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
{ "locale": "en", "message": "How do I join?" }
```

### Request body — chip
```json
{ "locale": "de", "answerId": "join-community" }
```

Validation: see `ChatQueryRequestSchema` in `data-model.md`. Max body size 16 KB.

### `200 OK` — approved answer
```json
{
  "success": true,
  "data": {
    "reply": {
      "replyId": "7d1c…",
      "type": "answer",
      "source": "answer_bank",
      "answerId": "join-community",
      "text": "Joining is free and open to all University of Passau students…",
      "links": [
        { "id": "page-contact", "label": "Contact", "url": "/contact" }
      ]
    }
  },
  "meta": { "locale": "en", "remainingToday": 87 }
}
```

### `200 OK` — no approved answer
```json
{
  "success": true,
  "data": {
    "reply": {
      "replyId": "…",
      "type": "refusal",
      "source": "system",
      "text": "I don't have an approved answer for that yet. I can help with common questions about GDG on Campus Passau — or reach the team directly:",
      "links": [
        { "id": "whatsapp", "label": "WhatsApp", "url": "https://chat.whatsapp.com/…" },
        { "id": "page-contact", "label": "Contact", "url": "/contact" }
      ]
    }
  },
  "meta": { "locale": "en", "remainingToday": 86 }
}
```

### Response headers
```http
Cache-Control: no-store
Content-Type: application/json
X-Content-Type-Options: nosniff
Set-Cookie: gdg_chat_sid=…; HttpOnly; SameSite=Strict; Path=/api/chatbot; Max-Age=86400   (first request only; plus Secure in production)
Retry-After: <seconds>   (429 only)
```

---

## 4. Error Catalog

Error responses that can be shown to a visitor include a localized `fallbackReply` of type `SystemFallbackReply` (`data-model.md`). It has no `replyId` or `signature`.

```json
{
  "success": false,
  "code": "RATE_LIMIT_EXCEEDED",
  "error": "You've reached today's message limit.",
  "data": { "fallbackReply": { "type": "rate_limited", "source": "system", "text": "…", "links": [] } }
}
```

| HTTP | `code` | When | Notes |
| :--- | :--- | :--- | :--- |
| `400` | `INVALID_PAYLOAD` | Zod validation fails, both/neither `message` and `answerId` | `details` with Zod issues only in non-production |
| `403` | `FORBIDDEN_ORIGIN` | `Origin` missing or not allowlisted | |
| `404` | `NOT_FOUND` | Kill switch off, or unknown / non-approved `answerId` | |
| `413` | `PAYLOAD_TOO_LARGE` | Body > 16 KB | |
| `415` | `UNSUPPORTED_MEDIA_TYPE` | Not `application/json` | |
| `429` | `RATE_LIMIT_EXCEEDED` | Session daily, IP burst or IP new-session limit | `Retry-After` set; same message for all three |
| `503` | `CHATBOT_UNAVAILABLE` | Fail closed: rate-limit store error or timeout | Reason only in logs |
| `500` | `INTERNAL_ERROR` | Unexpected exception | Generic message; stack trace only in logs |

**Never returned to clients:** match scores, prompt contents, stack traces.

---

## 5. Example Flow

```mermaid
sequenceDiagram
    participant B as Browser
    participant R as /api/chatbot/query
    participant S as Supabase
    B->>R: POST { locale, message }
    R->>S: increment_rate_limit (session, ip)
    S-->>R: counts
    R->>R: match against approved answer bank
    R-->>B: 200 { reply }
```

---

## 6. LLM Mode Additions (not part of Phase 1)
- Request accepts `history` (max 6 turns); bot turns carry `replyId` and `signature`.
- Replies may have `source: "llm"` and carry `signature`; event links use `event:<slug>`.
- A request blocked by Model Armor returns the same body as a scope refusal.
- `503 CHATBOT_UNAVAILABLE` also covers the global daily cap and Model Armor / Vertex AI failures.
