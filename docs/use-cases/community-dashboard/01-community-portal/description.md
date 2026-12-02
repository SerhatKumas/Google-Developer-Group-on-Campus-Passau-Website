# Community dashboard proposal

**Decision requested** · Approve or revise a one-event pilot. A visitor should be able to find a workshop, join the chapter through one sign-in page, reserve a seat and see whether it is confirmed. An Events organizer prepares the workshop, the Events lead publishes it, and chapter leadership can hand either job to a successor without editing the website.

Open [the editable draw.io file](./community-dashboard.drawio) in diagrams.net with **File → Open From → Device**. Start with **Who can do what**, then **System architecture**, **Core data relationships** and **Activity • Reserve the last seat**. Review the [permissions and acceptance criteria](./requirements.md) before the [architecture and research](./spec.md).

## What the repository already provides

| Surface in the clone | What exists today | Consequence for the pilot |
| --- | --- | --- |
| [Dashboard](../../../../src/app/dashboard/page.tsx) | A public portal with WhatsApp and GitHub links, a lead access button pointing to the contact form, and partner links | Send member and lead entry through one sign-in route. Keep public resource and partner links discoverable. |
| [Home](../../../../src/app/page.tsx), [events](../../../../src/app/events/page.tsx), [event details](../../../../src/app/events/%5Bslug%5D/page.tsx) | Shared event reads, a filterable list, stable slugs, calendar actions and external registration URLs | Preserve discovery and calendar links. Choose one registration owner per event so a member can tell where their seat is booked. |
| [Team](../../../../src/app/team/page.tsx) | Public editorial profiles grouped by team, with executive lead and vice lead | Keep public biography, publication consent and operational authority separate. A person can join without appearing here. |
| [Services](../../../../src/services/index.ts) and [public events API](../../../../src/app/api/events/route.ts) | Local fixtures, optional remote reads with fallback, public GET endpoint | Reuse the read interfaces. Private writes need durable storage and a real actor. |
| [Privacy](../../../../src/app/privacy/page.tsx), [imprint](../../../../src/app/impressum/page.tsx) | Notice covers forms, logs and external Bevy/Forms registration | Chapter owner reviews account, cookie, attendee and deletion disclosures before enrollment opens. |
| Gallery, partners and contact | Public media, partnerships and enquiries are already available | Keep these journeys public. A sponsor enquiry or a WhatsApp membership grants no dashboard role. |

## Decisions for the first review

| Decision | Proposed default | Who should confirm it |
| --- | --- | --- |
| Who can join? | Anyone with a Google account, including non-students, may explicitly join as a public member. Decide whether members without Google need another provider before the pilot. | Chapter lead and community lead |
| Who can appoint whom? | Leads assign core members to their own department. Chapter lead and vice lead may replace department leads. One lead per operational department for the pilot. | Chapter leadership |
| Who owns event registration? | Keep existing Forms/Bevy events external. Select one new workshop for native, capacity-limited RSVPs and a first-come waitlist. Confirm any official chapter-platform reporting obligation. | Events lead |
| Which infrastructure and data policy? | One Next.js deployment, Google sign-in and managed PostgreSQL in an approved EU region. Confirm operator, budget, account recovery, privacy text, retention and hosting before live data. | Technical lead and privacy owner |

## How to evaluate the pilot

At the review, demonstrate a new member booking the last seat, a second member moving up after cancellation, and a newly appointed Events lead continuing work from the same sign-in page. Compare the authoritative seat count with the organizer's roster. Ask one member and one organizer where they found their next action. Use those observations to choose the next increment.

The wider [dashboard brief](../README.md) includes check-in, directory views and operational metrics. QR attendance, opt-in directories and aggregate reports are later candidates, each with a separate use-case review. The [delivery plan](./tasks.md) identifies the first slice that can start after approval.
