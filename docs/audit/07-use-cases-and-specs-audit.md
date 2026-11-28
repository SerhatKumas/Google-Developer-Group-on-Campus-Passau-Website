# Audit Module 07: Use Cases & Specifications Audit

> **Agent Instruction:** You are acting as the Product Architecture & Specification Auditor. Verify that every feature, service, and application enhancement in the codebase is backed by complete, compliant use case documentation and helper files under `docs/use-cases/`.

---

## 🎯 Audit Objectives
1. Verify presence of root `docs/use-cases/` directory and `README.md`.
2. Confirm the 3 mandatory project categories exist:
   - `docs/use-cases/helper-ai-chatbot/`
   - `docs/use-cases/landing-website/`
   - `docs/use-cases/community-dashboard/`
3. Ensure each project category contains its own `README.md` defining its scope and active use cases.
4. Validate that `00-example-use-case` in each category contains the complete **8-file specification suite**:
   - `description.md` (High-level summary, target personas, problem statement, scope)
   - `requirements.md` (Functional requirements, non-functional requirements, acceptance criteria)
   - `spec.md` (Technical architecture, core schemas, service methods, tokens)
   - `data-model.md` (Entity interfaces, Zod schemas, state diagrams, mock fixtures)
   - `api.md` (Route handlers, SSE streaming contracts, envelopes & error catalog)
   - `ui-ux.md` (Component hierarchy, wireframes, brand tokens & a11y specifications)
   - `test-plan.md` (Unit/integration test matrix & edge case handling)
   - `tasks.md` (Phased engineering task checklist)
5. Ensure none of the specification files are empty or unpopulated placeholders.

---

## 🔍 Step-by-Step Inspection Checklist for the Agent

### Step 1: Directory & Category Verification
Inspect `docs/use-cases/`:
- **Pass Criteria:**
  - `docs/use-cases/README.md` exists.
  - Directories `helper-ai-chatbot`, `landing-website`, and `community-dashboard` exist.
- **Fail Criteria:** Missing directory or unauthorized top-level category naming.

### Step 2: Category Documentation
Inspect each category directory:
- **Pass Criteria:**
  - `docs/use-cases/helper-ai-chatbot/README.md` exists.
  - `docs/use-cases/landing-website/README.md` exists.
  - `docs/use-cases/community-dashboard/README.md` exists.

### Step 3: Blueprint & Use Case Completeness
For every folder inside each category:
- **Pass Criteria:**
  - `00-example-use-case` must contain all 8 files (`description.md`, `requirements.md`, `spec.md`, `data-model.md`, `api.md`, `ui-ux.md`, `test-plan.md`, `tasks.md`).
  - Active feature folders must contain at minimum the foundational triad (`description.md`, `requirements.md`, `spec.md`), and include relevant helper files when applicable.
  - All files must exceed 50 bytes and contain real structured specifications.

---

## 🤖 Automated Counterpart Command
Run the automated test runner:
```bash
npm run audit:use-cases
```

---

## 📝 Expected Audit Output Format
- **Root Use Cases Directory:** `[pass/fail]`
- **Project Categories Existence (Chatbot, Landing, Dashboard):** `[pass/fail]`
- **Category READMEs:** `[pass/fail]`
- **8-File Specification Suite Verification:** `[pass/fail]`
