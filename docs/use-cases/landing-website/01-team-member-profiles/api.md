# API & Network Contracts: Team Member Profiles

No HTTP routes are added. Member data and photos are read from the chapter database through the service layer, cached on the server for a short bounded time (NFR-11), and rendered from that cache. Components never query the database directly.

## Service Contracts (`src/services/index.ts`)

| Function | Returns | Notes |
| :--- | :--- | :--- |
| `getTeams()` | `Team[]` | existing |
| `getTeamMembers()` | `TeamMember[]` | adds preview extras in development |
| `getTeamsWithMembers()` | `{ team, members }[]` | leads first, then `order` |
| `getExecutiveLeads()` | `TeamMember[]` | existing |
| `getTeamMemberSlugs()` | `string[]` | team-page order; static params and sitemap |
| `getTeamMemberBySlug(slug)` | `TeamMember \| undefined` | `undefined` → `notFound()` |
| `getAdjacentMembers(slug)` | `{ previous?, next?, number } \| undefined` | neighbours within the team, no wrap; `number` is the position among all members |

## Routes
| Route | Rendering | Not found |
| :--- | :--- | :--- |
| `/team` | `revalidate = 60`; `?team=<slug>` handled in the browser | — |
| `/team/[slug]` | `generateStaticParams` returns `[]`, `dynamicParams` true, `revalidate = 60`; rendered on first request, then cached | 404 via `notFound()` |
| `/sitemap.xml` | `revalidate = 60`, built from the same member data | — |

## Metadata (profile)
English only (accepted for this release): title `<Name> | Team` (site template appended), description = `bioShort`, else first paragraph of `bioLong`, else role; Open Graph image = portrait.

## Purge endpoint (the only route added)
`POST /api/revalidate`: lets the data owner or an automation expire cached member data after publishing or withdrawing a member.

| Item | Contract |
| :--- | :--- |
| Auth | secret in a request header, compared in constant time; the secret is an environment variable and never in Git |
| Body | none; no member data is sent or logged |
| Effect | `revalidateTag("team", { expire: 0 })` and `revalidatePath("/sitemap.xml")`; regeneration happens on the next request to each page |
| Responses | `200 { success: true }`; `401 UNAUTHORIZED` (missing or wrong secret); `405` other methods; `429 RATE_LIMITED`; `500` |
| Not done | does not delete data, photos or image-optimizer copies |

