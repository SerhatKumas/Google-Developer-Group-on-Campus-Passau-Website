# Rule 06: Use Case & Specification First (Specification Before Implementation)

> **Mandatory Rule:** Before writing any code, modifying schemas, or creating components for any new feature or system enhancement, human developers and AI agents MUST create or update the use case specification files in `docs/use-cases/`.

---

## 1. Core Principles

1. **No Code Without a Spec:** Never start coding on an un-specced feature. If a feature or request touches one of the 3 projects, its use case folder and specification files must be authored first.
2. **Deterministic Folder Structure:** Use case specifications are organized strictly into 3 project categories under `docs/use-cases/`:
   - `docs/use-cases/helper-ai-chatbot/` (Project 1: Helper AI Chatbot on landing website)
   - `docs/use-cases/landing-website/` (Project 2: Landing Website Development)
   - `docs/use-cases/community-dashboard/` (Project 3: Internal & External Community Dashboard)
3. **Standardized Specification Suite:** Every use case folder (`docs/use-cases/<category>/<use-case-slug>/`) contains:
   - **`description.md`**: High-level summary, target user personas, problem statement, business/community value, scope.
   - **`requirements.md`**: Functional requirements (FR), non-functional requirements (NFR), and acceptance criteria.
   - **`spec.md`**: Technical architecture, core schemas, service methods, UI tokens, and test plan.
   - **`data-model.md`**: Detailed TypeScript interfaces, Zod schemas, state diagrams, and mock fixtures.
   - **`api.md`**: Route handlers, streaming contracts, request/response envelopes, and error codes.
   - **`ui-ux.md`**: Component tree, responsive wireframes, design tokens, and accessibility specifications.
   - **`test-plan.md`**: Unit/integration test matrix, edge cases, and deterministic verification commands.
   - **`tasks.md`**: Granular phased checklist (`[ ]`) guiding step-by-step engineering execution.

---

## 2. Directory Hierarchy

```text
docs/use-cases/
├── README.md
├── helper-ai-chatbot/
│   ├── README.md
│   └── 00-example-use-case/
│       ├── description.md
│       ├── requirements.md
│       ├── spec.md
│       ├── data-model.md
│       ├── api.md
│       ├── ui-ux.md
│       ├── test-plan.md
│       └── tasks.md
├── landing-website/
│   ├── README.md
│   └── 00-example-use-case/
│       ├── description.md
│       ├── requirements.md
│       ├── spec.md
│       ├── data-model.md
│       ├── api.md
│       ├── ui-ux.md
│       ├── test-plan.md
│       └── tasks.md
└── community-dashboard/
    ├── README.md
    └── 00-example-use-case/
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

## 3. Agent Protocol

When an AI agent (Antigravity, Cursor, Claude Code, GitHub Copilot) receives a prompt to build, update, or refactor a feature:
1. **Locate or Create the Use Case:**
   - Determine which of the 3 project categories applies (`helper-ai-chatbot`, `landing-website`, or `community-dashboard`).
   - If no use case exists, copy `00-example-use-case/` to `docs/use-cases/<category>/<feature-name>/` and fill out the files before writing code.
2. **Review Constraints:**
   - Ensure the spec respects the core directives:
     - Branch Isolation: Scoped branch (`feat/*`, `fix/*`).
     - React 19: No synchronous `setState` in `useEffect`.
     - Next.js: No raw `<script>` tags, positioned parents for `<Image fill>`.
     - Service Layer: Decoupled services, zero direct DB queries in UI.
     - Design: Google brand tokens (`--google-blue`, etc.).
3. **Verify Compliance:**
   - Run `npm run audit:use-cases` (or `npm run audit`) to ensure the use case files are valid and complete.
