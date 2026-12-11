# UI/UX: Content Audit Remediation

No redesign. Existing components, Google tokens (`docs/rules/03-frontend-standards.md`) and fonts (Plus Jakarta Sans / Inter) stay. Only the states below are added or changed.

## 1. Gallery
```text
Ended events with photos:   normal grid (unchanged)
No eligible photos yet:     +-----------------------------------------------+
                            |  📷  Photos from our next events will appear  |
                            |      here.            [ See upcoming events ] |
                            +-----------------------------------------------+
```
Card = `rounded-2xl`, 1px border `#E8EAED/#2D2F34`, CTA `rounded-full` Google Blue.

## 2. Partner card without logo
```text
+------------------------------+
| [ON]  ONE LOGIC     (Partner)|   monogram tile in tier colour
| Description…                 |
| Website ↗                    |
+------------------------------+
```
Monogram = initials in a `rounded-2xl` tile using the Google colour of the partner type; text contrast ≥ 4.5:1 (yellow uses dark text).

## 3. Stats strip
Numbers unchanged visually; a member count that is unconfirmed renders the "Growing community" label (translated) instead of "250+".

## 4. Language
- Toggle behaviour unchanged; `<html lang>` updates after load; German strings may be longer (+30%) → check wrapping of nav, cards, badges at 360px.
- Pluralisation: "1 member / 2 members", "1 Mitglied / 2 Mitglieder".

## 5. Accessibility
- Language changes announced via `lang`; no content in the wrong language without `lang` attribute (e.g. English event titles on a German page must not occur after FR-06).
- Empty states are real text, not images.
