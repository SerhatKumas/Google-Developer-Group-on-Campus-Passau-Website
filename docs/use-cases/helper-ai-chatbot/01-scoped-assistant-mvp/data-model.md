# Data Model & Contracts: Scoped Assistant MVP (01)

> **Status:** Draft — revised after lead review

---

## 1. TypeScript Interfaces

```typescript
export type ChatLocale = "en" | "de";

export type AnswerBankCategory = "onboarding" | "socials" | "about" | "team" | "contact" | "passau-uni";

export type AnswerBankStatus = "draft" | "approved"; // v2 (use case 02) adds "archived"

/** Allowlisted link IDs — resolved server-side from siteConfig / internal routes. */
export type LinkId =
  | "whatsapp" | "bevy" | "linkedin" | "instagram" | "github" | "email"
  | "page-contact" | "page-team" | "page-events" | "page-partners" | "page-privacy";

export interface ChatLink {
  id: LinkId | `event:${string}`; // event:<slug> → /events/<slug>
  label: string;
  url: string;                    // always produced by the server from the allowlist
}

export interface AnswerBankEntry {
  id: string;                                  // "join-community"
  category: AnswerBankCategory;
  status: AnswerBankStatus;
  suggested: boolean;                          // shown as a chip
  chipLabel?: { en: string; de: string };      // required if suggested
  questions: { en: string[]; de: string[] };   // several phrasings per language
  answer: { en: string; de: string };
  linkIds: LinkId[];
  approvedBy?: string;                         // GitHub handle of approver (required when approved)
  approvedAt?: string;                         // ISO date (required when approved)
}

export type ChatTurnRole = "user" | "model";

export interface ChatTurn {
  role: ChatTurnRole;
  text: string;
  replyId?: string;    // model turns only
  signature?: string;  // model turns only — HMAC, verified server-side
}

export type ReplyType = "answer" | "refusal" | "fallback" | "rate_limited";
export type ReplySource = "answer_bank" | "llm" | "system";

/** A reply to a processed request (200 OK). */
export interface ChatReply {
  replyId: string;
  type: ReplyType;
  source: ReplySource;
  text: string;
  links: ChatLink[];
  answerId?: string;   // set when source === "answer_bank"
  signature?: string;  // LLM mode only
}

/** Sent as `data.fallbackReply` on errors (api.md §4): no replyId, no signature. */
export interface SystemFallbackReply {
  type: "fallback" | "rate_limited";
  source: "system";
  text: string;
  links: ChatLink[];
}

/** Gemini structured output (responseSchema) — LLM mode only */
export interface LlmStructuredAnswer {
  inScope: boolean;
  answer: string;
  linkIds: string[];   // validated against LinkId / event slugs after generation
}

export type ChatOutcome =
  | "chip" | "bank_hit" | "no_match" | "rate_limited" | "fail_closed"
  | "llm_answer" | "refused_scope" | "blocked_armor" | "global_cap"; // LLM mode

/** Supabase table: chatbot_rate_limits */
export interface RateLimitCounter {
  key: string;
  count: number;
  expiresAt: string; // ISO timestamp, ≤ 48 h ahead
}
```

---

## 2. Validation Schemas (Zod)

