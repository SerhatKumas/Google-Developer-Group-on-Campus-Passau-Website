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
| `/team` | static, `revalidate = 60`; `?team=<slug>` handled in the browser | — |
| `/team/[slug]` | static via `generateStaticParams`, `dynamicParams = false`, `revalidate = 60` | 404 |

## Metadata (profile)
English only (accepted for this release): title `<Name> | Team` (site template appended), description = `bioShort`, else first paragraph of `bioLong`, else role; Open Graph image = portrait.
