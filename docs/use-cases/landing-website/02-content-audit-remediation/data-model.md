# Data Model: Content Audit Remediation

## 1. Interfaces
```typescript
export interface Localized { en: string; de: string }

// Stats / numbers
export interface StatValue {
  key: "members" | "events" | "coreTeams" | "partners";
  value: number | null;          // null → "growing community" wording
  verifiedOn?: string;           // ISO date, owner-confirmed values only
  computed: boolean;             // true → derived from data, no verifiedOn needed
}

// Events
export interface EventSpeaker {
  memberSlug?: string;           // chapter member → name/role/LinkedIn resolved from team data
  name?: string;                 // external speaker only
  role?: Localized;
  organization?: string;
  linkedinUrl?: string;
  confirmed: boolean;            // external speaker agreed to be named
}
export interface EventItem {
  // title, summary, description, location notes → Localized
  title: Localized; summary: Localized; description: Localized;
  agenda?: { time: string; title: Localized }[];
  prerequisites?: Localized[];
  // dates remain ISO 8601 with Berlin offset
}

// Gallery
export interface GalleryPhoto {
  id: string; src: string; alt: Localized; caption: Localized;
  eventSlug?: string;            // photo must belong to an ended event
  credit: string; consent: true; // photographer + subjects consent
  // date derived from the event, not typed
}

// Partners
export interface Partner {
  id: string; name: string; type: "company" | "university" | "student_group";
  logoUrl?: string;              // only an approved official logo
  approved: boolean; approvedOn?: string;
  tier?: "Platinum" | "Gold" | "Academic" | "Community";  // only if agreed
  description: Localized; collaborationType: Localized; websiteUrl: string;
}

// Claims register entry (documentation, not shipped)
export interface ClaimRecord {
  id: string; claim: string; where: string[]; owner: string;
  evidence?: string; status: "confirmed" | "rewritten" | "removed" | "open";
}
```

## 2. Zod (build-time / audit script)
```typescript
const Localized = z.object({ en: z.string().min(1), de: z.string().min(1) });
export const PartnerSchema = z.object({
  approved: z.boolean(),
  logoUrl: z.string().startsWith("/images/partners/").optional(),
  websiteUrl: z.string().url(),
});
export const GalleryPhotoSchema = z.object({
  src: z.string().url(),         // stored image; photos of people never in Git
  consent: z.literal(true),
  credit: z.string().min(2),
});
```

## 3. Fixture (corrected hackathon, pending organizer confirmation)
```json
{
  "slug": "code-for-passau-civic-hackathon",
  "startDate": "2027-01-15T18:00:00+01:00",
  "endDate": "2027-01-17T16:00:00+01:00",
  "agenda": [
    { "time": "Fri 18:00", "title": { "en": "Opening Ceremony & Team Pitching", "de": "Eröffnung & Team-Pitches" } },
    { "time": "Sun 15:00", "title": { "en": "Public Demo Fair & Awards", "de": "Öffentliche Demo-Messe & Preisverleihung" } }
  ]
}
```
