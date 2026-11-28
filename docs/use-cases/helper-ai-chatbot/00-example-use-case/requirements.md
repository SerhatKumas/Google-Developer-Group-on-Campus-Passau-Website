# [Example / Template] Requirements: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Define concrete Functional Requirements (FR), Non-Functional Requirements (NFR), and Given-When-Then Acceptance Criteria for the target feature before writing any implementation code.

---

## 1. Functional Requirements (FR)

- **FR-01 (Primary Flow):** The system must present prompt suggestion chips below the chatbot welcome greeting.
- **FR-02 (User Interaction):** Clicking a suggestion chip must immediately dispatch the query as a user message.
- **FR-03 (Dynamic Relevance):** Chips must reference real upcoming events or community onboarding topics.
- **FR-04 (Bilingual Support):** Chips must render in English when `locale === 'en'` and German when `locale === 'de'`.

---

## 2. Non-Functional Requirements (NFR)

- **NFR-01 (React 19 Rule):** State changes must occur via direct event handlers or React 19 Action hooks. NEVER call `setState` synchronously within a `useEffect` body.
- **NFR-02 (Performance):** Chip rendering and interaction must complete in < 16ms (60 FPS, no layout shifts).
- **NFR-03 (Accessibility - a11y):** All chips must be keyboard-focusable (`Tab`), announceable via screen readers, and support `Enter` / `Space` activation.
- **NFR-04 (Design System):** Chips must use official Google brand tokens (`--google-blue`, etc.) and rounded pill shapes (`rounded-full`).

---

## 3. Verifiable Acceptance Criteria (Given-When-Then)

### Scenario 1: Interacting with an Example Chip
- **Given** the user opens the AI Chatbot drawer on the landing page.
- **When** the user clicks the *"Upcoming Workshops"* suggestion pill.
- **Then** the pill query is submitted, the conversation stream begins, and relevant workshop details are rendered.

### Scenario 2: Locale Switching
- **Given** the site locale is toggled to German (`de`).
- **When** the chatbot drawer opens.
- **Then** suggestion pills are rendered in German (e.g. *"Nächste Workshops"*).
