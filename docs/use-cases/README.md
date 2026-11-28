# Use-Case First Development — GDG on Campus Passau

> **Core Operating Principle:** No code shall be written by any human engineer or AI coding agent without an approved specification and use case documented under this directory.

---

## 🏛️ Project Categories

All features and developments fall into one of **3 core projects**:

```text
docs/use-cases/
├── README.md                          # Master overview & specification protocol
│
├── helper-ai-chatbot/                 # Project 1: Landing Website AI Chatbot
│   ├── README.md
│   └── 00-example-use-case/           # Blueprint template for new chatbot features
│       ├── description.md             # Overview, user persona, problem & scope
│       ├── requirements.md            # Functional, non-functional, acceptance criteria
│       ├── spec.md                    # Architecture, API routes, data schemas, safety
│       ├── data-model.md              # Entity interfaces, Zod schemas, state lifecycle & fixtures
│       ├── api.md                     # Route handlers, SSE streams, payloads & error catalog
│       ├── ui-ux.md                   # Component tree, ASCII wireframes, tokens & a11y
│       ├── test-plan.md               # Unit/integration test matrix & edge cases
│       └── tasks.md                   # Phase-by-phase implementation checklist
│
├── landing-website/                   # Project 2: Main Landing Website Development
│   ├── README.md
│   └── 00-example-use-case/           # Blueprint template for landing website features
│       ├── description.md
│       ├── requirements.md
│       ├── spec.md
│       ├── data-model.md
│       ├── api.md
│       ├── ui-ux.md
│       ├── test-plan.md
│       └── tasks.md
│
└── community-dashboard/               # Project 3: Internal & External Community Dashboard
    ├── README.md
    └── 00-example-use-case/           # Blueprint template for dashboard features
        ├── description.md
        ├── requirements.md
        ├── spec.md
        ├── data-model.md
        ├── api.md
        ├── ui-ux.md
        ├── test-plan.md
        └── tasks.md
```

---

## 📋 The 8 Standard Specification Files

Every feature folder (`docs/use-cases/<category>/<use-case-slug>/`) uses the following standardized specification suite:

### Core Foundation Triad:
1. **`description.md`**
   - High-level summary of the initiative.
   - Target user personas (Student, Organizer, Partner, etc.).
   - Problem statement and motivation.
   - Value proposition and measurable success metrics.
   - Scope boundaries (**In-Scope** vs. **Out-of-Scope**).

2. **`requirements.md`**
   - **Functional Requirements (FR):** Feature capabilities and user interactions.
   - **Non-Functional Requirements (NFR):** Performance, React 19 safety, i18n parity, and accessibility (WCAG 2.1 AA).
   - **Acceptance Criteria (Given-When-Then):** Verifiable scenarios for QA.

3. **`spec.md`**
   - **Technical Architecture:** High-level system design and component topology.
   - **Core Schemas & Services:** Service methods and decoupled data flows.
   - **Compliance:** Brand tokens, dark mode, and security boundaries.

### Specialized Engineering Helper Files:
4. **`data-model.md`**
   - Database / storage entity models and TypeScript interfaces.
   - Complete Zod validation schemas.
   - Mermaid state-transition or entity-relationship diagrams (ERD).
   - Realistic mock fixture datasets for development and testing.

5. **`api.md`**
   - HTTP route handlers, query params, and Server-Sent Events (SSE) streaming contracts.
   - Request and response payload envelopes (`{ success, data, meta }`).
   - Exhaustive error code catalog (e.g. `400 BAD_REQUEST`, `401 UNAUTHORIZED`, `429 RATE_LIMITED`).

6. **`ui-ux.md`**
   - Component hierarchy tree (Server Components vs. Leaf Client Components).
   - ASCII wireframes and responsive layouts (desktop, mobile).
   - Official Google Material 3 tokens (`--google-blue`, etc.) and rounded pill shapes.
   - Accessibility contract: ARIA roles, live regions, keyboard navigation (`Tab`, `Enter`).

7. **`test-plan.md`**
   - Testing matrix: Unit tests, integration tests, and accessibility audit targets.
   - Edge case handling matrix (network latency, malformed inputs, empty states).
   - Deterministic verification commands (`npm run audit`, `npm run lint`, `npm run build`).

8. **`tasks.md`**
   - Step-by-step engineering roadmap broken into phases (Phase 1: Setup, Phase 2: Services, Phase 3: APIs, Phase 4: UI, Phase 5: Verification).
   - Actionable checklist with `[ ]` checkboxes for tracking completion.

---

## ⚡ Agent Protocol: The 3-Step Workflow

When tasked with creating or altering a feature, AI agents (Antigravity, Cursor, Claude Code, Copilot) MUST follow this sequence:

1. **Phase 1: Specifying (Before Writing Code)**
   - Create or locate the use case folder under `docs/use-cases/<category>/<feature-name>/`.
   - Copy `00-example-use-case/` as the starting template and populate the specification files.
2. **Phase 2: Scoped Implementation**
   - Work on an isolated branch (`feat/<scope>-<name>`).
   - Implement according to the verified specifications following the `tasks.md` checklist.
3. **Phase 3: Verification & Audit**
   - Run `npm run audit:use-cases` to ensure specifications are complete and compliant.
   - Run full deterministic checks: `npm run audit && npm run lint && npm run build`.
