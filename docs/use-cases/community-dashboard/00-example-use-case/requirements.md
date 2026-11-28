# [Example / Template] Requirements: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Define concrete Functional Requirements (FR), Non-Functional Requirements (NFR), and Given-When-Then Acceptance Criteria for the target feature before writing any implementation code.

---

## 1. Functional Requirements (FR)

- **FR-01 (Attendance Summary):** Render an overview of events where the member's status is `ATTENDED`.
- **FR-02 (Event Card Details):** Each past event item must show Title, Date, Speaker/Lead, and Topic tags.
- **FR-03 (Summary Metrics):** Display total hours attended and total sessions completed this semester.
- **FR-04 (Role Guard):** Attendance history is private to the authenticated user and Chapter Leads.

---

## 2. Non-Functional Requirements (NFR)

- **NFR-01 (GDPR Compliance):** Attendance data must be exportable in JSON/PDF format upon user request.
- **NFR-02 (Service Decoupling):** All attendance records must be requested through `src/services/dashboard.ts`. Zero direct database client imports in the component.
- **NFR-03 (React 19 Rules):** Data loading must use Server Components or React 19 Action/Transition hooks. No synchronous `setState` in `useEffect`.
- **NFR-04 (Security):** Ensure strict session identity verification on all server requests.

---

## 3. Verifiable Acceptance Criteria (Given-When-Then)

### Scenario 1: Member with recorded attendance
- **Given** an authenticated member who attended 2 workshops.
- **When** the member visits `/dashboard/history`.
- **Then** both workshops are rendered with "Attended" badges and total hours calculated.

### Scenario 2: Unauthenticated Access
- **Given** an unauthenticated visitor.
- **When** attempting to access `/dashboard/history`.
- **Then** redirect immediately to `/login` or display a session authentication error.