```typescript
import { z } from "zod";

export const ChatLocaleSchema = z.enum(["en", "de"]);

const LINK_IDS = [
  "whatsapp", "bevy", "linkedin", "instagram", "github", "email",
  "page-contact", "page-team", "page-events", "page-partners", "page-privacy",
] as const;
export const LinkIdSchema = z.enum(LINK_IDS);

/** Strip control characters except newline/tab; trim. */
const cleanText = (max: number) =>
  z.string()
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().min(1).max(max));

export const ChatTurnSchema = z.discriminatedUnion("role", [
  z.object({ role: z.literal("user"), text: cleanText(500) }),
  z.object({
    role: z.literal("model"),
    text: cleanText(1500),
    replyId: z.string().uuid(),
    signature: z.string().regex(/^[A-Za-z0-9_-]{43}$/), // base64url HMAC-SHA256
  }),
]);

/** POST /api/chatbot/query — exactly one of `message` or `answerId`. */
export const ChatQueryRequestSchema = z
  .object({
    locale: ChatLocaleSchema,
    message: cleanText(500).optional(),
    answerId: z.string().regex(/^[a-z0-9-]{1,64}$/).optional(),
    history: z.array(ChatTurnSchema).max(6).default([]), // ignored in answer-bank mode
  })
  .strict()
  .refine((b) => Boolean(b.message) !== Boolean(b.answerId), {
    message: "Provide either message or answerId",
  });

export const LlmStructuredAnswerSchema = z.object({
  inScope: z.boolean(),
  answer: z.string().max(1500),
  linkIds: z.array(z.string().max(80)).max(5),
});

export const AnswerBankEntrySchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]{1,64}$/),
    category: z.enum(["onboarding", "socials", "about", "team", "contact", "passau-uni"]),
    status: z.enum(["draft", "approved"]),
    suggested: z.boolean().default(false),
    chipLabel: z.object({ en: z.string().max(30), de: z.string().max(30) }).optional(),
    questions: z.object({
      en: z.array(z.string().min(3).max(200)).min(5),
      de: z.array(z.string().min(3).max(200)).min(5),
    }),
    answer: z.object({ en: z.string().min(10).max(800), de: z.string().min(10).max(800) }),
    linkIds: z.array(LinkIdSchema).max(5),
    approvedBy: z.string().optional(),
    approvedAt: z.string().date().optional(),
  })
  .refine((e) => !e.suggested || e.chipLabel, { message: "Suggested entries need a chipLabel" })
  .refine((e) => e.status !== "approved" || (e.approvedBy && e.approvedAt), {
    message: "Approved entries need approvedBy and approvedAt",
  });

export const AnswerBankSchema = z.array(AnswerBankEntrySchema).superRefine((entries, ctx) => {
  const ids = new Set<string>();
  for (const e of entries) {
    if (ids.has(e.id)) ctx.addIssue({ code: "custom", message: `Duplicate id ${e.id}` });
    ids.add(e.id);
  }
});
```

The answer bank file is validated with `AnswerBankSchema.parse()` at module load and in a unit test, so a malformed entry fails CI rather than production.

---

## 3. State Lifecycle

### 3.1 Answer-bank entry (v1, file-based)

```mermaid
stateDiagram-v2
    [*] --> draft: Contributor adds entry in PR
    draft --> draft: Review feedback
    draft --> approved: Lead approves PR (status, approvedBy, approvedAt set)
    approved --> draft: Content outdated → edited in new PR
    approved --> [*]: Removed in PR
```

Only `approved` entries are loaded by `answer-bank.ts`. `draft` entries are ignored at runtime.

### 3.2 Chat panel (client)

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Idle: Launcher clicked
    Idle --> Thinking: Chip clicked / message sent
    Thinking --> Idle: Reply received (answer | refusal | fallback)
    %% "Thinking" = waiting for the reply
    Thinking --> Limited: 429 received
    Limited --> Idle: Next day / limit window passes
    Idle --> Closed: Close / Esc
