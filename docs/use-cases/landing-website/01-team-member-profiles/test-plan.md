# Test & Verification Plan: Team Member Profiles

Record for each case: result, browser/device, date, and a screenshot or short recording for visual ones.
**Result column is empty: no manual verification has been recorded yet.**

| ID | Target | Condition | Expected | Result |
| :-- | :--- | :--- | :--- | :--- |
| TC-01 | Data validation | invalid or duplicate slug | build fails | |
| TC-02 | `/team` | 1-member team | card renders, "1 member", no gaps | |
| TC-03 | `/team` | 12-member team | grid wraps | |
| TC-04 | Card | every published member | LinkedIn and Instagram present; GitHub/website only if given | |
| TC-05 | `/team/[slug]` | unknown slug | 404 | |
| TC-06 | Profile | `test-minimal`: no stack, hobbies, fun fact, extra photos | no flip button or slideshow controls | |
| TC-07 | i18n | toggle EN↔DE on team and profile, then reload | visible text and `<html lang>` follow the choice | |
| TC-08 | Images | broken photo URL | initials or next photo | |
| TC-09 | Keyboard | Tab through team and profile | logical order, **focus always visible**, hidden face skipped | |
| TC-10 | Screen reader (VoiceOver) | card, socials, slideshow, flip | names and states are announced correctly | |
| TC-11 | Reduced motion | OS setting on | nothing moves by itself; Play still works | |
| TC-12 | Motion pause | motion on | circles can be paused | |
| TC-13 | Card slideshow | hover, focus, both, leaving one, touch tap | plays while hover or focus applies; restarts from portrait; no start on touch | |
| TC-14 | Profile slideshow | pause, zones, hold, segments, flip | behaves as in FR-10 | |
| TC-15 | Navigation | first/last of a team | no previous/next; back returns to the team | |
| TC-16 | Jump navigation | chip click; open `/team?team=<slug>` | scrolls to the section | |
| TC-17 | Responsive | 375px, 768px, 1280px | no horizontal scroll | |
| TC-18 | Dark mode | both themes | contrast ≥ 4.5:1, including hero text | |
| TC-19 | Hydration | stored language DE, reload | no console warnings | |
| TC-20 | Server HTML | view source of `/team` | member names and profile links present | |
| TC-21 | Production build | preview data | no invented stack, hobbies or facts shown | |
| TC-22 | Withdrawal: lists | after removal and a purge (or one cache lifetime plus one request) | gone from team list, counts, previous/next and event speakers | |
| TC-23 | Withdrawal: URL | open `/team/<slug>` directly | 404 | |
| TC-24 | Withdrawal: sitemap | read `/sitemap.xml` | no URL for the member | |
| TC-25 | Withdrawal: photos and caches | request the original photo URL, every `/_next/image` variant and a CDN copy | none served; the database holds no copy | |
| TC-26 | Publishability | load `test-incomplete` (synthetic) | validation rejects it; it is not published | |
| TC-27 | First load | view source of a profile URL | `lang="en"`, English title and description (accepted scope) | |
| TC-28 | Git hygiene | search the repository and history for real member photos or data | none; only synthetic assets | |
| TC-29 | Cache lifetime | remove a test member without a purge | stale page at most once after expiry, then 404; no redeploy | |
| TC-30 | Invalid record | load a record missing a mandatory field | not published | |
| TC-31 | **Publish and withdraw in production mode** | see procedure below | all checks pass; the same run fails if `dynamicParams = false` is restored | |
| TC-32 | Data store outage | stop the stub, wait past the lifetime, load pages | last good pages still served; no sample members; no error page | |
| TC-33 | Purge endpoint | wrong secret, no secret, wrong method, rate limit | 401, 401, 405, 429; valid call returns 200 | |
| TC-34 | Event pages | withdraw a member shown as an event speaker | the speaker line disappears within one lifetime or after a purge | |

## Fixtures
`test-minimal` and `test-long` (see `data-model.md` §4) for TC-02, TC-06 and TC-17; `test-incomplete` for TC-26. Use a test record, never a real member, to rehearse TC-22 to TC-25.

## Commands
```bash
npm run audit:use-cases
npm run audit
npm run lint
npm run build
```
Exit code must be `0`. Passing CI does not replace the manual cases above.

## TC-31 procedure: publish and withdraw in production mode
Never use `next dev`: it does not reproduce caching. Use synthetic members only.

**Setup:** run a local stub of the data store that serves synthetic members A, B and C and their synthetic portraits. Build and start the site in production mode against it (`npm run build && npm start`, `DATA_SOURCE=api`, `NEXT_PUBLIC_API_BASE_URL` set to the stub, a purge secret set). Record the `x-nextjs-cache` header (`HIT`, `STALE`, `MISS`) on every request.

| Step | Action | Expected |
| :-- | :--- | :--- |
| 1 | Baseline: open `/team`, `/team/<A>`, `/sitemap.xml` | A, B, C listed; A returns 200 |
| 2 | Probe: open `/team/<N>` before N exists | 404 |
| 3 | After deployment, add synthetic member N (all mandatory fields) to the stub. No rebuild, no restart | none |
| 4 | **Time-based:** wait one cache lifetime plus margin, then request `/team`, `/sitemap.xml`, `/team/<N>` (twice) | N is listed; the sitemap has N; **`/team/<N>` returns 200 with N's name in the HTML** (the first request may still return the earlier 404 once; the second must not); the neighbour profile links to N |
| 5 | **Purge:** add member N2, call `POST /api/revalidate` | immediately: N2 listed, in the sitemap, `/team/<N2>` 200 |
| 6 | **Withdraw with purge:** delete N2 and its portrait from the stub, call the purge | immediately: `/team/<N2>` 404; not on `/team`; not in the sitemap; neighbours no longer link to N2; original portrait URL not served; each `/_next/image` variant not served once `minimumCacheTTL` has elapsed |
| 7 | **Withdraw without purge:** delete N from the stub, wait one cache lifetime | after the first stale response at most, `/team/<N>` 404; not on `/team`; not in the sitemap |
| 8 | **Negative control:** set `dynamicParams = false` and repeat steps 3 to 4 | step 4 fails with a 404, proving the test detects K14 |

Record dates, header values, and results. Repeat the checks against the real host once it exists, including any CDN in front of the site.

