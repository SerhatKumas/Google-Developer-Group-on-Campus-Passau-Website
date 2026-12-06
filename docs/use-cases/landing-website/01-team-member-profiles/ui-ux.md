# UI/UX: Team Member Profiles

> **Visual reference:** [`../mocks/team-profile-mockups.html`](../mocks/team-profile-mockups.html) shows every design below, both containers, three viewports and light/dark. Where this file and the mock disagree, the mock is the intended look until this file is updated. Options and review process: [`../profile-ui-experiments-plan.md`](../profile-ui-experiments-plan.md).

## 1. Component Tree
```text
/team  (server)
 └─ TeamView (client: filter tabs)
     └─ MemberCard × n  → Link "View profile"
/team/[slug]  (server)
 ├─ ProfileHero      photo, name, role badge, degree, team chip, social buttons
 ├─ ProfileSections  about, tech stack chips, hobbies, gallery, fun fact
 └─ ProfileNav       ← previous | back to team | next →
```

## 2. Card (all breakpoints)
```text
+--------------------------------------+
| [photo]                [in] [ig] [gh]|
| Name                                 |
| (Role badge)                         |
| 🎓 B.Sc. Computer Science            |
| Two-line short description…          |
| View profile →                       |
+--------------------------------------+
```

## 3. Profile page (candidate layouts)
Six candidates are prototyped in the mock: **A** Bento, **B** Spotlight, **C** Story Scroll, **D** Slide-over Drawer (drawer-only, 480px), **E** Flip Card, **F** Polaroid. A–C, E, F can open as a full page (`/team/<slug>`) or in a drawer (up to 920px wide). Baseline wireframe (before a choice is made):
```text
Desktop                              Mobile
+------------+----------------------+  +----------------+
| big photo  | Name  (Lead)         |  | photo          |
|            | Role · Team          |  | Name / Role    |
|            | Degree               |  | socials        |
|            | [in][ig][gh]         |  | About          |
+------------+----------------------+  | Tech stack     |
| About | Tech stack | Hobbies        |  | Hobbies        |
| Gallery (up to 4 photos)            |  | Gallery        |
+-------------------------------------+  +----------------+
```
The *showcase style* (how stylish/highlighted) is decided after the experiments described in `../profile-ui-experiments-plan.md`.

**B and E photo showcase:** 4 pictures per member (professional portrait first, then 3 more, 4 s each) with pause and manual controls; B uses a Google Blue backdrop with green, yellow and red circles of different sizes drifting right → left; Both use Instagram-style timer bars in Google colours; E sits on the same blue backdrop as B has a straight picture frame with exactly B's boundary (white border + green/yellow offsets) and size, and shows only pictures on the card front (no name plate or counts). Neither has a gallery section. Reduced motion disables auto-play and drifting.

## 3a. Behaviour shared by all designs (from the mock)
- Team page: hero, sticky team filter, cards grouped by team (Executive cards wider), card = photo/initials, name, role badge, degree, short bio, existing socials only, one stretched "View profile" link.
- Full page: breadcrumbs (Team / <Team> / <Name>), previous/next teammate buttons, "Back to team".
- Drawer: header shows deep link `/team/<slug>`, previous/next, "Full page" switch, close (×); Esc and backdrop close; focus trapped and returned to the originating card; arrow keys move between tabs.
- Missing data: sections with no data are omitted (verified with the `test-minimal` profile); long text wraps (verified with `test-long`).
- Micro-elements to settle: tech chips (cycle Google colours vs team accent), hobbies (pills vs list), socials (icons vs labelled), card style (classic vs photo overlay), motion on/off.

## 4. Tokens
Team accent from `team.accentColor` (Google Blue/Red/Yellow/Green); surfaces `#FFFFFF/#121316`, cards `#F8F9FA/#1E1F23`, borders `#E8EAED/#2D2F34`, text `#202124/#F1F3F4`, secondary `#5F6368/#9AA0A6`. Buttons `rounded-full`, cards `rounded-2xl/3xl`, 1px borders.

## 5. Accessibility
- Entire card is reachable by one "View profile" link; social links (only those the member has) have `aria-label` and are not nested inside that link.
- If the drawer is chosen: focus trap, Esc to close, return focus to the triggering card, `role="dialog"` + `aria-modal`, scroll lock, deep-linkable URL.
- Photos have meaningful alt text; decorative accents `aria-hidden`.
- Respect `prefers-reduced-motion` for any hover/scroll effects.
- Contrast ≥ 4.5:1 for text on accent backgrounds (yellow accent needs dark text).

## 6. Design Decision (finalized 2026-12-06)
| Item | Choice |
| :--- | :--- |
| Profile design | **E — Flip / Trading Card** |
| Container | **Full page** (`/team/[slug]`); no drawer |
| Picture colour boundary | **Off** (white edge and soft shadow only) |
| Tech chips, hobbies, socials, card style, motion | Proposed: mock defaults (see `implementation-plan.md` Q2) |

Where §3 and earlier sections describe other candidates or a drawer, this decision replaces them. Build steps: [`implementation-plan.md`](./implementation-plan.md).
