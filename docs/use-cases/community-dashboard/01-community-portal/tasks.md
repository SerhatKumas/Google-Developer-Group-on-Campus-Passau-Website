# Agile delivery and approval

**Review this PR first.** Record decisions about identity, department authority, event registration ownership and hosting on the PR. Revise this use case and its diagram on the same branch until the chapter explicitly approves the scope. Keep the branch available for the first approved implementation slice. Implementation and rollout each receive their own review.

| Increment | Deliverable and dependency | Demo / exit condition |
| --- | --- | --- |
| 1 · Identity and membership | After approval, choose the library/adapter against installed Next.js docs. Add chapter-owned test credentials, sessions, enrollment, privacy controls and a private dashboard. | A member joins once, returns to the intended event and can export or request erasure. Logout revokes the session. |
| 2 · Team governance | Build on active memberships. Bootstrap chapter leadership, add team-scoped assignments, atomic lead handover, suspension and audit. | Successor can publish in the policy test, predecessor loses that permission, another department remains isolated. |
| 3 · Event publication | Build on verified Events assignments. Implement draft, publish, details, calendar projection and cancellation. | An organizer drafts and the lead publishes a workshop visible on home, list and stable detail URL. |
| 4 · Member reservations | Build on published native events. Add seat allocation, cancellation, FIFO waitlist, private roster and My events. | Two members contest the last seat. The organizer sees one confirmation, then the correct promotion. |
| 5 · Chapter pilot | Select one workshop, verify retention, deployment costs, chapter-owned recovery, restore and erasure. Retain external registration for existing events. | An organizer reconciles the pilot's seat count. Chapter leadership reviews member feedback and chooses the next slice. |

- [ ] Chapter lead records which defaults are approved and what needs revision.
- [ ] Technical lead confirms deployment owner, budget and identity-provider choice.
- [ ] Events lead names the pilot workshop and verifies chapter-platform reporting obligations.
- [ ] Privacy owner confirms the notice, retention schedule and erasure procedure before processing live member data.
- [ ] At each increment, agree on the acceptance rows, demo a vertical slice, record feedback and revise the plan before expanding scope.

For each subsequent major feature, add or revise a numbered use case under this category, submit the documentation first and continue on its branch after approval. Candidate follow-ups are QR check-in (including duplicate scans), an opt-in directory (including withdrawal), and aggregate attendance reports (including small-group privacy). Prioritize these using observed pilot needs.
