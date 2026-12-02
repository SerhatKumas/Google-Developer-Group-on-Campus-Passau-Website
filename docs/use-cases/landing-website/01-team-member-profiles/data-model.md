# Data Model: Team Member Profiles

## 1. TypeScript
```typescript
export interface Localized { en: string; de: string }

export interface TeamMemberProfile {
  headline: Localized;          // one-line tagline under the name
  bioShort: Localized;          // <= 140 chars, shown on card
  bioLong: Localized;           // paragraphs separated by a blank line (the mock splits on "\n\n")
  techStack: string[];          // 0..12, e.g. ["TypeScript", "Next.js", "GCP"]
  hobbies: { icon?: string; label: Localized }[];  // icon = emoji, as in the mock (e.g. "🧗" Bouldering)
  funFact?: Localized;          // "Fun fact" block (shown in Bento, Story, Flip back, drawer)
  quote?: Localized;
  joinedYear: number;           // year joined the chapter
  gallery: { src: string; alt: Localized; caption: Localized }[];  // 0..4 extra photos with caption
}

export interface TeamMember {            // extends existing
  id: string;
  slug: string;                          // NEW, kebab-case, unique
  name: string;
  role: Localized;                       // CHANGED from string
  major: Localized;                      // CHANGED from string
  isLead: boolean;
  isExecutive: boolean;
  teamId: TeamId;
  photoUrl: string;                      // /images/team/<slug>/portrait.jpg
  socials: SocialLinks;                  // all optional; only present links are shown
  profile: TeamMemberProfile;
  order: number;
}
```

## 2. Validation (Zod, build-time test)
```typescript
const Localized = z.object({ en: z.string().min(1), de: z.string().min(1) });
export const MemberSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  socials: z.object({
    linkedin: z.string().url().optional(),
    instagram: z.string().url().optional(),
    github: z.string().url().optional(),
    website: z.string().url().optional(),
  }),
  profile: z.object({
    bioShort: Localized.refine(v => v.en.length <= 140 && v.de.length <= 140),
    techStack: z.array(z.string()).max(12),
    gallery: z.array(z.object({ src: z.string(), alt: Localized })).max(4),
  }),
});
```

## 3. Mock Fixtures
The mock file ([`../mocks/team-profile-mockups.html`](../mocks/team-profile-mockups.html)) already contains fixture data for all 15 current members (copied from `src/data/team.ts`, plus sample stack/hobbies/fun fact/gallery captions) and **two stress-test profiles** that must also exist as unit-test fixtures:
- `test-minimal` — no photo, no degree, no hobbies, no gallery, LinkedIn only.
- `test-long` — very long name, role, degree, 3-paragraph bio, 14 stack items, 6 hobbies, long fun fact and captions.

Example fixture:
```json
{
  "slug": "serhat-kumas",
  "name": "Serhat Kumaş",
  "role": { "en": "GDG on Campus Lead", "de": "GDG on Campus Lead" },
  "major": { "en": "M.Sc. Computer Science", "de": "M.Sc. Informatik" },
  "profile": {
    "headline": { "en": "Building developer communities", "de": "Entwickler-Communities aufbauen" },
    "techStack": ["TypeScript", "Next.js", "Google Cloud"],
    "hobbies": [{ "icon": "📷", "label": { "en": "Photography", "de": "Fotografie" } }],
    "joinedYear": 2024,
    "gallery": []
  }
}
```
> Fixture values are illustrative until the member confirms their own information.
