# [Example / Template] API & Network Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Document all HTTP route handlers, payload contracts, and error responses here before implementing routes.

---

## 1. Endpoint Overview

| Method | Endpoint | Description | Cache / Revalidation |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/events/next-flagship` | Returns nearest upcoming event for countdown banner | Revalidate: 60s (ISR) |

---

## 2. Request & Response Envelopes

### `GET /api/events/next-flagship`

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "slug": "coffee-and-tech-cloud-architecture-101",
    "title": "Coffee & Tech: Cloud Architecture 101",
    "startDateIso": "2026-12-15T18:00:00+01:00",
    "location": "ITZ 017"
  },
  "meta": {
    "serverTime": "2026-11-28T23:00:00Z"
  }
}
```

#### No Events Available (`200 OK` with null data)
```json
{
  "success": true,
  "data": null,
  "meta": {
    "message": "No future events currently scheduled."
  }
}
```
