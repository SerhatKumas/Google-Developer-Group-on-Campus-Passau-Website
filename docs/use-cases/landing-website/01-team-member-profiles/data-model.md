# Data Model: Team Member Profiles

> Matches the prototype (updated 2026-12-08).

## 1. TypeScript
```typescript
export interface Localized { en: string; de: string }

export interface SocialLinks {          // all optional (pending rule change, spec §4)
  linkedin?: string;
  instagram?: string;
  github?: string;
  website?: string;
}

export interface MemberPhoto {
  src: string;
  caption: Localized;
  alt?: Localized;                      // falls back to caption
}

export interface TeamMemberProfile {
  bioShort?: Localized;                 // <= 140 chars, card text; falls back to bioLong
  bioLong?: Localized;                  // paragraphs separated by a blank line
  techStack?: string[];                 // up to 12
  hobbies?: { icon?: string; label: Localized }[];
  funFact?: Localized;
  gallery?: MemberPhoto[];              // up to 3, in addition to the portrait
}

export interface TeamMember {
  id: string;
  slug: string;                         // kebab-case, unique
  name: string;
  role: Localized;                      // was string
  isLead: boolean;
  isExecutive: boolean;
  teamId: TeamId;
  major?: Localized;                    // was string
  profile?: TeamMemberProfile;          // replaces `bio`
  photoUrl: string;                     // empty → initials
  socials: SocialLinks;
  order: number;
}
```

## 2. Validation (`src/services/teamSchema.ts`)
Zod, run when the service layer is imported, so invalid data fails the build:
- `slug` matches `^[a-z0-9]+(-[a-z0-9]+)*$` and is unique
- `name` at least 2 characters; `role` (and `major` if set) non-empty in EN and DE
- social links are valid URLs when present
- `bioShort` ≤ 140 characters per language; `techStack` ≤ 12; `gallery` ≤ 3

Preview data is added after validation and is not checked.

## 3. Current Data
- 15 members in `src/data/team.ts`, 5 teams (executive + 4 core).
- Each has slug, EN/DE role, degree and long bio. None has `bioShort`, tech stack, hobbies, fun fact or gallery.
- Only the lead appears to be a real person. Nothing here is verified; real data and consent come from member intake.

## 4. Preview and Test Fixtures
- `src/data/team.preview.ts`: invented extras copied from the mock, shown in development only. Its German text equals the English, so it cannot be used to check translations.
- The mock also has two stress profiles to use in manual tests (not yet in the app):
  - `test-minimal`: no photo, no degree, no hobbies, no gallery, LinkedIn only.
  - `test-long`: very long name, role, degree, 3-paragraph bio, many stack items and hobbies.
