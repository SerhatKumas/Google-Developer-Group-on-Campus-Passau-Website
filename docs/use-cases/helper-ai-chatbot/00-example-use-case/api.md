# [Example / Template] API & Network Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Document all HTTP route handlers, Server-Sent Events (SSE) streaming contracts, headers, status codes, and error envelopes here before implementing routes.

---

## 1. Endpoint Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/chatbot/suggestions` | Retrieves localized suggestion chips | No |
| `POST` | `/api/chatbot/query` | Submits user prompt and streams LLM response | No (Rate Limited) |

---

## 2. Request & Response Envelopes

### `GET /api/chatbot/suggestions?locale=en`

#### Headers
```http
Accept: application/json
```

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": [
    {
      "id": "sug-01",
      "label": "Next Workshops",
      "prompt": "What workshops are scheduled for this month?",
      "category": "events"
    }
  ],
  "meta": {
    "locale": "en",
    "total": 1
  }
}
```

---

## 3. Error Handling Catalog

| HTTP Code | Error Code | Scenario | Sample Response Envelope |
| :--- | :--- | :--- | :--- |
| `400` | `INVALID_QUERY_PAYLOAD` | Body fails Zod validation | `{"success": false, "error": {"code": "INVALID_QUERY_PAYLOAD", "message": "Prompt cannot be empty"}}` |
| `429` | `RATE_LIMIT_EXCEEDED` | Client sent > 10 req/min | `{"success": false, "error": {"code": "RATE_LIMIT_EXCEEDED", "message": "Too many requests. Please wait a minute."}}` |
| `500` | `CHATBOT_SERVICE_ERROR` | Upstream model failure | `{"success": false, "error": {"code": "CHATBOT_SERVICE_ERROR", "message": "Unable to process query at this time."}}` |
