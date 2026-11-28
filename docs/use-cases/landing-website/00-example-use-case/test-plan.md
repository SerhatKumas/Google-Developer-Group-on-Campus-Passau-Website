# [Example / Template] Test & Verification Plan: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail unit, integration, edge cases, and deterministic verification commands here.

---

## 1. Test Scenarios

| Test Case ID | Target | Condition | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-01** | `EventCountdownBanner` | Active event in future | Renders countdown with correct days/hours |
| **TC-02** | `EventCountdownBanner` | Event starts in 0 seconds | Displays "Happening Now" badge |
| **TC-03** | `formatBerlinDateTime` | Formats ISO string | Outputs deterministic Europe/Berlin timezone date |
| **TC-04** | SSR Hydration | Render on server vs client | Zero hydration error / mismatch in console |

---

## 2. Deterministic Verification Commands
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code must be `0`.
