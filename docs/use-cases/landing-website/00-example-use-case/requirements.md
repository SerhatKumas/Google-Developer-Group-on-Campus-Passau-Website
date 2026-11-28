# [Example / Template] Requirements: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Define concrete Functional Requirements (FR), Non-Functional Requirements (NFR), and Given-When-Then Acceptance Criteria for the target feature before writing any implementation code.

---

## 1. Functional Requirements (FR)

- **FR-01 (Banner Placement):** Render the countdown banner above or inside the hero section on the homepage.
- **FR-02 (Data Sourcing):** Fetch the next chronological event from `src/services/events.ts`.
- **FR-03 (Live Ticking):** Display Days, Hours, and Minutes remaining until the event start time.
- **FR-04 (Expiration State):** When the countdown reaches zero, smoothly transition the badge to *"Happening Now"* or remove the banner.
- **FR-05 (i18n):** All labels ("Days", "Hours", "Minutes", "Register Now") must be translated in `en.json` and `de.json`.

---

## 2. Non-Functional Requirements (NFR)

- **NFR-01 (Hydration Mismatch Prevention):** Dates must be formatted deterministically using Europe/Berlin timezone helper from `src/lib/utils.ts`.
- **NFR-02 (React 19 Rule):** Interval timer must update state cleanly without calling `setState` synchronously within the top-level body of `useEffect`.
- **NFR-03 (Performance):** Zero layout shift (CLS = 0) when the banner mounts or loads.
- **NFR-04 (Design System):** Use Google design tokens (`--google-blue`, rounded pill badges).

---

## 3. Verifiable Acceptance Criteria (Given-When-Then)

### Scenario 1: Active Countdown
- **Given** an upcoming event is scheduled 3 days from now.
- **When** the user loads `https://gdgpassau.de`.
- **Then** the banner shows the event name, *"3d 0h remaining"*, and a link to `/events/[slug]`.

### Scenario 2: No Upcoming Events
- **Given** no future events exist in `src/services/events.ts`.
- **When** the user loads the homepage.
- **Then** the countdown banner is omitted cleanly without rendering empty containers or errors.
