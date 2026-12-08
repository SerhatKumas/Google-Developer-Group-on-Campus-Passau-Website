# Community dashboard pilot

The first workshop will use the existing **Member Dashboard** button. Visitors can sign in with Google, join the community, book a seat and see whether it is confirmed. If the workshop fills up, the next person joins the waitlist. Cancelling a confirmed seat before registration closes moves the first eligible person up.

An Events organizer writes the workshop page. The Events lead publishes it and sees who is coming. Each department lead manages organizers in their own team. Only the group lead and vice lead may appoint or replace department leads.

![Member, organizer, department lead and group lead tools](./dashboard-roles.png)

## Decisions from review

| Topic | Decision |
| --- | --- |
| Sign-in | Google/Gmail through Supabase Auth. University SSO is separate. |
| Reservations | Run the workshop booking list in the community dashboard. Existing event links keep working independently. Bevy integration and reporting are outside the pilot. |
| Hosting | Vercel Hobby and Supabase Free in Frankfurt, with a $0 monthly infrastructure budget while the group awaits a decision on cloud credits. |
| Privacy | Draft the English and German notice during implementation. The legal team reviews it before production rollout. |

![Hosting, authentication and storage for the pilot](./dashboard-diagram.png)

The Events lead still needs to choose the first workshop. At the demo, have two members try for the last seat, cancel the confirmed booking, and check the other member's status. Implementation starts after approval of the revised specification.

[Editable diagrams and UML](./community-dashboard.drawio) · [Architecture and recovery plan](./spec.md) · [Roles and acceptance criteria](./requirements.md) · [Delivery plan](./tasks.md)
