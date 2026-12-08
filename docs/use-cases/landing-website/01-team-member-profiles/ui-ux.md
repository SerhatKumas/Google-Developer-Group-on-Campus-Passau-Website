# UI/UX: Team Member Profiles

> **Visual reference:** [`../mocks/team-profile-mockups.html`](../mocks/team-profile-mockups.html), design E, full page, boundary off. Candidate designs A–F are compared in [`../profile-ui-experiments-plan.md`](../profile-ui-experiments-plan.md). This file describes the chosen design as prototyped (updated 2026-12-08).

## 1. Component Tree
```text
/team  (server)
 ├─ PoppableBalloons + TeamHeroText
 └─ FilteredTeamView → TeamView
     ├─ Executive Leadership: wide MemberCard × n
     ├─ sticky chip bar
     ├─ team sections: heading, description, member count, MemberCard × n
     └─ Join the team CTA
/team/[slug]  (server) → ProfileView
 ├─ breadcrumb: Team / <Team> / <Name>
 ├─ blue hero: PoppableBalloons, FlipCard (StoryPhotos), details, ProfileSocials
 └─ ProfileNav: ← previous | back to team | next →
```

## 2. Team Page
```text
+--------------------------------------+
| [portrait]                (LEAD)     |  hover/focus: photo story + progress bar + caption
| Name                                 |
| (• Role badge)                       |
| 🎓 B.Sc. Computer Science            |
| Two-line short description…          |
| View profile →        (in)(ig)(gh)   |
+--------------------------------------+
```
- Grid: 1 column on phones, 2 / 3 / 4 as width grows. Executive cards: 2 columns on large screens, photo beside text from tablet width.
- Chip bar: scrolls horizontally on small screens; selected chip is filled; smooth scroll unless reduced motion.
- Card lifts on hover; cards fade in on scroll.

## 3. Profile Page
```text
Desktop (≥ 760px)                     Mobile
+-------------+--------------------+  +----------------+
| flip card   | (Lead) (• Team)    |  |   flip card    |
| 4:5, ≤360px | Name               |  | [Flip card]    |
|             | Role · Degree      |  | Name / Role    |
| [Flip card] | (in)(ig)(gh)       |  | socials        |
|             | About me           |  | About me       |
+-------------+--------------------+  +----------------+
        ← Previous    Back to team    Next →
```
- **Front:** photos with a Google-colour story bar, Lead badge, member number, pause/play, tap zones (left 35% previous, right 65% next), hold to pause.
- **Back:** tech chips (cycling Google colours), hobby pills with emoji, fun fact. Scrolls if long.
- Card has a white edge and soft shadow; no coloured boundary, name plate or counts.
- Missing optional data: empty sections are omitted; long text wraps. Initials appear only if a portrait fails to load.

## 4. Tokens
Team accent from `team.accentColor`; surfaces and text from the existing CSS variables; `--paper` (`#FFFFFF`) and `--ink` (`#202124`) are fixed in both themes. Hero background: `--google-blue-hover` (proposed; prototype uses `--google-blue`). Buttons `rounded-full`, cards `rounded-3xl`.

## 5. Accessibility
- One stretched profile link per card; social links sit above it, not nested, each labelled "<Name> on <Network>".
- **Visible focus is required on every control**, including the card itself (not yet met, `spec.md` K2).
- Hero controls use a white focus outline; controls on the card face use blue.
- Slideshow buttons have translated labels; the hidden card face is `inert`.
- Decorative circles and accents are `aria-hidden`.
- Reduced motion: no autoplay, drifting, flip transition or scroll fade.
- Contrast ≥ 4.5:1 (see `spec.md` K5). A pause control for the circles is required (K6).

## 6. Design Decision (finalized 2026-12-06)
| Item | Choice |
| :--- | :--- |
| Profile design | **E — Flip / Trading Card** |
| Container | **Full page** (`/team/[slug]`); no drawer |
| Picture colour boundary | **Off** |
| Tech chips, hobbies, socials, card style, motion | Mock defaults |
