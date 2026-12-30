# Buzz Lift local delivery report

30 December 2026

The local homepage, Gemini assistant, Studio, and isolated Practice Studio are running. This release completes the six Studio improvements listed in the admin backlog. The broader production launch remains open.

## Delivered

| Area | Working behavior |
| --- | --- |
| Visitor chat | Small talk, direct privacy replies, ordinary service wording, and follow-ups on the current topic. Gemini writes answers from approved public material. Known topics still get sourced answers when Gemini is busy or unavailable. |
| Inquiries | Admin owners, next-contact dates, missed follow-up filter, change history, private agency notes, and optional loss reasons. |
| Review | Version-specific reviewer and deadline, reassignment with stale-state checks, targeted notifications, mandatory change reasons, and internal notes visible only to authorized staff. |
| Delivery | Project delivery date, milestones, open tasks after each milestone, and weekly workload by assignee. |
| Reassignment | Preview selected work and move it together in one transaction. Invalid, stale, or out-of-project selections roll back the batch. |
| Activity | Admin-only filters for project, action, and UTC date. Cursor pagination for older history. New task reschedules record both dates. |

The database changes add tables and indexes. Existing decisions and shared comments retain their original records and visibility. The local restart expired active Studio sessions. Practice Studio uses fictional records in memory.

## Verification

- The 31-test Node suite passed. The tests exercise the inquiry-to-archive flow, database reopening, tenant and role boundaries, named reviews, private notes, stale decisions, bulk rollback, and task-date history.
- Chrome fixture checks passed at five widths in standard and reduced-motion modes.
- The audit script ran against a disposable database. It verified cross-client isolation and reproduced open workflow gaps such as duplicate report observations, loose publication evidence, and conversion without a contract gate.
- The running Gemini assistant answered all five messages from the reported conversation. Gemini wrote the service overview and the longer follow-up with all four source links. The bank-account question got a local privacy reply. The separately hosted Practice Studio returned HTTP 200.

## Production decisions and implementation still open

| Stage | Work that remains | Decision or dependency |
| --- | --- | --- |
| Commercial approval | Proposal versions, authorized acceptance, permission to start, invoicing and payment status, renewal and scope changes | Approver, contract and invoicing process, start policy, terms and currency |
| Access and protected media | Brand-scoped grants, revocation independent of assignments, privileged MFA and recovery, asset visibility, rights and scanning | Role and delegation policy, identity and storage choices, asset rights and migration review |
| Publishing and analytics | Destination and evidence verification, external job reconciliation, period-aware metric definitions and report release review | Initial social accounts and platforms, account authority, reporting definitions and external credentials |
| Notifications and closeout | Reliable email delivery, support cases, export and handover, retention and offboarding evidence | Delivery provider, support ownership, retention policy, and verified procedures |
| Launch operations | Backup and restore drill, access review, hosting and monitoring, production load and accessibility acceptance | Deployment target, budget, operating regions, test participants and launch authorization |

Build and verify the commercial and access gates before bringing in real client data. Then exercise one representative delivery from review through manual publishing and report release before enabling external automation. The [decision register](CHANGE-PLAN.md) maps the remaining decisions to the project blueprint.
