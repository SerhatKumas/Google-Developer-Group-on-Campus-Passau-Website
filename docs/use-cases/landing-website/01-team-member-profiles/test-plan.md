# Test & Verification Plan: Team Member Profiles

| ID | Target | Condition | Expected |
| :--- | :--- | :--- | :--- |
| TC-01 | Data validation | Every member passes `MemberSchema` | build/test passes |
| TC-02 | `/team` | 1-member team | card renders, no gaps |
| TC-03 | `/team` | 12-member team | grid wraps, filter works |
| TC-04 | Card | member lacks some socials | only existing buttons render, no gaps |
| TC-05 | `/team/[slug]` | unknown slug | 404 |
| TC-06 | Profile | no gallery / hobbies | sections omitted |
| TC-07 | i18n | toggle EN↔DE on profile | all text switches, `npm run audit:i18n` parity |
| TC-08 | Image | broken photo URL | initials fallback |
| TC-09 | A11y | keyboard only | tab order card → profile link → socials; visible focus |
| TC-10 | Responsive | 360px, 768px, 1280px | no horizontal scroll |
| TC-11 | Dark mode | both themes | contrast ≥ 4.5:1 |
| TC-12 | Hydration | SSR vs client | no console hydration warnings |
| TC-13 | Drawer (if chosen) | open/close via click, Esc, backdrop, browser back | focus trapped and restored; URL updates |

## Fixtures
Reuse the two stress-test profiles from the mock (`test-minimal`, `test-long`, see `data-model.md` §3) for TC-02/TC-06/TC-10: neither may break layout, overflow horizontally, or leave empty containers.

## Commands
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code must be `0`. Then manual pass with `npm run dev`.
