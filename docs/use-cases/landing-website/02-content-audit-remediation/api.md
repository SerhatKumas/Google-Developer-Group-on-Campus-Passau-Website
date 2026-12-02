# API & Network Contracts: Content Audit Remediation

No new HTTP endpoints. Existing routes are unaffected: `/api/events`, `/api/contact`, `/api/partners/inquire`.

## Service Contract Changes (`src/services/index.ts`)

| Function | Change |
| :--- | :--- |
| `getGalleryPhotos()` | returns only photos whose event has ended (Berlin time) or without event |
| `getPartners()` | returns only `approved: true` |
| `getStats()` | NEW — computed counts + owner-confirmed member count |
| `getFaqs(locale)` | reads from translations; `faq.ts` removed |
| `getEvents*()` | `Localized` fields resolved by locale; speakers resolved from members via `memberSlug` |

## `/api/events`
If still consumed anywhere, the response keeps `{ success, data, meta }` but returns locale-resolved strings (`?locale=en|de`, default `en`). Check usage before changing; if unused, document as deprecated.

## Error Handling
- Missing `de` value → build/audit failure, never a silent fallback to `en`.
- Unknown `memberSlug` in a speaker → build/audit failure.
