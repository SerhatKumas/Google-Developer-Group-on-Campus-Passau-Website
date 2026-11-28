# [Example / Template] API & Network Contracts: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Document all route handlers, authentication guards, request bodies, and error responses here before implementing code.

---

## 1. Endpoint Overview

| Method | Endpoint | Description | Auth Required | RBAC Role |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/attendance` | Returns user attendance history | Yes (Session) | `MEMBER`, `CORE_TEAM`, `LEAD` |
| `POST` | `/api/dashboard/attendance/verify` | Confirms attendee check-in token | Yes (Session) | `CORE_TEAM`, `LEAD` |

---

## 2. Request & Response Payloads

### `POST /api/dashboard/attendance/verify`

#### Request Headers
```http
Content-Type: application/json
Authorization: Bearer <session-token>
```

#### Request Body
```json
{
  "ticketToken": "PASS-8842-X",
  "eventId": "event-cloud-architecture-101"
}
```

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "data": {
    "attendanceId": "att-98124-uuid",
    "memberName": "Jane Doe",
    "status": "ATTENDED",
    "checkInTimestamp": "2026-12-15T18:02:10+01:00"
  }
}
```

---

## 3. Security & Access Control Catalog
- **Unauthorized (`401`):** Missing or expired session cookie.
- **Forbidden (`403`):** Non-organizer attempting to verify check-in tokens.
- **Conflict (`409`):** Attendee already checked in.
