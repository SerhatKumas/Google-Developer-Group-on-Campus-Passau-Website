# Test & Verification Plan: Content Audit Remediation

| ID | Target | Condition | Expected |
| :-- | :--- | :--- | :--- |
| TC-01 | Hackathon event | weekday names vs dates | `audit:content` passes |
| TC-02 | Gallery service | event end in the future | its photos excluded |
| TC-03 | Gallery service | no photos at all | empty state with CTA |
| TC-04 | Partners service | `approved: false` | not returned |
| TC-05 | Partner card | no logo | monogram card, no stock image |
| TC-06 | Stats | counts | events/partners/teams equal data lengths |
| TC-07 | i18n | every `Localized` | EN and DE non-empty |
| TC-08 | i18n | select DE, then open each non-legal page | visible text German after load, `<html lang="de">` |
| TC-09 | Speakers | `memberSlug` | role/LinkedIn match member record; unknown slug fails |
| TC-10 | Wording | glossary L1–L14 | each replaced; DE reviewed by a native speaker |
| TC-11 | Legal | Impressum | cites § 5 DDG; approved by authorized reviewer |
| TC-12 | Layout | DE at 360px | no overflow in nav, cards, badges |
| TC-13 | Duplicates | search "250+" | only in `site.ts` (or removed) |
| TC-14 | Links | partner/social URLs | all respond (manual run) |
| TC-15 | Forms in DE | validation, success and error | all messages German |
| TC-16 | Dates in DE | event card and detail | German format |
| TC-17 | Hydration | stored language DE, reload each page | no console warnings |
| TC-18 | First load | view source of a profile and an event URL | `lang="en"`, English title and description (accepted scope) |

## Edge Cases
- Event spanning a DST change; event ending exactly now; partner with logo but `approved:false`; speaker without LinkedIn; very long German compound words.

## Commands
```bash
npm run audit:use-cases
npm run audit && npm run lint && npm run build
npm run audit:content   # after script is added
```
Exit code must be `0`.
