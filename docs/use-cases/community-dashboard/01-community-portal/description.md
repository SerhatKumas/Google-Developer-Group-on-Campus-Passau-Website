# Community dashboard proposal

Let's try the dashboard with one workshop. Today a member finds the workshop on our website and follows a link to register elsewhere. For the pilot, they could sign in, join the community, and see straight away whether they have a seat.

## How it would work

Everyone uses the same Google sign-in page. A new member can book or cancel a seat. If the workshop is full, they can join the waitlist. When a seat opens before registration closes, the first person waiting gets it.

An Events organizer writes the workshop page. The Events lead publishes it and sees who is coming. Each department lead manages their own team. The group lead and vice lead can move people between teams and appoint a new lead.

![How sign-in leads to member, organizer, department lead and group lead tools](./dashboard-roles.png)

The [detailed report for community review](../../../../output/pdf/community-dashboard-detailed-report.pdf) follows one workshop from sign-up through a lead handover. The first tab of the editable diagram, **Sign-in and role split**, shows where each role gets its permissions.

## What we would run

We can add the dashboard to the website we already maintain. Google handles sign-in. Our website checks each person's role in the community, and one PostgreSQL database holds team assignments, events and bookings. When two people try for the last seat, only one booking is confirmed.

![How the dashboard fits together](./dashboard-diagram.png)

## First workshop

Pick a new workshop whose sign-ups we can manage ourselves. Existing events can keep their current registration links. Before we build, let's agree on three things:

- Which workshop should we try, and does it also need to be reported in Bevy?
- Will Google sign-in work for everyone who needs to join?
- Who will own the hosting account and decide when we delete old attendee lists?

After approval, build sign-in first, then team assignments, event publishing, and bookings. At the demo, have two people try for the last seat. Cancel the confirmed booking and check that the other person moves up.

[One-page report](../../../../output/pdf/community-dashboard-proposal.pdf) · [Editable draw.io diagram](./community-dashboard.drawio) · [Detailed design and research](./spec.md) · [Permissions](./requirements.md) · [Delivery plan](./tasks.md)
