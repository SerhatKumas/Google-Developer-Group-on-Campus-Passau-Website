# UI/UX & Design Specifications: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review

---

## 1. Component Hierarchy

```text
app/layout.tsx (Server Component)
  └── ChatbotLoader            'use client' — next/dynamic(ssr: false), renders nothing if CHATBOT_ENABLED is false
        └── ChatbotWidget      'use client' — open/closed state, conversation state
              ├── ChatbotLauncher        floating round button, bottom-right
              └── ChatbotPanel           role="dialog"
                    ├── ChatbotHeader            title, "Auto" badge, close button
                    ├── ChatbotDisclosure        "Automated assistant · team-approved answers · Privacy"
                    ├── ChatbotMessages          role="log", aria-live="polite"
                    │     ├── ChatbotMessage     user / bot bubble (plain text) + ChatbotLinks
                    │     └── ChatbotThinking    typing indicator
                    ├── ChatbotSuggestions       role="group" chips (from /api/chatbot/suggestions)
                    └── ChatbotInput             textarea (max 500) + char counter + send button
```

- The widget code is **lazy-loaded** after the page is interactive, so it doesn't affect LCP.
- Conversation state lives only in client memory (lost on reload). Nothing is written to `localStorage` in v1.
- No `setState` inside `useEffect`; sending uses an event handler + `useTransition`.

---

## 2. Wireframes

### Desktop (panel 380 × 600 px, anchored bottom-right, 24 px offset)

```text
                                   +--------------------------------------+
                                   | ✦ GDG Passau Assistant   [Auto]  [X] |
                                   | Automated · team-approved answers ·  |
                                   | Privacy                              |
                                   +--------------------------------------+
                                   |  Bot: Hi! 👋 Ask me about GDG on      |
                                   |  Campus Passau, our events or team.  |
                                   |                                      |
                                   |  [How do I join?] [Our channels]     |
                                   |  [Next events]    [Who's the team?]  |
                                   |                                      |
                                   |              You: Is it free? ──┐    |
                                   |                                      |
                                   |  Bot: ● ● ●                          |
                                   |                                      |
                                   +--------------------------------------+
                                   | [ Ask a question…          ] 0/500 ➤ |
                                   +--------------------------------------+
                                                                    ( 💬 )
```

### Mobile (< 640 px): panel is full-screen; launcher hidden while open; input pinned above the keyboard (`100dvh`).

---

## 3. Waiting State

Answer-bank replies are fast. A typing indicator appears only if a reply takes longer than 300 ms.

- **Three bouncing dots** in Google colors (blue → red → yellow → green cycle).
- `prefers-reduced-motion: reduce` → no bouncing, static "Typing…" / "Schreibt…" text.
- Screen readers get a single announcement ("Assistant is typing").
- The send button and chips are disabled while waiting (prevents double submits).

**LLM mode only:** the wait is 1–5 s, so a short localized message rotates every ~1.5 s under the dots ("Asking the Inn river…" / "Ich frage den Inn…", "Checking with the core team…" / "Ich frage das Core-Team…"), switching to "Still working on it…" after 6 s. Rotating text is `aria-hidden`.

---

## 4. Message Types & Rendering

| Reply type | Visual |
| :--- | :--- |
| `answer` | Default bot bubble; link buttons below the text |
| `refusal` | Same bubble, friendly tone, channel links |
| `fallback` | Bubble with a subtle info icon; channel links |
| `rate_limited` | Inline notice; input disabled with "Come back tomorrow, or reach us here:" + links |

- **Text is rendered as plain text** (preserving line breaks). No Markdown or HTML rendering in v1, and no `dangerouslySetInnerHTML`.
- Links come only from the structured `links` array and render as pill buttons. External links: `target="_blank" rel="noopener noreferrer"`; internal routes use `next/link`.

---

## 5. Google Brand Tokens & Theming

- Launcher: `bg-[var(--google-blue)]`, white icon, `rounded-full`, shadow; hover scale 1.05.
- Panel: surface and border from the existing theme tokens (light / dark mode). **No arbitrary hex values.**
- User bubble: `bg-[var(--google-blue)]` with white text; bot bubble: theme surface-variant.
- Chips: `rounded-full`, outline using theme border; hover/focus border `var(--google-blue)`.
- "Auto" badge ("AI" in LLM mode): small pill using `var(--google-green)`.
- Thinking dots: `var(--google-blue)`, `var(--google-red)`, `var(--google-yellow)`, `var(--google-green)`.
- Panel open/close via `framer-motion` (already a dependency), disabled under reduced motion.

---

## 6. Accessibility (WCAG 2.1 AA)

- Launcher: `<button aria-label="Open GDG Passau assistant" aria-expanded aria-controls="chatbot-panel">`.
- Panel: `role="dialog" aria-modal="true" aria-labelledby` header title; focus moves to the input on open; **focus trap** while open; `Esc` closes and returns focus to the launcher.
- Messages: `role="log" aria-live="polite"`; each bot message is announced once when it arrives.
- Chips: `role="group" aria-label="Suggested questions"`; `Tab` into the group, `Enter`/`Space` to activate.
- Input: visible label (sr-only acceptable), live character counter announced only near the limit (≥ 450).
- Contrast ≥ 4.5:1 in both themes; touch targets ≥ 44 × 44 px.

---

## 7. Localization

- All UI strings (welcome, disclosure, placeholders, waiting state, no-match/limit/fallback text) are added to `src/i18n/translations/en.ts` and `de.ts` with key parity (enforced by `npm run audit:i18n`).
- The `locale` sent to the API comes from `useLanguage()`.
