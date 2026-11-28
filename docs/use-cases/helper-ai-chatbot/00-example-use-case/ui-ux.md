# [Example / Template] UI/UX & Design Specifications: <Feature Name>

> **Notice for Developers & AI Agents:** This is an **example and blueprint template** (`00-example-use-case`). Detail component hierarchy, responsive layouts, design tokens, micro-interactions, and accessibility criteria here.

---

## 1. Component Hierarchy

```text
ChatbotDrawer (dialog modal container)
  └── ChatbotHeader (branding, close icon)
  └── ChatbotMessages (scrollable message history)
  └── ChatbotSuggestionsContainer (horizontal scroll / flex wrap)
        └── ChatbotPillButton (interactive keyboard-accessible pill)
  └── ChatbotInputForm (textarea + submit button)
```

---

## 2. Wireframe & Visual Layout

```text
+------------------------------------------------------+
|  💬 GDG Passau AI Assistant                      [X] |
+------------------------------------------------------+
|  Bot: Welcome! How can I help you today?             |
|                                                      |
|  [⚡ Next Workshops]  [🚀 Join Community]  [💡 FAQ]   |
|                                                      |
+------------------------------------------------------+
|  [ Ask a question...                      ] [ Send ] |
+------------------------------------------------------+
```

---

## 3. Google Brand Tokens & Theming
- **Pill Inactive:** `bg-[#1E1F23]` border `border-[#2D2E33]` text-zinc-300 hover:text-white
- **Pill Hover / Focus:** `border-[var(--google-blue)]` with subtle blue glow `shadow-[0_0_12px_rgba(66,133,244,0.15)]`
- **Pill Active:** `bg-[var(--google-blue)]` text-white
- **Border Radius:** `rounded-full` (Strict Google pill convention)

---

## 4. Accessibility (WCAG 2.1 AA)
- **Role:** Group marked with `role="group"` and `aria-label="Suggested questions"`.
- **Keyboard Navigation:** `Tab` moves into pill group; `ArrowLeft` / `ArrowRight` cycles through pills; `Enter` or `Space` activates the pill.
- **Contrast Ratio:** Text on pill surface exceeds 4.5:1.