```

---

## 4. Embedding Index (in memory, LLM mode only)

Answer-bank mode needs no index: phrasings are normalized in memory at module load (`spec.md` §3.1).

```typescript
interface BankVector {
  entryId: string;
  locale: ChatLocale;
  question: string;
  vector: Float32Array; // L2-normalized → cosine similarity = dot product
}
```

- Built lazily on the first free-text request per server instance (one batched embedding call for all approved questions, ~30 entries × ≥ 5 phrasings × 2 languages ≈ 300 strings) and memoized.
- If building the index does not finish within the 2 s embedding timeout, the request continues to the LLM path and a later request retries.
- If building the index fails, free-text questions skip the bank match and continue to the LLM path (chips keep working). This is not a safety layer, so skipping it is not a fail-closed case.

---

## 5. Mock Fixtures (answer bank examples)

Abbreviated: real entries need at least 5 phrasings per language.

```typescript
export const answerBankFixtures: AnswerBankEntry[] = [
  {
    id: "join-community",
    category: "onboarding",
    status: "approved",
    suggested: true,
    chipLabel: { en: "How do I join?", de: "Wie mache ich mit?" },
    questions: {
      en: ["How do I join GDG Passau?", "How can I become a member?", "Can I join the community?"],
      de: ["Wie kann ich bei GDG Passau mitmachen?", "Wie werde ich Mitglied?", "Kann ich der Community beitreten?", "Wie kann ich mitmachen?"],
    },
    answer: {
      en: "Joining is free and open to all University of Passau students. Join our WhatsApp community and follow us on Bevy to get event invites. Want to help organize? Apply for a core team via the Contact page.",
      de: "Mitmachen ist kostenlos und für alle Studierenden der Universität Passau offen. Tritt unserer WhatsApp-Community bei und folge uns auf Bevy, um Einladungen zu Events zu erhalten. Du möchtest mitorganisieren? Bewirb dich über die Kontaktseite für ein Core-Team.",
    },
    linkIds: ["whatsapp", "bevy", "page-contact"],
    approvedBy: "<lead-github-handle>",
    approvedAt: "2026-12-10",
  },
  {
    id: "is-membership-free",
    category: "onboarding",
    status: "approved",
    suggested: false,
    questions: {
      en: ["Is membership free?", "Do I have to pay to join?", "How much does it cost?"],
      de: ["Ist die Mitgliedschaft kostenlos?", "Muss ich etwas bezahlen?", "Was kostet die Mitgliedschaft?"],
    },
    answer: {
      en: "Yes, 100% free. GDG on Campus Passau is a voluntary, non-profit student initiative, and all workshops, hackathons and mixers are free for University of Passau students.",
      de: "Ja, komplett kostenlos. GDG on Campus Passau ist eine ehrenamtliche, gemeinnützige Studierendeninitiative, und alle Workshops, Hackathons und Mixer sind für Studierende der Universität Passau kostenlos.",
    },
    linkIds: ["page-events"],
    approvedBy: "<lead-github-handle>",
    approvedAt: "2026-12-10",
  },
  {
    id: "social-channels",
    category: "socials",
    status: "approved",
    suggested: true,
    chipLabel: { en: "Our channels", de: "Unsere Kanäle" },
    questions: {
      en: ["Where can I follow you?", "What are your social media accounts?", "Do you have a WhatsApp group?"],
      de: ["Wo kann ich euch folgen?", "Welche Social-Media-Kanäle habt ihr?", "Gibt es eine WhatsApp-Gruppe?"],
    },
    answer: {
      en: "You can find us on WhatsApp (community chat), Bevy (event registration), LinkedIn, Instagram and GitHub.",
      de: "Du findest uns auf WhatsApp (Community-Chat), Bevy (Event-Anmeldung), LinkedIn, Instagram und GitHub.",
    },
    linkIds: ["whatsapp", "bevy", "linkedin", "instagram", "github"],
    approvedBy: "<lead-github-handle>",
    approvedAt: "2026-12-10",
  },
  {
    id: "partner-contact",
    category: "contact",
    status: "draft",
    suggested: false,
    questions: {
      en: ["How can my company partner with you?", "Who do I contact about sponsorship?"],
      de: ["Wie kann mein Unternehmen mit euch kooperieren?", "An wen wende ich mich wegen Sponsoring?"],
    },
    answer: {
      en: "We'd love to hear from you! See our collaboration models on the Partners page and send an inquiry there, or email us directly.",
      de: "Wir freuen uns auf deine Nachricht! Auf der Partner-Seite findest du unsere Kooperationsmodelle und das Anfrageformular, oder schreib uns direkt eine E-Mail.",
    },
    linkIds: ["page-partners", "email"],
  },
];
```

The `partner-contact` fixture is intentionally `draft`: tests assert it is **never served**.
