# Data Model: Team Member Profiles

> Matches the prototype (updated 2026-12-08).

## 1. TypeScript
```typescript
export interface Localized { en: string; de: string }

export interface SocialLinks {
  linkedin: string;                     // mandatory, verified by the member
  instagram: string;                    // mandatory, verified by the member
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
  major: Localized;                     // mandatory study programme, was string
  profile?: TeamMemberProfile;          // replaces `bio`
  photoUrl: string;                     // mandatory portrait
  socials: SocialLinks;
  order: number;
}
```

## 2. Validation (`src/services/teamSchema.ts`)
Zod. The prototype runs it when the service layer is imported, so invalid sample data fails the build. For database records, validation runs on load and a failing record is not published:
- `slug` matches `^[a-z0-9]+(-[a-z0-9]+)*$` and is unique
- `name` at least 2 characters; `role` and `major` non-empty in EN and DE; `photoUrl` non-empty
- `linkedin` and `instagram` are required, valid URLs; `github` and `website` are valid URLs when present
- `bioShort` ≤ 140 characters per language; `techStack` ≤ 12; `gallery` ≤ 3

Preview data is added after validation and is not checked.

The prototype's types and schema still treat these fields as optional (`spec.md` K12). Consent records are kept by the chapter outside the repository; `team.ts` holds publishable members only.

## 3. Data Source and Current Data
**Strategy:** Published member profile data and photos are held in the chapter's database, never in Git. The site loads them once through the service layer (`src/services/`), caches the result on the server for a short, bounded time, and renders from that cache. The data rarely changes, so reads are rare. Git holds only synthetic sample data for development and tests. Database design and hosting are decided at implementation.

**State of the prototype:**
- 15 members in `src/data/team.ts` (placeholders), 5 teams (executive + 4 core). Once the database path exists, this file holds synthetic samples only.
- Each has slug, EN/DE role, degree and long bio. None has `bioShort`, tech stack, hobbies, fun fact or gallery.
- Only the lead appears to be a real person. Nothing here is verified; real data and consent come from member intake and are loaded into the database, not into `team.ts`.

## 4. Preview and Test Fixtures
- `src/data/team.preview.ts`: invented extras copied from the mock, shown in development only. Its German text equals the English, so it cannot be used to check translations.
- Manual and validation fixtures, based on the mock's stress profiles (not yet in the app):
  - `test-minimal`: only the mandatory fields, including LinkedIn and Instagram; no bio, stack, hobbies or extra photos.
  - `test-incomplete`: lacks the portrait, study programme or Instagram. It **must fail validation**.
  - `test-long`: very long name, role, degree, 3-paragraph bio, many stack items and hobbies.
