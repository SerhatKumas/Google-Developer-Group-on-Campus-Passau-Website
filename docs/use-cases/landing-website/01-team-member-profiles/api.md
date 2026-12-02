# API & Network Contracts: Team Member Profiles

No HTTP routes are added. Data is static and resolved at build time through the service layer.

## Service Contracts (`src/services/index.ts`)

| Function | Returns | Notes |
| :--- | :--- | :--- |
| `getTeamsWithMembers()` | `{ team, members[] }[]` | existing; add `memberCount` |
| `getTeamMemberBySlug(slug)` | `TeamMember \| null` | `null` → `notFound()` |
| `getAdjacentMembers(slug)` | `{ prev, next }` | same-team ordering |
| `getTeamMemberSlugs()` | `string[]` | used by `generateStaticParams` |

## Routes
| Route | Rendering | Not found |
| :--- | :--- | :--- |
| `/team` | SSG, `revalidate = 60` (existing) | — |
| `/team/[slug]` | SSG via `generateStaticParams` | `notFound()` → 404 page |

## Metadata
`generateMetadata` per profile: title `<Name> — <Role> | GDG on Campus Passau`, description = `bioShort`, OG image = portrait.
