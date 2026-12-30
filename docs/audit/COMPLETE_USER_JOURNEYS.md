# Complete user journeys

[Schema](DATABASE_SCHEMA_ANALYSIS.md) · [Permissions](ROLE_PERMISSION_MATRIX.md) · [Cross-role workflow](CROSS_ROLE_WORKFLOWS.md) · [Research blueprint §§2–6](../Buzz_Lift_Fresh_Research_Blueprint.md)

Each numbered journey line identifies the role and step position. Its linked record gives the remaining fields, including validation, exact API/storage effects, status, handoff, success, failure and required improvement. Shared step records keep the same action's column and permission mapping consistent across roles. A proxy clarifies which implemented role can demonstrate a proposed role's work. It grants no additional permission. Repeated review and revision steps retain distinct positions in each journey.

**Notation.** R reads, W writes and D deletes. “Scope” on an action with project means authenticated users.id/email/admin, projects.id/org, organizations.id/closed and memberships.org/user/role. Campaign actions also read campaigns.id/project. E means audit_events.actor/org/action/target written with generated id/created, with notifications.event/user for other members selected by memberships.org/user when org is set. General errors include 401 for session, 403 for authorization, 400 for validation, 409 for stale state, 413 for size and 429 for rate limits. Visible notices require a subsequent /state read. Current steps send neither email nor live publishing requests.

## Numbered roles

### V01 · Website visitor

Anonymous.

1. [Open public site](#home) · **Working**. Visitor to inquiry.
2. [Open assistant](#openai) · **Partially implemented**. Visitor or human contact.
3. [Submit a public question](#ask) · **Partially implemented**. Visitor to human for unresolved question.
4. [Submit inquiry and receive receipt](#inq) · **Working**. Admin opens leads.

### V02 · Prospective client or buyer

Anonymous; submitting a lead creates no login.

1. [Open public site](#home) · **Working**. Visitor to inquiry.
2. [Submit inquiry and receive receipt](#inq) · **Working**. Admin opens leads.
3. [Book and document discovery](#disc) · **Missing**. Sales then AM.
4. [Draft and release commercial scope](#prop) · **Missing**. Client owner and sales.
5. [Accept commercial scope and authorize start](#accept) · **Missing**. Administrator provisions.

### V03 · Client owner or company decision maker

No owner grant. Reviewer proxy covers limited shared actions.

1. [Draft and release commercial scope](#prop) · **Missing**. Client owner and sales.
2. [Accept commercial scope and authorize start](#accept) · **Missing**. Administrator provisions.
3. [Invite scoped member](#invite) · **Missing**. Recipient signs in.
4. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
5. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
6. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
7. [Save goals and guidance](#save) · **Partially implemented · existing path requires the step’s actual role**. Strategist.
8. [Kick off and fulfill onboarding](#kick) · **Missing**. Strategist.
9. [Develop strategy and get sign-off](#strat) · **Missing**. AM and creative team.
10. [Nominate reviewer and manage approval deadline](#nom) · **Missing**. Publisher after valid approval.
11. [Approve or reject a version](#client) · **Partially implemented · existing path requires the step’s actual role**. Publisher or creator.
12. [Propose and authorize paid budget](#budget) · **Missing**. Paid specialist.
13. [Read report](#readreport) · **Partially implemented · existing path requires the step’s actual role**. Client or account manager.
14. [Authorize scope adjustment](#change) · **Missing**. AM replans.
15. [Decide renewal or ending](#renew) · **Missing**. AM and admin.
16. [Complete handover and safe exit](#exit) · **Missing**. Admin archive.
17. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### V04 · Client marketing coordinator

No coordinator grant. Reviewer proxy also has approval power.

1. [Invite scoped member](#invite) · **Missing**. Recipient signs in.
2. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
3. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
4. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
5. [Save goals and guidance](#save) · **Partially implemented · existing path requires the step’s actual role**. Strategist.
6. [Upload shared image](#upload) · **Partially implemented · existing path requires the step’s actual role**. Creator or QA.
7. [Kick off and fulfill onboarding](#kick) · **Missing**. Strategist.
8. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
9. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
10. [Add shared feedback](#comment) · **Partially implemented · existing path requires the step’s actual role**. Counterpart checks thread.
11. [Nominate reviewer and manage approval deadline](#nom) · **Missing**. Publisher after valid approval.
12. [Authorize scope adjustment](#change) · **Missing**. AM replans.
13. [Read report](#readreport) · **Partially implemented · existing path requires the step’s actual role**. Client or account manager.
14. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### V05 · Designated client approver or legal reviewer

Reviewer exists. Designation and separate legal policy are missing.

1. [Invite scoped member](#invite) · **Missing**. Recipient signs in.
2. [Activate pending member](#act) · **Partially implemented**. Member signs in.
3. [Sign in](#login) · **Working**. Review assigned view.
4. [Open authorized workspace](#state) · **Working**. User opens task or record.
5. [Read activity](#notices) · **Broken**. User finds work manually.
6. [Read tasks and calendar](#cal) · **Working**. Open item or task.
7. [Read current and previous versions](#preview) · **Working**. Review or publish.
8. [Download asset](#download) · **Unauthorized access possible**. Person uses asset.
9. [Add shared feedback](#comment) · **Partially implemented**. Counterpart checks thread.
10. [Nominate reviewer and manage approval deadline](#nom) · **Missing**. Publisher after valid approval.
11. [Approve or reject a version](#client) · **Partially implemented**. Publisher or creator.
12. [Read current and previous versions](#preview) · **Working**. Review or publish.
13. [Read report](#readreport) · **Working**. Client or account manager.
14. [End session](#logout) · **Working**. None.

### V06 · Client stakeholder or viewer

No read-only grant.

1. [Invite scoped member](#invite) · **Missing**. Recipient signs in.
2. [Grant and use read-only client access](#view) · **Missing**. Client stakeholder.
3. [Read report](#readreport) · **Partially implemented · existing path requires the step’s actual role**. Client or account manager.

### A01 · Agency owner or global admin

Global admin.

1. [Provision owner account](#own) · **Working**. Admin signs in.
2. [Sign in](#login) · **Working**. Review assigned view.
3. [Open authorized workspace](#state) · **Working**. User opens task or record.
4. [Review lead cards and history](#leads) · **Working**. Qualification.
5. [Update qualification](#stage) · **Working**. Sales proxy decides next action.
6. [Book and document discovery](#disc) · **Missing**. Sales then AM.
7. [Draft and release commercial scope](#prop) · **Missing**. Client owner and sales.
8. [Accept commercial scope and authorize start](#accept) · **Missing**. Administrator provisions.
9. [Convert qualified lead](#win) · **Partially implemented**. Admin grants access.
10. [Assign accountable account manager](#am) · **Missing**. Account manager.
11. [Add, change or remove a grant](#grant) · **Partially implemented**. Operator activates or member refreshes.
12. [Activate pending member](#act) · **Partially implemented**. Member signs in.
13. [Create campaign](#campaign) · **Partially implemented**. Production planning.
14. [Create task](#task) · **Partially implemented**. Assignee refreshes.
15. [Reassign task](#assigntask) · **Partially implemented**. New assignee.
16. [Reschedule task](#day) · **Working**. Owner checks date.
17. [Create draft](#draft) · **Working**. Creator submits.
18. [Reassign content owner](#assign) · **Partially implemented**. New assignee.
19. [Read tasks and calendar](#cal) · **Working**. Open item or task.
20. [Read current and previous versions](#preview) · **Working**. Review or publish.
21. [Approve internally or request changes](#qa) · **Partially implemented**. Client reviewer or creator.
22. [Read activity](#notices) · **Broken**. User finds work manually.
23. [Share campaign snapshot](#report) · **Partially implemented**. Client consumes.
24. [Suspend grant and invalidate affected access](#suspend) · **Missing**. Manager reassigns separately.
25. [Complete handover and safe exit](#exit) · **Missing**. Admin archive.
26. [Archive organization](#archive) · **Broken**. Manual export/reconciliation.
27. [End session](#logout) · **Working**. None.

### A02 · Sales executive or business development

No seller grant. Admin proxy handles existing steps.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Review lead cards and history](#leads) · **Partially implemented · existing path requires the step’s actual role**. Qualification.
4. [Resolve duplicate and assign seller](#dedup) · **Missing**. Sales Executive.
5. [Book and document discovery](#disc) · **Missing**. Sales then AM.
6. [Update qualification](#stage) · **Partially implemented · existing path requires the step’s actual role**. Sales proxy decides next action.
7. [Draft and release commercial scope](#prop) · **Missing**. Client owner and sales.
8. [Accept commercial scope and authorize start](#accept) · **Missing**. Administrator provisions.
9. [Convert qualified lead](#win) · **Partially implemented · existing path requires the step’s actual role**. Admin grants access.
10. [Assign accountable account manager](#am) · **Missing**. Account manager.
11. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
12. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A03 · Account manager or project manager

No dedicated grant. Admin/team proxy as allowed in step.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Assign accountable account manager](#am) · **Missing**. Account manager.
4. [Kick off and fulfill onboarding](#kick) · **Missing**. Strategist.
5. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
6. [Save goals and guidance](#save) · **Partially implemented · existing path requires the step’s actual role**. Strategist.
7. [Plan milestones and campaign delivery](#plan) · **Missing**. Creative lead and staff.
8. [Create campaign](#campaign) · **Partially implemented · existing path requires the step’s actual role**. Production planning.
9. [Create task](#task) · **Partially implemented · existing path requires the step’s actual role**. Assignee refreshes.
10. [Reassign task](#assigntask) · **Partially implemented · existing path requires the step’s actual role**. New assignee.
11. [Reschedule task](#day) · **Partially implemented · existing path requires the step’s actual role**. Owner checks date.
12. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
13. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
14. [Nominate reviewer and manage approval deadline](#nom) · **Missing**. Publisher after valid approval.
15. [Authorize scope adjustment](#change) · **Missing**. AM replans.
16. [Draft, verify and release report](#verifyreport) · **Missing**. Client reviews or renews.
17. [Share campaign snapshot](#report) · **Partially implemented · existing path requires the step’s actual role**. Client consumes.
18. [Open and resolve a support case](#support) · **Missing**. Account manager/security.
19. [Decide renewal or ending](#renew) · **Missing**. AM and admin.
20. [Complete handover and safe exit](#exit) · **Missing**. Admin archive.
21. [Archive organization](#archive) · **Partially implemented · existing path requires the step’s actual role**. Manual export/reconciliation.
22. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A04 · Social strategist

Team proxy. Dedicated strategy sign-off absent.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
4. [Download asset](#download) · **Partially implemented · existing path requires the step’s actual role**. Person uses asset.
5. [Develop strategy and get sign-off](#strat) · **Missing**. AM and creative team.
6. [Create campaign](#campaign) · **Partially implemented · existing path requires the step’s actual role**. Production planning.
7. [Plan milestones and campaign delivery](#plan) · **Missing**. Creative lead and staff.
8. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
9. [Create task](#task) · **Partially implemented · existing path requires the step’s actual role**. Assignee refreshes.
10. [Create draft](#draft) · **Partially implemented · existing path requires the step’s actual role**. Creator submits.
11. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
12. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A05 · Copywriter

Team proxy; self-created or assigned work.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
5. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
6. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
7. [Record structured copy and proof](#copy) · **Missing**. Design and QA.
8. [Create draft](#draft) · **Partially implemented · existing path requires the step’s actual role**. Creator submits.
9. [Add shared feedback](#comment) · **Partially implemented · existing path requires the step’s actual role**. Counterpart checks thread.
10. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
11. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
12. [Create new revision](#edit) · **Partially implemented · existing path requires the step’s actual role**. Resubmit to QA.
13. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
14. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A06 · Graphic designer or illustrator

Team proxy with shared library.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
5. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
6. [Download asset](#download) · **Partially implemented · existing path requires the step’s actual role**. Person uses asset.
7. [Create and license original media](#rights) · **Missing**. Creative lead.
8. [Upload shared image](#upload) · **Partially implemented · existing path requires the step’s actual role**. Creator or QA.
9. [Create draft](#draft) · **Partially implemented · existing path requires the step’s actual role**. Creator submits.
10. [Create new revision](#edit) · **Partially implemented · existing path requires the step’s actual role**. Resubmit to QA.
11. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
12. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
13. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A07 · Video editor

Team proxy for tasks and still images only.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
5. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
6. [Download asset](#download) · **Partially implemented · existing path requires the step’s actual role**. Person uses asset.
7. [Create and license original media](#rights) · **Missing**. Creative lead.
8. [Create draft](#draft) · **Partially implemented · existing path requires the step’s actual role**. Creator submits.
9. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
10. [Complete task](#done) · **Partially implemented · existing path requires the step’s actual role**. Manager sees completion.
11. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A08 · Photographer

Team proxy for still image work.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
4. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
5. [Create and license original media](#rights) · **Missing**. Creative lead.
6. [Upload shared image](#upload) · **Partially implemented · existing path requires the step’s actual role**. Creator or QA.
7. [Download asset](#download) · **Partially implemented · existing path requires the step’s actual role**. Person uses asset.
8. [Create draft](#draft) · **Partially implemented · existing path requires the step’s actual role**. Creator submits.
9. [Create new revision](#edit) · **Partially implemented · existing path requires the step’s actual role**. Resubmit to QA.
10. [Request internal review](#submit) · **Partially implemented · existing path requires the step’s actual role**. Admin approver queue.
11. [Complete task](#done) · **Partially implemented · existing path requires the step’s actual role**. Manager sees completion.
12. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A09 · Creative lead or QA reviewer

No delegated QA grant. Global admin proxy.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
5. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
6. [Download asset](#download) · **Partially implemented · existing path requires the step’s actual role**. Person uses asset.
7. [Record private corrections and QA decision](#private) · **Missing**. Creator or client approver.
8. [Add shared feedback](#comment) · **Partially implemented · existing path requires the step’s actual role**. Counterpart checks thread.
9. [Approve internally or request changes](#qa) · **Partially implemented · existing path requires the step’s actual role**. Client reviewer or creator.
10. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
11. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A10 · Publisher or social media manager

Admin or assigned team proxy.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
5. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
6. [Record a local schedule](#sched) · **Partially implemented · existing path requires the step’s actual role**. Native publisher.
7. [Verify destination and publish externally](#native) · **Missing**. Analyst on verified success.
8. [Record publication outcome](#out) · **Partially implemented · existing path requires the step’s actual role**. Analyst or manual retry.
9. [Reconcile unknown publication and pause unsafe work](#recon) · **Missing**. Publisher and manager.
10. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
11. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A11 · Community manager

Proposed native work. No app role.

1. [Triage community interactions](#comm) · **Missing**. Community manager or AM.
2. [Open and resolve a support case](#support) · **Missing**. Account manager/security.

### A12 · Paid media specialist or performance marketer

No paid authority. Team proxy for generic content/observations.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read brand material](#profile) · **Partially implemented · existing path requires the step’s actual role**. Client or strategist updates.
4. [Propose and authorize paid budget](#budget) · **Missing**. Paid specialist.
5. [Launch, monitor or pause paid media](#ads) · **Missing**. Finance and analyst.
6. [Reconcile unknown publication and pause unsafe work](#recon) · **Missing**. Publisher and manager.
7. [Record manual observation](#metric) · **Partially implemented · existing path requires the step’s actual role**. Admin prepares report.
8. [Validate and reconcile performance data](#import) · **Missing**. Analyst → AM.
9. [Read report](#readreport) · **Partially implemented · existing path requires the step’s actual role**. Client or account manager.
10. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A13 · Creator, influencer or freelancer

No narrow collaborator grant. Team is overbroad.

1. [Accept limited contract assignment](#freelance) · **Missing**. QA reviews licensed version.
2. [Create and license original media](#rights) · **Missing**. Creative lead.
3. [Record private corrections and QA decision](#private) · **Missing**. Creator or client approver.

### A14 · Analyst or reporting specialist

No analyst grant. Team proxy captures own measures and admin releases reports.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read tasks and calendar](#cal) · **Partially implemented · existing path requires the step’s actual role**. Open item or task.
4. [Read current and previous versions](#preview) · **Partially implemented · existing path requires the step’s actual role**. Review or publish.
5. [Record manual observation](#metric) · **Partially implemented · existing path requires the step’s actual role**. Admin prepares report.
6. [Validate and reconcile performance data](#import) · **Missing**. Analyst → AM.
7. [Draft, verify and release report](#verifyreport) · **Missing**. Client reviews or renews.
8. [Share campaign snapshot](#report) · **Partially implemented · existing path requires the step’s actual role**. Client consumes.
9. [Read report](#readreport) · **Partially implemented · existing path requires the step’s actual role**. Client or account manager.
10. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A15 · Finance manager

No finance grant or screen.

1. [Draft and release commercial scope](#prop) · **Missing**. Client owner and sales.
2. [Accept commercial scope and authorize start](#accept) · **Missing**. Administrator provisions.
3. [Propose and authorize paid budget](#budget) · **Missing**. Paid specialist.
4. [Issue and reconcile invoices and credits](#finance) · **Missing**. Finance and account manager.
5. [Decide renewal or ending](#renew) · **Missing**. AM and admin.
6. [Complete handover and safe exit](#exit) · **Missing**. Admin archive.

### A16 · Technical support or security administrator

Operator or admin proxy.

1. [Sign in](#login) · **Partially implemented · existing path requires the step’s actual role**. Review assigned view.
2. [Open authorized workspace](#state) · **Partially implemented · existing path requires the step’s actual role**. User opens task or record.
3. [Read activity](#notices) · **Partially implemented · existing path requires the step’s actual role**. User finds work manually.
4. [Open and resolve a support case](#support) · **Missing**. Account manager/security.
5. [Suspend grant and invalidate affected access](#suspend) · **Missing**. Manager reassigns separately.
6. [Recover privileged access and review incident](#security) · **Missing**. Technical security lead and accountable owner.
7. [End session](#logout) · **Partially implemented · existing path requires the step’s actual role**. None.

### A17 · CMS or marketing editor

No app editor grant.

1. [Draft, approve and publish marketing content](#cms) · **Missing**. Public visitors.
2. [Open public site](#home) · **Working**. Visitor to inquiry.

### V07 · External social audience

No Buzz Lift account by default.

1. [Engage with published work](#audience) · **Unable to verify**. Community manager.
2. [Triage community interactions](#comm) · **Missing**. Community manager or AM.

### V08 · Job applicant or partner creator

Optional public audience pending hiring decision.

1. [Open public site](#home) · **Working**. Visitor to inquiry.
2. [Submit job or creator application](#apply) · **Missing**. Recruiting team.

### T01 · Assigned team member

Implemented role, one grant per organization.

1. [Activate pending member](#act) · **Partially implemented**. Member signs in.
2. [Sign in](#login) · **Working**. Review assigned view.
3. [Open authorized workspace](#state) · **Working**. User opens task or record.
4. [Read activity](#notices) · **Broken**. User finds work manually.
5. [Read brand material](#profile) · **Working**. Client or strategist updates.
6. [Upload shared image](#upload) · **Partially implemented**. Creator or QA.
7. [Download asset](#download) · **Unauthorized access possible**. Person uses asset.
8. [Create campaign](#campaign) · **Partially implemented**. Production planning.
9. [Read tasks and calendar](#cal) · **Working**. Open item or task.
10. [Create task](#task) · **Partially implemented**. Assignee refreshes.
11. [Complete task](#done) · **Working**. Manager sees completion.
12. [Create draft](#draft) · **Working**. Creator submits.
13. [Read current and previous versions](#preview) · **Working**. Review or publish.
14. [Add shared feedback](#comment) · **Partially implemented**. Counterpart checks thread.
15. [Request internal review](#submit) · **Working**. Admin approver queue.
16. [Create new revision](#edit) · **Working**. Resubmit to QA.
17. [Request internal review](#submit) · **Working**. Admin approver queue.
18. [Record a local schedule](#sched) · **Partially implemented**. Native publisher.
19. [Record publication outcome](#out) · **Partially implemented**. Analyst or manual retry.
20. [Record manual observation](#metric) · **Partially implemented**. Admin prepares report.
21. [Read report](#readreport) · **Working**. Client or account manager.
22. [End session](#logout) · **Working**. None.

### T02 · Local system operator

CLI and filesystem authority, separate from authenticated app roles.

1. [Provision owner account](#own) · **Working**. Admin signs in.
2. [Provision second admin](#second) · **Working**. Second admin signs in.
3. [Activate pending member](#act) · **Partially implemented**. Member signs in.
4. [Recover privileged access and review incident](#security) · **Missing**. Technical security lead and accountable owner.

## Current step records

Field 1 is the numbered position above and field 2 is that journey's role. Roles listed here are cross-references. Evidence applies to code on disk except where a running-instance difference is called out. [Public form](../../index.html), [browser requests](../../site.js), [Studio UI](../../studio.js), [server reads and guards](../../server.mjs), [assistant](../../assistant.mjs), [integration tests](../../journey.test.mjs), [DDL](../../schema.sql).

<a id="home"></a>
### Open public site

- **2 Roles with this step** Website visitor, Prospective client or buyer, CMS or marketing editor, Job applicant or partner creator.
- **3 Screen** Home. **4 Action** Open public site. **5 Inputs** URL and optional campaign tags.
- **6 Frontend** Navigation links. **7 Backend** Host and exact static pathname. **8 API** GET /; static GETs.
- **9 Tables** None. **10 Columns** None.
- **11 Permission** Public. **12 Constraints** Allowlisted paths only. **13 Status transition** URL → page.
- **14 Display** Services and inquiry link. **15 Notifications** None. **16 Handoff** Visitor to inquiry.
- **17 Success** 200 in current source. **18 Failure** Tagged URL 401 in old instance. **19 Classification** Working. **20 Improvement** Deploy updated build.

<a id="openai"></a>
### Open assistant

- **2 Roles with this step** Website visitor.
- **3 Screen** Home header. **4 Action** Open assistant. **5 Inputs** Launcher click.
- **6 Frontend** Dialog focus and availability message. **7 Backend** Local quota; provider enabled and configured. **8 API** GET /assistant/status.
- **9 Tables** None. **10 Columns** None.
- **11 Permission** Public. **12 Constraints** Runtime options only. **13 Status transition** Closed → open.
- **14 Display** Unavailable text and contact link by default. **15 Notifications** None. **16 Handoff** Visitor or human contact.
- **17 Success** Current source returns available=false. **18 Failure** Old instance 401. **19 Classification** Partially implemented. **20 Improvement** Review floating design after video.

<a id="ask"></a>
### Submit a public question

- **2 Roles with this step** Website visitor.
- **3 Screen** Assistant dialog. **4 Action** Submit a public question. **5 Inputs** question, consent.
- **6 Frontend** Required checkbox, length ≤400. **7 Backend** Same-origin JSON ≤2048 bytes, exact shape, consent, known intent, approved evidence. **8 API** POST /assistant.
- **9 Tables** None. **10 Columns** Curated local passages only.
- **11 Permission** Public. **12 Constraints** Evidence whitelist, no durable chat. **13 Status transition** Waiting → answer, fallback or unavailable.
- **14 Display** Approved excerpts and links if enabled. **15 Notifications** None. **16 Handoff** Visitor to human for unresolved question.
- **17 Success** Offline adapter contract works. **18 Failure** Live provider unavailable, throttle or fallback. **19 Classification** Partially implemented. **20 Improvement** Approved transport and protected runtime credential.

<a id="inq"></a>
### Submit inquiry and receive receipt

- **2 Roles with this step** Website visitor, Prospective client or buyer.
- **3 Screen** Home contact. **4 Action** Submit inquiry and receive receipt. **5 Inputs** name, email, business, service, message, optional requestId.
- **6 Frontend** Required fields, email/length, select and in-flight lock. **7 Backend** Trim, email, allowed service, name≤80/business≤100/message 10–2000, UUIDv4, payload match, quota. **8 API** POST /inquire.
- **9 Tables** inquiries, inquiry_receipts, lead_history, audit_events. **10 Columns** W inquiries.name,email,business,service,message; receipt.inquiry,request_id,payload_digest,reference; history.lead,stage; audit.action,target. Replay R receipt.reference,payload_digest.
- **11 Permission** Public. **12 Constraints** Unique key/reference; FK lead; one transaction. **13 Status transition** None → new; replay unchanged.
- **14 Display** Success and opaque reference. **15 Notifications** Audit; no automatic email or seller alert. **16 Handoff** Admin opens leads.
- **17 Success** 201 initial, 200 same request. **18 Failure** 400 invalid, 409 conflict, 429 limit; fresh key may duplicate. **19 Classification** Working. **20 Improvement** Apply source to running instance; cross-request dedup and routing.

<a id="own"></a>
### Provision owner account

- **2 Roles with this step** Agency owner or global admin, Local system operator.
- **3 Screen** Local terminal. **4 Action** Provision owner account. **5 Inputs** email/password.
- **6 Frontend** Masked input. **7 Backend** No existing admin, valid email and 12–128 character password. **8 API** CLI admin.
- **9 Tables** users, audit_events. **10 Columns** R users.admin,email; W email,hash,admin; audit.action,target.
- **11 Permission** Trusted operator. **12 Constraints** Unique email and transactional count check. **13 Status transition** No admin → one active.
- **14 Display** Account ready. **15 Notifications** System audit. **16 Handoff** Admin signs in.
- **17 Success** First admin created. **18 Failure** Invalid/existing admin rejected. **19 Classification** Working. **20 Improvement** Privileged recovery and MFA.

<a id="second"></a>
### Provision second admin

- **2 Roles with this step** Local system operator.
- **3 Screen** Local terminal. **4 Action** Provision second admin. **5 Inputs** email/password.
- **6 Frontend** Masked input. **7 Backend** Exactly one admin, unique email and valid password/email. **8 API** CLI second-admin.
- **9 Tables** users, audit_events. **10 Columns** R users.admin,email; W email,hash,admin; audit.action,target.
- **11 Permission** Trusted operator. **12 Constraints** Unique email; transactional admin cap. **13 Status transition** One → two admins.
- **14 Display** Account ready. **15 Notifications** System audit. **16 Handoff** Second admin signs in.
- **17 Success** Original preserved. **18 Failure** Duplicate or third denied. **19 Classification** Working. **20 Improvement** Scoped grants.

<a id="act"></a>
### Activate pending member

- **2 Roles with this step** Designated client approver or legal reviewer, Agency owner or global admin, Assigned team member, Local system operator.
- **3 Screen** Local terminal. **4 Action** Activate pending member. **5 Inputs** email/password.
- **6 Frontend** Masked input. **7 Backend** NULL hash and membership in open org; validates password. **8 API** CLI activate.
- **9 Tables** users, memberships, organizations, audit_events. **10 Columns** R users.id,email,hash; memberships.user,org; organizations.id,closed; W users.hash, audit.action,target.
- **11 Permission** Trusted operator. **12 Constraints** FK grant and transactional update. **13 Status transition** Pending → active.
- **14 Display** Account ready. **15 Notifications** Audit only. **16 Handoff** Member signs in.
- **17 Success** Authentication becomes possible. **18 Failure** No pending active grant rejected. **19 Classification** Partially implemented. **20 Improvement** Verified expiring invite and account security.

<a id="login"></a>
### Sign in

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Agency owner or global admin, Sales executive or business development, Account manager or project manager, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Creative lead or QA reviewer, Publisher or social media manager, Paid media specialist or performance marketer, Analyst or reporting specialist, Technical support or security administrator, Assigned team member.
- **3 Screen** Studio sign-in. **4 Action** Sign in. **5 Inputs** email/password.
- **6 Frontend** Required email and password; busy state. **7 Backend** Origin, scrypt credential check, throttle. **8 API** POST /login.
- **9 Tables** users, audit_events. **10 Columns** R users.id,email,hash,admin; W audit.actor,action.
- **11 Permission** Active credentials. **12 Constraints** Unique email; runtime session. **13 Status transition** Absent → eight-hour session.
- **14 Display** Authenticated Studio. **15 Notifications** Login audit. **16 Handoff** Review assigned view.
- **17 Success** 200 cookie issued. **18 Failure** 401 credentials, 429 limit. **19 Classification** Working. **20 Improvement** TLS, Secure cookie, MFA and recovery.

<a id="state"></a>
### Open authorized workspace

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Agency owner or global admin, Sales executive or business development, Account manager or project manager, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Creative lead or QA reviewer, Publisher or social media manager, Paid media specialist or performance marketer, Analyst or reporting specialist, Technical support or security administrator, Assigned team member.
- **3 Screen** Studio Overview/Projects. **4 Action** Open authorized workspace. **5 Inputs** Session and optional filter.
- **6 Frontend** Conditional panes and local filters. **7 Backend** Session/identity and live grant/owner/version scoping. **8 API** GET /studio; GET /state.
- **9 Tables** users, organizations, memberships, projects, scoped descendants. **10 Columns** R users.id,email,admin; organizations.id,name,closed; memberships.org,user,role; projects.id,org,name,goals,brand; child projections in RBAC Read Scope and steps below.
- **11 Permission** Session; admin or grant for work. **12 Constraints** FK hierarchy; app-only role filtering. **13 Status transition** Unchanged.
- **14 Display** Authorized panes and data. **15 Notifications** Read existing notices only. **16 Handoff** User opens task or record.
- **17 Success** Current scope shown. **18 Failure** 403 on writes; 401 missing session; empty work with no grant. **19 Classification** Working. **20 Improvement** Paginate lists and reduce exposure in archived admin payload.

<a id="logout"></a>
### End session

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Agency owner or global admin, Sales executive or business development, Account manager or project manager, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Creative lead or QA reviewer, Publisher or social media manager, Paid media specialist or performance marketer, Analyst or reporting specialist, Technical support or security administrator, Assigned team member.
- **3 Screen** Studio sidebar. **4 Action** End session. **5 Inputs** Current cookie.
- **6 Frontend** Sign-out button. **7 Backend** Active session and same-origin request; exempt from POST cap. **8 API** POST /logout.
- **9 Tables** users, audit_events. **10 Columns** R users.id,email,admin; W audit.actor,action.
- **11 Permission** Authenticated. **12 Constraints** Token in memory. **13 Status transition** Signed in → removed.
- **14 Display** Signed-out status. **15 Notifications** Audit only. **16 Handoff** None.
- **17 Success** Subsequent /state 401. **18 Failure** Expired session or failed request. **19 Classification** Working. **20 Improvement** Invalidate all sessions on suspension.

<a id="leads"></a>
### Review lead cards and history

- **2 Roles with this step** Agency owner or global admin, Sales executive or business development.
- **3 Screen** Admin Inquiries. **4 Action** Review lead cards and history. **5 Inputs** Session, optional stage/reference query.
- **6 Frontend** Admin-only pane, local filter. **7 Backend** Admin-only lead projection. **8 API** GET /state.
- **9 Tables** inquiries, inquiry_receipts, lead_history. **10 Columns** R inquiries.id,name,email,business,service,message,created,stage,project; receipts.inquiry,reference; history.lead,stage,created.
- **11 Permission** Admin. **12 Constraints** Unique project, optional receipt. **13 Status transition** Unchanged.
- **14 Display** Contact, history, status, reference. **15 Notifications** None. **16 Handoff** Qualification.
- **17 Success** Admin finds lead. **18 Failure** No leads returned to members. **19 Classification** Working. **20 Improvement** Scoped seller permission and assigned lead alerts.

<a id="stage"></a>
### Update qualification

- **2 Roles with this step** Agency owner or global admin, Sales executive or business development.
- **3 Screen** Inquiries. **4 Action** Update qualification. **5 Inputs** lead,previous,stage.
- **6 Frontend** Dropdown; no same stage option. **7 Backend** Admin, current expected stage, not won, allowed different stage. **8 API** POST /change stage.
- **9 Tables** inquiries, lead_history, audit_events. **10 Columns** R inquiries.id,stage; W inquiries.stage,project; history.lead,stage,actor; audit.actor,action,target.
- **11 Permission** Admin. **12 Constraints** CHECK state; prior-state test app only. **13 Status transition** Non-won → contacted/qualified/lost.
- **14 Display** Updated lead and history. **15 Notifications** Audit only. **16 Handoff** Sales proxy decides next action.
- **17 Success** 200 change. **18 Failure** 409 stale, 400 invalid. **19 Classification** Working. **20 Improvement** Record qualification evidence and rejected/lost reason.

<a id="win"></a>
### Convert qualified lead

- **2 Roles with this step** Agency owner or global admin, Sales executive or business development.
- **3 Screen** Inquiries. **4 Action** Convert qualified lead. **5 Inputs** lead,previous,stage=won,name.
- **6 Frontend** Required name, form shown for qualified. **7 Backend** Admin, matching qualified state and name length. **8 API** POST /change stage.
- **9 Tables** inquiries, organizations, projects, lead_history, audit_events. **10 Columns** R lead.id,stage,business; W organizations.name; projects.org,name; inquiries.stage,project; history.lead,stage,actor; audit.actor,org,action,target.
- **11 Permission** Admin. **12 Constraints** Unique project per org and won link CHECK; atomic. **13 Status transition** qualified → won and open org.
- **14 Display** Project jump. **15 Notifications** Audit, no members yet. **16 Handoff** Admin grants access.
- **17 Success** New org/project linked. **18 Failure** 400 no qualification/name, 409 stale. **19 Classification** Partially implemented. **20 Improvement** Contract, authorized scope/start and assigned manager gate.

<a id="grant"></a>
### Add, change or remove a grant

- **2 Roles with this step** Agency owner or global admin.
- **3 Screen** People & access. **4 Action** Add, change or remove a grant. **5 Inputs** project,email,role.
- **6 Frontend** Required email, dropdown. **7 Backend** Admin on open org; target non-admin; work ownership prevents removal/demotion. **8 API** POST /change member.
- **9 Tables** users, memberships, organizations, projects, campaigns, tasks, items, audit_events, notifications. **10 Columns** R users.id,email,admin; project.id,org; org.closed; campaigns.id,project; items.campaign,owner; tasks.campaign,owner. W users.email if new; I/U/D memberships.org,user,role; E.
- **11 Permission** Admin. **12 Constraints** PK org,user, allowed role, app ownership checks. **13 Status transition** Absent/team/reviewer → team/reviewer/removed.
- **14 Display** Active/pending roster. **15 Notifications** Membership event rows filtered out. **16 Handoff** Operator activates or member refreshes.
- **17 Success** Grant changed. **18 Failure** 400 owns work/invalid target, 403 closed. **19 Classification** Partially implemented. **20 Improvement** Independent suspension and session invalidation.

<a id="profile"></a>
### Read brand material

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Account manager or project manager, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Paid media specialist or performance marketer, Assigned team member.
- **3 Screen** Project onboarding. **4 Action** Read brand material. **5 Inputs** Scoped grant.
- **6 Frontend** Project disclosure and file links. **7 Backend** Scoped snapshot, shared project library. **8 API** GET /state.
- **9 Tables** organizations, projects, memberships, assets, audit_events. **10 Columns** R org.id,name,closed; projects.id,org,name,goals,brand; membership.org,user,role; assets.id,project,name; profile action max event id.
- **11 Permission** Org member or admin. **12 Constraints** Project/org unique and asset ownership FK. **13 Status transition** Unchanged.
- **14 Display** Goals, guidance, file names. **15 Notifications** None. **16 Handoff** Client or strategist updates.
- **17 Success** Own data shown. **18 Failure** Other tenant omitted. **19 Classification** Working. **20 Improvement** Brand scopes and visibility.

<a id="save"></a>
### Save goals and guidance

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Account manager or project manager.
- **3 Screen** Project onboarding. **4 Action** Save goals and guidance. **5 Inputs** project,revision,goals,brand.
- **6 Frontend** Required textareas ≤3000. **7 Backend** Any open member or admin, current profile revision and nonempty valid text. **8 API** POST /change profile.
- **9 Tables** projects plus scope and events. **10 Columns** R scope and audit max id by org/action; W projects.goals,brand; E.
- **11 Permission** Org member or admin. **12 Constraints** FK, optimistic comparison. **13 Status transition** R → latest profile audit id; replaced text.
- **14 Display** Saved profile. **15 Notifications** Profile visible on peer refresh. **16 Handoff** Strategist.
- **17 Success** 200 update. **18 Failure** 409 stale, 403 denied. **19 Classification** Partially implemented. **20 Improvement** Brand brief revisions and checklist.

<a id="upload"></a>
### Upload shared image

- **2 Roles with this step** Client marketing coordinator, Graphic designer or illustrator, Photographer, Assigned team member.
- **3 Screen** Project onboarding. **4 Action** Upload shared image. **5 Inputs** project,file converted to name/data.
- **6 Frontend** PNG/JPEG chooser, 2 MiB cap. **7 Backend** Scope, filename≤100, canonical base64, signature and >16 bytes to 2 MiB. **8 API** POST /change asset.
- **9 Tables** assets and scope/events. **10 Columns** R scope; W assets.project,name,bytes,actor; E.
- **11 Permission** Org member or admin. **12 Constraints** FKs, length CHECK. **13 Status transition** None → shared asset.
- **14 Display** Name and download. **15 Notifications** Asset visible on peer refresh. **16 Handoff** Creator or QA.
- **17 Success** Stored. **18 Failure** 400 invalid or 413 size/403 permission. **19 Classification** Partially implemented. **20 Improvement** Quarantine, rights and asset visibility.

<a id="download"></a>
### Download asset

- **2 Roles with this step** Designated client approver or legal reviewer, Social strategist, Graphic designer or illustrator, Video editor, Photographer, Creative lead or QA reviewer, Assigned team member.
- **3 Screen** Project or preview. **4 Action** Download asset. **5 Inputs** asset id.
- **6 Frontend** Download link. **7 Backend** Session, open owning org membership or global admin; no release requirement. **8 API** GET /asset/:id.
- **9 Tables** assets, projects, organizations, memberships, users, audit_events, notifications. **10 Columns** R assets.id,project,name,bytes,actor; R scope; E.
- **11 Permission** Any active org member or admin. **12 Constraints** FK hierarchy; app-only authorization. **13 Status transition** Unchanged.
- **14 Display** Forced attachment. **15 Notifications** Audit, download notice hidden. **16 Handoff** Person uses asset.
- **17 Success** 200 for permitted org. **18 Failure** 401 session, 403 wrong org. **19 Classification** Unauthorized access possible. **20 Improvement** Reviewer can download within own project before draft release; distinguish asset audiences.

<a id="campaign"></a>
### Create campaign

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager, Social strategist, Assigned team member.
- **3 Screen** Project planning. **4 Action** Create campaign. **5 Inputs** project,name,brief.
- **6 Frontend** Required title/brief ≤100/3000. **7 Backend** Open org plus team/admin, nonempty length. **8 API** POST /change campaign.
- **9 Tables** campaigns and scope/events. **10 Columns** R scope; W campaigns.project,name,brief; E.
- **11 Permission** Team or admin. **12 Constraints** FK project. **13 Status transition** None → exists.
- **14 Display** Brief and calendar. **15 Notifications** campaign visible on peer refresh. **16 Handoff** Production planning.
- **17 Success** Created. **18 Failure** 400 form, 403 reviewer. **19 Classification** Partially implemented. **20 Improvement** Add campaign state, owner, approved version and deadlines.

<a id="cal"></a>
### Read tasks and calendar

- **2 Roles with this step** Client marketing coordinator, Designated client approver or legal reviewer, Agency owner or global admin, Account manager or project manager, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Creative lead or QA reviewer, Publisher or social media manager, Analyst or reporting specialist, Assigned team member.
- **3 Screen** Studio projects or deadline view. **4 Action** Read tasks and calendar. **5 Inputs** Scope and optional filters.
- **6 Frontend** Role display and date filters. **7 Backend** Snapshot authorizes task owner/admin and released client posts. **8 API** GET /state.
- **9 Tables** campaigns,tasks,items,versions,approvals and scope. **10 Columns** R tasks.id,campaign,title,owner,day,done; items.id,campaign,title,channel,day,owner,status; versions.id,item and approvals.version,phase,decision for release.
- **11 Permission** Admin, team for owned work, reviewer released posts only. **12 Constraints** FK ancestry and app filters. **13 Status transition** Unchanged.
- **14 Display** Tasks and/or post status/calendar. **15 Notifications** None. **16 Handoff** Open item or task.
- **17 Success** Scoped calendar shown. **18 Failure** Other rows omitted. **19 Classification** Working. **20 Improvement** Separate due/planned/scheduled time.

<a id="task"></a>
### Create task

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager, Social strategist, Assigned team member.
- **3 Screen** Campaign assignment. **4 Action** Create task. **5 Inputs** project,campaign,owner,title,day.
- **6 Frontend** Required title/date and team select. **7 Backend** Match campaign, open org, same-org team owner, team self only, date/title. **8 API** POST /change task.
- **9 Tables** tasks, campaigns and scope/events. **10 Columns** R scope/campaign.id,project and owner grant; W tasks.campaign,title,owner,day; E.
- **11 Permission** Admin or team self. **12 Constraints** Owner and campaign FKs, membership app check. **13 Status transition** None → done=0.
- **14 Display** Assigned task and date. **15 Notifications** task filtered out. **16 Handoff** Assignee refreshes.
- **17 Success** Created. **18 Failure** 400 invalid, 403 wrong assignee. **19 Classification** Partially implemented. **20 Improvement** Task alerts, links, priorities and dependencies.

<a id="assigntask"></a>
### Reassign task

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager.
- **3 Screen** Assignment details. **4 Action** Reassign task. **5 Inputs** project,campaign,task,owner.
- **6 Frontend** Admin team selector. **7 Backend** Matching task/campaign and same-org team target. **8 API** POST /change assignTask.
- **9 Tables** tasks and scope/events. **10 Columns** R task row and target grant; W tasks.owner; E.
- **11 Permission** Admin. **12 Constraints** User FK, no prior-owner check. **13 Status transition** A → B, done unchanged.
- **14 Display** Task moves owner. **15 Notifications** assignTask filtered. **16 Handoff** New assignee.
- **17 Success** 200 even when done. **18 Failure** 403 wrong scope. **19 Classification** Partially implemented. **20 Improvement** Expected owner guard and targeted event.

<a id="day"></a>
### Reschedule task

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager.
- **3 Screen** Assignment details. **4 Action** Reschedule task. **5 Inputs** project,campaign,task,previous,day.
- **6 Frontend** Required date and shown for open task. **7 Backend** Admin, open, unchanged previous day, different valid day. **8 API** POST /change rescheduleTask.
- **9 Tables** tasks and scope/events. **10 Columns** R tasks.id,campaign,day,done,owner; W tasks.day; E.
- **11 Permission** Admin. **12 Constraints** App date/optimistic checks. **13 Status transition** old day → new day.
- **14 Display** Updated deadline. **15 Notifications** rescheduleTask filtered. **16 Handoff** Owner checks date.
- **17 Success** 200. **18 Failure** 409 stale/done; 400 same/invalid. **19 Classification** Working. **20 Improvement** Notify new deadline.

<a id="done"></a>
### Complete task

- **2 Roles with this step** Video editor, Photographer, Assigned team member.
- **3 Screen** Assignment details. **4 Action** Complete task. **5 Inputs** project,campaign,task.
- **6 Frontend** Button shown when open. **7 Backend** Admin or exact owner, matching scope and open task. **8 API** POST /change done.
- **9 Tables** tasks and scope/events. **10 Columns** R tasks.id,campaign,owner,done; W tasks.done; E.
- **11 Permission** Admin or assigned team. **12 Constraints** CHECK 0/1, transition guard app only. **13 Status transition** 0 → 1.
- **14 Display** Completed status. **15 Notifications** done filtered. **16 Handoff** Manager sees completion.
- **17 Success** 200 once. **18 Failure** 409 already complete, 403 scope. **19 Classification** Working. **20 Improvement** Completion evidence and dependencies.

<a id="draft"></a>
### Create draft

- **2 Roles with this step** Agency owner or global admin, Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Assigned team member.
- **3 Screen** Campaign editor. **4 Action** Create draft. **5 Inputs** project,campaign,owner,title,day,channel,body, optional asset.
- **6 Frontend** Required fields, owner and attachment select. **7 Backend** Scope, self/team owner, ISO date, text limits, same-project asset. **8 API** POST /change item.
- **9 Tables** items,versions,assets and scope/events. **10 Columns** R assets.id,project and owner grant; W items.campaign,title,owner,day,channel; versions.item,body,asset,actor; E.
- **11 Permission** Admin or team self. **12 Constraints** Current draft/version committed atomically, cross-asset guard app-only. **13 Status transition** None → draft and first version.
- **14 Display** New content and attachment. **15 Notifications** item filtered. **16 Handoff** Creator submits.
- **17 Success** 200. **18 Failure** 400 invalid fields or 403 mismatched asset; rollback. **19 Classification** Working. **20 Improvement** Structured copy and ordered attachment variants.

<a id="assign"></a>
### Reassign content owner

- **2 Roles with this step** Agency owner or global admin.
- **3 Screen** Post details. **4 Action** Reassign content owner. **5 Inputs** project,campaign,item,owner.
- **6 Frontend** Admin dropdown. **7 Backend** Admin and same-org team target; no freshness guard. **8 API** POST /change assign.
- **9 Tables** items and scope/events. **10 Columns** R item and target grant; W items.owner; E.
- **11 Permission** Admin. **12 Constraints** User FK and app scope. **13 Status transition** A → B; status unchanged even published.
- **14 Display** New assignment. **15 Notifications** assign filtered. **16 Handoff** New assignee.
- **17 Success** 200 valid target. **18 Failure** 403 wrong grant. **19 Classification** Partially implemented. **20 Improvement** Stale owner guard and assignment notice.

<a id="preview"></a>
### Read current and previous versions

- **2 Roles with this step** Client marketing coordinator, Designated client approver or legal reviewer, Agency owner or global admin, Copywriter, Graphic designer or illustrator, Creative lead or QA reviewer, Publisher or social media manager, Analyst or reporting specialist, Assigned team member.
- **3 Screen** Post details or approval queue. **4 Action** Read current and previous versions. **5 Inputs** Authorized item.
- **6 Frontend** Current and expandable earlier preview. **7 Backend** Scope and current internal approval for client; each prior client version must also have release. **8 API** GET /state.
- **9 Tables** items,versions,approvals,comments,publications,assets,metrics plus scope. **10 Columns** R items.id,campaign,title,channel,day,owner,status; versions.id,item,body,asset,actor,created; approvals.id,version,actor,phase,decision,created; comments.id,version,actor,body,created; publications.id,version,actor,state,detail,created; assets.id/name; direct metrics staff only.
- **11 Permission** Admin, assigned team, released reviewer. **12 Constraints** Version FKs and highest id current. **13 Status transition** Unchanged.
- **14 Display** Copy, file links, version/decision history. **15 Notifications** None. **16 Handoff** Review or publish.
- **17 Success** Correctly scoped history. **18 Failure** Before release client item omitted; earlier shared comments exposed after release. **19 Classification** Working. **20 Improvement** Separate QA notes and named approver.

<a id="comment"></a>
### Add shared feedback

- **2 Roles with this step** Client marketing coordinator, Designated client approver or legal reviewer, Copywriter, Creative lead or QA reviewer, Assigned team member.
- **3 Screen** Post details. **4 Action** Add shared feedback. **5 Inputs** project,campaign,item,version,status,body.
- **6 Frontend** Required textarea ≤3000. **7 Backend** Current version/status and scoped staff or internally released reviewer. **8 API** POST /change comment.
- **9 Tables** items,versions,comments,approvals and scope/events. **10 Columns** R item owner/status/current version and client release; W comments.version,actor,body; E.
- **11 Permission** Admin/owner or released reviewer. **12 Constraints** Version FK; no audience field. **13 Status transition** Status unchanged, appended comment.
- **14 Display** Shared thread entry. **15 Notifications** comment filtered. **16 Handoff** Counterpart checks thread.
- **17 Success** 200. **18 Failure** 409 stale or 403 denied. **19 Classification** Partially implemented. **20 Improvement** Internal visibility, remarks and routing.

<a id="submit"></a>
### Request internal review

- **2 Roles with this step** Social strategist, Copywriter, Graphic designer or illustrator, Video editor, Photographer, Assigned team member.
- **3 Screen** Current draft. **4 Action** Request internal review. **5 Inputs** project,campaign,item,version,status.
- **6 Frontend** Shown for staff in draft. **7 Backend** Staff/owner, draft/current state and version. **8 API** POST /change submit.
- **9 Tables** items, versions and scope/events. **10 Columns** R item status/owner and current version.id; W items.status; E.
- **11 Permission** Admin or assigned team. **12 Constraints** CHECK enum; app transition. **13 Status transition** draft → internal.
- **14 Display** Internal review state. **15 Notifications** submit filtered. **16 Handoff** Admin approver queue.
- **17 Success** 200. **18 Failure** 409 stale or 403 actor/state. **19 Classification** Working. **20 Improvement** Named QA and notice.

<a id="qa"></a>
### Approve internally or request changes

- **2 Roles with this step** Agency owner or global admin, Creative lead or QA reviewer.
- **3 Screen** Studio Approvals or post. **4 Action** Approve internally or request changes. **5 Inputs** project,campaign,item,version,status and action.
- **6 Frontend** Admin buttons; no required reason. **7 Backend** Admin/internal state/current version. **8 API** POST /change approve or changes.
- **9 Tables** items,versions,approvals and scope/events. **10 Columns** R current item/version; W approvals.version,actor,phase,decision; items.status; E.
- **11 Permission** Admin. **12 Constraints** Unique phase/version; actor FK; app policy. **13 Status transition** internal → client or changes.
- **14 Display** Decision/history. **15 Notifications** approve visible; changes filtered. **16 Handoff** Client reviewer or creator.
- **17 Success** 200 one decision. **18 Failure** 409 stale, 403 denied. **19 Classification** Partially implemented. **20 Improvement** Scoped QA and required rejection reason.

<a id="client"></a>
### Approve or reject a version

- **2 Roles with this step** Client owner or company decision maker, Designated client approver or legal reviewer.
- **3 Screen** Client post details. **4 Action** Approve or reject a version. **5 Inputs** project,campaign,item,version,status and action.
- **6 Frontend** Client stage buttons; no required reason. **7 Backend** Reviewer for org, client state/current internally approved version; staff denied. **8 API** POST /change approve or changes.
- **9 Tables** items,versions,approvals and scope/events. **10 Columns** R status/current version and approval phase/decision; W approvals.version,actor,phase,decision; items.status; E.
- **11 Permission** Any reviewer of open org. **12 Constraints** Unique phase/version; no named reviewer. **13 Status transition** client → approved or changes.
- **14 Display** Dated decision. **15 Notifications** approve visible; changes filtered. **16 Handoff** Publisher or creator.
- **17 Success** One winner if concurrent. **18 Failure** 409 stale or 403 wrong role/org. **19 Classification** Partially implemented. **20 Improvement** Designated approver and required reason/escalation.

<a id="edit"></a>
### Create new revision

- **2 Roles with this step** Copywriter, Graphic designer or illustrator, Photographer, Assigned team member.
- **3 Screen** Version editor. **4 Action** Create new revision. **5 Inputs** project,campaign,item,version,status,body,optional asset and previous publication when required.
- **6 Frontend** Required copy, select file. **7 Backend** Staff/owner, current version/state/latest event if applicable, nonpublished and scoped asset. **8 API** POST /change edit.
- **9 Tables** items,versions,assets,publications and scope/events. **10 Columns** R state/current version/event and asset scope; W items.status; versions.item,body,asset,actor; publications.version,actor,state,detail on cancellation; E.
- **11 Permission** Admin or assigned team. **12 Constraints** Append-only by API; transaction rolls back on invalid body. **13 Status transition** Nonpublished → draft; old schedule cancelled if scheduled.
- **14 Display** New version and preserved history. **15 Notifications** edit filtered. **16 Handoff** Resubmit to QA.
- **17 Success** 200 inserts new version. **18 Failure** 400 invalid, 409 stale, 403 published. **19 Classification** Working. **20 Improvement** Record structured change reasons and stable canonical revision identity.

<a id="sched"></a>
### Record a local schedule

- **2 Roles with this step** Publisher or social media manager, Assigned team member.
- **3 Screen** Content item. **4 Action** Record a local schedule. **5 Inputs** project,campaign,item,version,status,day,time; last event if failed.
- **6 Frontend** Date and time input. **7 Backend** Staff/owner, approved/failed, expected latest version and retry event; date and time syntax. **8 API** POST /change schedule.
- **9 Tables** items,versions,publications and scope/events. **10 Columns** R current status/version/last event; W items.day,status; publications.version,actor,state,detail; E.
- **11 Permission** Admin or assigned team. **12 Constraints** Version FK, no resolved time or external destination. **13 Status transition** approved/failed → scheduled.
- **14 Display** Local schedule and textual time. **15 Notifications** schedule visible. **16 Handoff** Native publisher.
- **17 Success** 200 local record. **18 Failure** 409 stale, 400 bad time, 403 denied. **19 Classification** Partially implemented. **20 Improvement** Publisher capability, destination and approval timing policy.

<a id="out"></a>
### Record publication outcome

- **2 Roles with this step** Publisher or social media manager, Assigned team member.
- **3 Screen** Scheduled post details. **4 Action** Record publication outcome. **5 Inputs** project,campaign,item,version,status,publication,detail; published/failed.
- **6 Frontend** Required reference or reason ≤500. **7 Backend** Staff/owner, exact latest event/version, scheduled state, nonempty detail. **8 API** POST /change published or failed.
- **9 Tables** items,versions,publications and scope/events. **10 Columns** R current status/version/event; W items.status; publications.version,actor,state,detail; E.
- **11 Permission** Admin or assigned team. **12 Constraints** FK and enum, no remote evidence constraint. **13 Status transition** scheduled → published/failed.
- **14 Display** Outcome and reference. **15 Notifications** published visible; failed filtered. **16 Handoff** Analyst or manual retry.
- **17 Success** 200 local outcome only. **18 Failure** 409 stale; 400 empty; 403 denied. **19 Classification** Partially implemented. **20 Improvement** Verified URL or provider ID, unresolved outcome and reconciliation.

<a id="metric"></a>
### Record manual observation

- **2 Roles with this step** Paid media specialist or performance marketer, Analyst or reporting specialist, Assigned team member.
- **3 Screen** Published post. **4 Action** Record manual observation. **5 Inputs** project,campaign,item,version,status,name,day,value.
- **6 Frontend** Required inputs, date and numeric limits. **7 Backend** Staff/owner, current published version, digits 1–12, valid date/name. **8 API** POST /change metric.
- **9 Tables** items,versions,metrics and scope/events. **10 Columns** R state and current version; W metrics.version,name,value,day,actor; E.
- **11 Permission** Admin or assigned team. **12 Constraints** FKs and nonnegative manual CHECK; no dedup. **13 Status transition** None → manual record.
- **14 Display** Manual metric. **15 Notifications** metric filtered. **16 Handoff** Admin prepares report.
- **17 Success** Zero accepted. **18 Failure** 400 invalid; duplicate observations also accepted. **19 Classification** Partially implemented. **20 Improvement** Typed source/period, units and dedup.

<a id="report"></a>
### Share campaign snapshot

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager, Analyst or reporting specialist.
- **3 Screen** Campaign reports. **4 Action** Share campaign snapshot. **5 Inputs** project,campaign,summary.
- **6 Frontend** Required summary ≤3000. **7 Backend** Admin, matching campaign, valid summary. **8 API** POST /change report.
- **9 Tables** reports,report_metrics,metrics,versions,items and scope/events. **10 Columns** R campaign/item/version/metric relation; W reports.campaign,summary,actor; report_metrics.report,metric; E.
- **11 Permission** Admin. **12 Constraints** FKs and unique pair; transaction. **13 Status transition** None → immediately shared.
- **14 Display** Summary and current metrics. **15 Notifications** report visible. **16 Handoff** Client consumes.
- **17 Success** 200 creates report. **18 Failure** 400 invalid, 403 non-admin. **19 Classification** Partially implemented. **20 Improvement** Draft, validation, release and correction.

<a id="readreport"></a>
### Read report

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Client stakeholder or viewer, Paid media specialist or performance marketer, Analyst or reporting specialist, Assigned team member.
- **3 Screen** Campaign reports. **4 Action** Read report. **5 Inputs** Authorized project.
- **6 Frontend** Read-only disclosure. **7 Backend** Campaign scope and active grant/admin. **8 API** GET /state.
- **9 Tables** reports,report_metrics,metrics,versions,items and scope. **10 Columns** R reports.id,campaign,summary,actor,created; report_metrics.report,metric; metrics.id,version,name,value,day,source,actor; items.title; join keys.
- **11 Permission** Any open project member/admin. **12 Constraints** Joined existing metric references. **13 Status transition** Unchanged.
- **14 Display** Summary and manual observations. **15 Notifications** Existing report notice only. **16 Handoff** Client or account manager.
- **17 Success** Report visible. **18 Failure** Outside org omitted. **19 Classification** Working. **20 Improvement** Scoped review and report period.

<a id="notices"></a>
### Read activity

- **2 Roles with this step** Designated client approver or legal reviewer, Agency owner or global admin, Sales executive or business development, Account manager or project manager, Copywriter, Graphic designer or illustrator, Video editor, Creative lead or QA reviewer, Publisher or social media manager, Technical support or security administrator, Assigned team member.
- **3 Screen** Studio Activity or Notifications. **4 Action** Read activity. **5 Inputs** Session.
- **6 Frontend** Role panes. **7 Backend** Latest 12 filtered active-grant events or admin audit latest 40. **8 API** GET /state.
- **9 Tables** notifications,audit_events,memberships,organizations. **10 Columns** R notifications.id,event,user; audit_events.id,actor,org,action,target,created; memberships.org,user; org.id,name,closed.
- **11 Permission** Scoped member or global admin. **12 Constraints** Unique recipient/event, no read flag. **13 Status transition** Unchanged.
- **14 Display** Visible events only. **15 Notifications** Reading sends none. **16 Handoff** User finds work manually.
- **17 Success** Report/approval event visible. **18 Failure** Assignment/changes/failure not displayed. **19 Classification** Broken. **20 Improvement** Targeted events, criteria and deep links.

<a id="archive"></a>
### Archive organization

- **2 Roles with this step** Agency owner or global admin, Account manager or project manager.
- **3 Screen** Project Offboarding. **4 Action** Archive organization. **5 Inputs** project, frontend checkbox not posted.
- **6 Frontend** Required checkbox. **7 Backend** Admin and open org only; no exit guard. **8 API** POST /change close.
- **9 Tables** organizations,projects,memberships,audit_events,notifications; work retained. **10 Columns** R scope; W organizations.closed; E; no tasks/items/grant changes.
- **11 Permission** Admin. **12 Constraints** CHECK closed 0 or 1. **13 Status transition** open → closed.
- **14 Display** Archived; client access cutoff. **15 Notifications** close filtered and closed org excluded. **16 Handoff** Manual export/reconciliation.
- **17 Success** Org access revoked at next request. **18 Failure** Can close with active work; repeated close denied. **19 Classification** Broken. **20 Improvement** Reconcile, export and revoke per checklist before final close.

## Proposed step records

Proposed names identify the schema gap. These steps have no current callable endpoints, handlers, database reads or writes. Desired controls and flows are shown as proposals requiring approval. See [schema gaps](SCHEMA_GAPS_AND_REQUIRED_CHANGES.md).

<a id="disc"></a>
### Book and document discovery

- **2 Roles with this step** Prospective client or buyer, Agency owner or global admin, Sales executive or business development.
- **3 Screen** Consultation calendar and notes (proposed). **4 Action** Book and document discovery. **5 Inputs** lead, slot/timezone, owner, qualification notes.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate ownership, new stage and date availability. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed consultations(lead_id, owner_id, starts_at, time_zone, status, notes), scoped seller assignment.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** No booking state → booked → completed/no-show (proposed).
- **14 Display** Meeting and next steps (proposed). **15 Notifications** Private reminder plus no-show follow-up (proposed); none emitted now. **16 Handoff** Sales then AM.
- **17 Success** Staff confirms slot and qualification evidence (target). **18 Failure** Reject conflict or expired slot. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="dedup"></a>
### Resolve duplicate and assign seller

- **2 Roles with this step** Sales executive or business development.
- **3 Screen** Assigned CRM view (proposed). **4 Action** Resolve duplicate and assign seller. **5 Inputs** candidate lead IDs, surviving lead, seller and reason.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check assignment capability, verified duplicate and same agency. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed inquiries.assignee_id, lead_merge_history(source_id,target_id,actor,reason).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** New → assigned, duplicate → merged after review (proposed).
- **14 Display** Seller queue and canonical history (proposed). **15 Notifications** Notify assigned seller only (proposed); none emitted now. **16 Handoff** Sales Executive.
- **17 Success** Controlled duplicate resolution (target). **18 Failure** Reject unrelated/active records or concurrent merge. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="prop"></a>
### Draft and release commercial scope

- **2 Roles with this step** Prospective client or buyer, Client owner or company decision maker, Agency owner or global admin, Sales executive or business development, Finance manager.
- **3 Screen** Proposal versions (proposed). **4 Action** Draft and release commercial scope. **5 Inputs** lead/opportunity, version, deliverables, fee/currency, term, expiry.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Verify finance fields, version and assigned seller, use integer minor units. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed opportunities(lead_id,owner_id,state), proposal_versions(opportunity_id,revision,scope,fee_minor,currency,expires_at,state).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft → reviewed → sent (proposed).
- **14 Display** Approved scope and price (proposed). **15 Notifications** Send authorized version (proposed); none emitted now. **16 Handoff** Client owner and sales.
- **17 Success** Current terms accessible (target). **18 Failure** Reject incomplete or expired version. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="accept"></a>
### Accept commercial scope and authorize start

- **2 Roles with this step** Prospective client or buyer, Client owner or company decision maker, Agency owner or global admin, Sales executive or business development, Finance manager.
- **3 Screen** Agreement confirmation (proposed). **4 Action** Accept commercial scope and authorize start. **5 Inputs** accepted proposal version, verified signer, agreement reference.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check authorized signer, previous version, payment/start gate and evidence. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed engagements(brand_id,accepted_proposal_version_id,contract_ref,state,owner_user_id,start_at).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** sent → accepted → authorized when conditions met (proposed).
- **14 Display** Agreement receipt and start decision (proposed). **15 Notifications** Notify sales, finance and AM (proposed); none emitted now. **16 Handoff** Administrator provisions.
- **17 Success** Signed current offer linked (target). **18 Failure** Reject obsolete or unauthorized signature. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="invite"></a>
### Invite scoped member

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Client stakeholder or viewer.
- **3 Screen** Owner settings or admin (proposed). **4 Action** Invite scoped member. **5 Inputs** verified email, brand, permitted role, expiry.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check inviter authority, domain policy and brand, hash single-use token. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed invitations(email,brand_id,role_id,token_hash,expires_at,accepted_at); brand_memberships(brand_id,user_id,role_id,state).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** Absent → invited → active (proposed).
- **14 Display** Scoped roster and invite state (proposed). **15 Notifications** Invite and expiry notice (proposed); none emitted now. **16 Handoff** Recipient signs in.
- **17 Success** Only verified recipient can accept (target). **18 Failure** Deny cross-brand or escalated grants. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="suspend"></a>
### Suspend grant and invalidate affected access

- **2 Roles with this step** Agency owner or global admin, Technical support or security administrator.
- **3 Screen** Admin access review (proposed). **4 Action** Suspend grant and invalidate affected access. **5 Inputs** user, grant, reason, expected state.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Independent of owned work, enforce operator authority and preserve last verified owner. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed users.state, memberships/brand_memberships.state, session_generation, audit redaction.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** active → suspended/revoked (proposed).
- **14 Display** Confirmation and handover queue (proposed). **15 Notifications** Notify security/authorized owner (proposed); none emitted now. **16 Handoff** Manager reassigns separately.
- **17 Success** New access denied immediately (target). **18 Failure** Reject blocked owner loss or unrelated grant. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="am"></a>
### Assign accountable account manager

- **2 Roles with this step** Agency owner or global admin, Sales executive or business development, Account manager or project manager.
- **3 Screen** Provisioning (proposed). **4 Action** Assign accountable account manager. **5 Inputs** brand, engagement, eligible manager.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check role, tenant and readiness. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed engagements.owner_user_id; brand_memberships.role_id; grant capabilities.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** unassigned → assigned (proposed).
- **14 Display** Named accountable manager (proposed). **15 Notifications** Direct assignment notice (proposed); none emitted now. **16 Handoff** Account manager.
- **17 Success** Manager sees scoped handoff (target). **18 Failure** Prevent assigning another client's grant. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="kick"></a>
### Kick off and fulfill onboarding

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Account manager or project manager.
- **3 Screen** Onboarding checklist (proposed). **4 Action** Kick off and fulfill onboarding. **5 Inputs** owner, access register, goals, files, due dates and evidence.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check assigned checklist entries, verified access and approved brief. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed onboarding_items(brand_id,engagement_id,owner_id,due_at,state,evidence_asset_id,blocker_reason); brand_brief_versions; social_accounts.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** onboarding → blocked/ready (proposed).
- **14 Display** Milestones and unmet conditions (proposed). **15 Notifications** Remind responsible owner (proposed); none emitted now. **16 Handoff** Strategist.
- **17 Success** Ready after evidence and approvals (target). **18 Failure** Block absent or invalid evidence. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="strat"></a>
### Develop strategy and get sign-off

- **2 Roles with this step** Client owner or company decision maker, Social strategist.
- **3 Screen** Strategy workspace (proposed). **4 Action** Develop strategy and get sign-off. **5 Inputs** brief revision, audience, pillars, KPI baselines and approver.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Require approved brand data and authorized version sign-off. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed strategy_versions(campaign_id,revision,goals,pillars,channel_plan,state); scoped review requests.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft → review → approved (proposed).
- **14 Display** Approved strategy and measures (proposed). **15 Notifications** Request designated approval (proposed); none emitted now. **16 Handoff** AM and creative team.
- **17 Success** Version-bound strategy recorded (target). **18 Failure** Reject stale approval or incomplete brief. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="plan"></a>
### Plan milestones and campaign delivery

- **2 Roles with this step** Account manager or project manager, Social strategist.
- **3 Screen** Campaign planner (proposed). **4 Action** Plan milestones and campaign delivery. **5 Inputs** engagement, approved strategy, owner, dates, backlog and blockers.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate readiness, scope, due dates and legally authorized budget if used. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed campaigns.engagement_id,owner_id,start/end,state; milestones; tasks.priority,blocked_reason,content_item_id and dependencies.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** planned → active → paused/complete (proposed).
- **14 Display** Milestones and task plan (proposed). **15 Notifications** Notify responsible owners (proposed); none emitted now. **16 Handoff** Creative lead and staff.
- **17 Success** Accountable campaign launched (target). **18 Failure** Block scheduling on unavailable prerequisite. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="rights"></a>
### Create and license original media

- **2 Roles with this step** Graphic designer or illustrator, Video editor, Photographer, Creator, influencer or freelancer.
- **3 Screen** Private production workspace (proposed). **4 Action** Create and license original media. **5 Inputs** task, draft media, rights evidence, accessible text.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate scoped upload, verify ownership/usage and quarantine. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed assets.visibility,checksum,scan_state,license_source,usage_expiry; content_version_assets(version,asset,sort_order,alt_text).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** Draft asset → validated → approved release (proposed).
- **14 Display** Preview and accessibility evidence (proposed). **15 Notifications** Notify QA (proposed); none emitted now. **16 Handoff** Creative lead.
- **17 Success** Released asset tied to version (target). **18 Failure** Keep unverified or expired media private. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="copy"></a>
### Record structured copy and proof

- **2 Roles with this step** Copywriter.
- **3 Screen** Creative editor (proposed). **4 Action** Record structured copy and proof. **5 Inputs** brief, script/caption, CTA, claims, link, alt and supported channel.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate lengths, disclosures, source and intended destination. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed content_versions.caption,cta,link,alt_text,destination_id; claim evidence mapping.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft updated → submitted revision (proposed).
- **14 Display** Channel preview (proposed). **15 Notifications** Notify QA (proposed); none emitted now. **16 Handoff** Design and QA.
- **17 Success** Immutable submitted copy linked to evidence (target). **18 Failure** Reject prohibited or missing required fields. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="private"></a>
### Record private corrections and QA decision

- **2 Roles with this step** Creative lead or QA reviewer, Creator, influencer or freelancer.
- **3 Screen** Internal review (proposed). **4 Action** Record private corrections and QA decision. **5 Inputs** version, checklist, actor, reason, comment visibility.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Require independent QA if policy dictates and exact revision. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed comments.visibility, review_requests(content_version_id,approver_id,stage,due_at,status), approvals.reason and request FK.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** internal review → revision requested or released (proposed).
- **14 Display** Private checks or external preview (proposed). **15 Notifications** Notify assigned owner or designated reviewer (proposed); none emitted now. **16 Handoff** Creator or client approver.
- **17 Success** Correct actor, version and reason recorded (target). **18 Failure** Reject self-approval when disallowed or stale revision. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="nom"></a>
### Nominate reviewer and manage approval deadline

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Designated client approver or legal reviewer, Account manager or project manager.
- **3 Screen** Client settings and approvals (proposed). **4 Action** Nominate reviewer and manage approval deadline. **5 Inputs** brand, version, reviewer, due date and authorization.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate active grant and explicit designation; expire/revoke appropriately. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed review_requests.version_id,approver_id,due_at,status; brand role grant.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** requested → approved/changes/expired/withdrawn (proposed).
- **14 Display** Assigned review deadline and result (proposed). **15 Notifications** Reminder to nominee and escalation to AM (proposed); none emitted now. **16 Handoff** Publisher after valid approval.
- **17 Success** Non-designated reviewer denied (target). **18 Failure** Reject expired request or revoked role. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="view"></a>
### Grant and use read-only client access

- **2 Roles with this step** Client stakeholder or viewer.
- **3 Screen** Client viewer portal (proposed). **4 Action** Grant and use read-only client access. **5 Inputs** accepted viewer grant and released object.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Require active brand-scoped read-only capability. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed brand_memberships.role_id,state; reports release audience, terms/strategy release flags.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** None → authorized view (proposed).
- **14 Display** Released strategy/posts/reports only (proposed). **15 Notifications** Optional release notice (proposed); none emitted now. **16 Handoff** Client stakeholder.
- **17 Success** No mutation buttons or server write grants (target). **18 Failure** Deny draft data and updates. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="native"></a>
### Verify destination and publish externally

- **2 Roles with this step** Publisher or social media manager.
- **3 Screen** Native platform or supported scheduler (proposed). **4 Action** Verify destination and publish externally. **5 Inputs** account, frozen revision, time zone, actor and proof.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Recheck approval, account, publisher and intended time in transaction. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed social_accounts(provider,external_account_id,brand_id,state); publish_jobs(version_id,account_id,run_at,state,external_post_id,live_url,idempotency_key); attempts.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** scheduled → dispatching → published/failed/unknown (proposed).
- **14 Display** Verified live URL or actionable incident (proposed). **15 Notifications** Notify analyst/manager or exception owner (proposed); none emitted now. **16 Handoff** Analyst on verified success.
- **17 Success** Record authorized delivery only once (target). **18 Failure** Unknown outcome holds retry for reconciliation. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="recon"></a>
### Reconcile unknown publication and pause unsafe work

- **2 Roles with this step** Publisher or social media manager, Paid media specialist or performance marketer.
- **3 Screen** Publishing exception queue (proposed). **4 Action** Reconcile unknown publication and pause unsafe work. **5 Inputs** job, observed result, evidence and reason.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check provider account and prevent duplicate dispatch. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed publish_attempts(job_id,attempt_no,result,provider_request_id); provider/job evidence and incident state.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** unknown/failed → verified/retry/paused (proposed).
- **14 Display** Evidence and next safe action (proposed). **15 Notifications** Escalate conflict (proposed); none emitted now. **16 Handoff** Publisher and manager.
- **17 Success** No blind retry (target). **18 Failure** Hold until evidence is available. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="comm"></a>
### Triage community interactions

- **2 Roles with this step** Community manager, External social audience.
- **3 Screen** Native inbox and bounded issue log (proposed). **4 Action** Triage community interactions. **5 Inputs** channel, issue type, story/risk, minimum supporting evidence.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate delegated access and playbook; avoid storing unnecessary personal data. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed support_cases.brand_id,raised_by,owner_id,priority,state,escalation_reason; external message reference.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** new → assigned → responded/escalated (proposed).
- **14 Display** Account and issue status (proposed). **15 Notifications** Notify accountable owner (proposed); none emitted now. **16 Handoff** Community manager or AM.
- **17 Success** Escalation routes safely (target). **18 Failure** Sensitive or unsafe response sent for approval. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="budget"></a>
### Propose and authorize paid budget

- **2 Roles with this step** Client owner or company decision maker, Paid media specialist or performance marketer, Finance manager.
- **3 Screen** Paid scope and authorization (proposed). **4 Action** Propose and authorize paid budget. **5 Inputs** brand/account, campaign, amount/currency, objective, authorized approver.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate spend boundary and authorized client signer; approved budget separate from content approval. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed budget_authorizations(campaign_id,account_id,amount_minor,currency,approved_by,state); engagement scope.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** proposed → approved or declined (proposed).
- **14 Display** Budget and authorization record (proposed). **15 Notifications** Notify finance/ad operator (proposed); none emitted now. **16 Handoff** Paid specialist.
- **17 Success** Launch gate references approved spend (target). **18 Failure** Reject stale or mismatched amount. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="ads"></a>
### Launch, monitor or pause paid media

- **2 Roles with this step** Paid media specialist or performance marketer.
- **3 Screen** External Ads Manager and paid operations (proposed). **4 Action** Launch, monitor or pause paid media. **5 Inputs** approved scope, external ad ID, spend and alert thresholds.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check paid role and budget policy, reconcile report and external account. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed social_accounts, budget_authorizations, ad_activity and linked spend observations.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** approved → running → paused/closed (proposed).
- **14 Display** Status, spend and exceptions (proposed). **15 Notifications** Alert spend owner (proposed); none emitted now. **16 Handoff** Finance and analyst.
- **17 Success** Authorized external activity evidenced (target). **18 Failure** Pause or escalate unexpected spend. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="import"></a>
### Validate and reconcile performance data

- **2 Roles with this step** Paid media specialist or performance marketer, Analyst or reporting specialist.
- **3 Screen** Measurement intake (proposed). **4 Action** Validate and reconcile performance data. **5 Inputs** period, channel/account, source, unit and observation identifiers.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Deduplicate source records, distinguish unknown/zero, validate provenance. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed metric_definitions; metric_observations with scope, source, period, value, attribution and unique identity.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** raw → validated/rejected (proposed).
- **14 Display** Import diagnostics and reconciled figures (proposed). **15 Notifications** Notify analyst on exception (proposed); none emitted now. **16 Handoff** Analyst → AM.
- **17 Success** Complete evidence-linked observations (target). **18 Failure** Reject wrong brand, duplicate or malformed period. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="verifyreport"></a>
### Draft, verify and release report

- **2 Roles with this step** Account manager or project manager, Analyst or reporting specialist.
- **3 Screen** Report review (proposed). **4 Action** Draft, verify and release report. **5 Inputs** campaign/period, source set, analysis, authorized releaser.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Verify source accuracy, release audience, reviewer and correction lineage. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed reports.status,period; report_versions(report_id,snapshot,author,released_at); immutable observations.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft → verified → released or superseded (proposed).
- **14 Display** Official report and version (proposed). **15 Notifications** Notify intended clients (proposed); none emitted now. **16 Handoff** Client reviews or renews.
- **17 Success** Only released version is client-visible (target). **18 Failure** Reject missing sources and forbid draft access. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="finance"></a>
### Issue and reconcile invoices and credits

- **2 Roles with this step** Finance manager.
- **3 Screen** Finance dashboard (proposed). **4 Action** Issue and reconcile invoices and credits. **5 Inputs** engagement, provider reference, minor-unit amount, currency, due date and evidence.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate finance grant and idempotent external reference. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed invoices(engagement_id,external_invoice_ref,amount_minor,currency,status); payments(invoice_id,external_transaction_ref,amount_minor,state).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft → issued → part-paid/paid/overdue/void (proposed).
- **14 Display** Finance-scoped balance and verified state (proposed). **15 Notifications** Notify authorized account owner (proposed); none emitted now. **16 Handoff** Finance and account manager.
- **17 Success** Correct balance and release flag (target). **18 Failure** Duplicate/invalid event rejected, no automatic hold. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="change"></a>
### Authorize scope adjustment

- **2 Roles with this step** Client owner or company decision maker, Client marketing coordinator, Account manager or project manager.
- **3 Screen** Client change request (proposed). **4 Action** Authorize scope adjustment. **5 Inputs** engagement, change, amount, timing and signer.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate explicit authority, version and related campaign. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed change_requests(engagement_id,requested_by,scope_delta,price_delta,schedule_delta,status,approval_ref).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** requested → assessed → accepted/declined (proposed).
- **14 Display** Scope and date impact (proposed). **15 Notifications** Notify delivery and finance (proposed); none emitted now. **16 Handoff** AM replans.
- **17 Success** Approved scope changes only (target). **18 Failure** Reject denied or stale acceptance. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="renew"></a>
### Decide renewal or ending

- **2 Roles with this step** Client owner or company decision maker, Account manager or project manager, Finance manager.
- **3 Screen** Engagement review (proposed). **4 Action** Decide renewal or ending. **5 Inputs** engagement/report, agreed terms and decision.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check client owner authority and finance obligations. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed engagements.state,end,owner_user_id; renewal acceptance record.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** active → renewal or ending (proposed).
- **14 Display** Decision and reason (proposed). **15 Notifications** Notify owner and finance (proposed); none emitted now. **16 Handoff** AM and admin.
- **17 Success** Binding decision recorded (target). **18 Failure** Hold if consent or outstanding obligations unclear. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="exit"></a>
### Complete handover and safe exit

- **2 Roles with this step** Client owner or company decision maker, Agency owner or global admin, Account manager or project manager, Finance manager.
- **3 Screen** Offboarding checklist (proposed). **4 Action** Complete handover and safe exit. **5 Inputs** exit milestones, final report, final payments, evidence and export.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Check confirmed cancellation, signed handover, revoked grants and retention authority. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed offboarding_items(engagement_id,owner_id,key,due_at,status,evidence_ref); export, revocation and retention records.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** ending → reconcile → closed (proposed).
- **14 Display** Completed checklist and export confirmation (proposed). **15 Notifications** Confirm exit to owner (proposed); none emitted now. **16 Handoff** Admin archive.
- **17 Success** All prerequisites met (target). **18 Failure** No final closure while work remains. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="freelance"></a>
### Accept limited contract assignment

- **2 Roles with this step** Creator, influencer or freelancer.
- **3 Screen** External collaborator portal (proposed). **4 Action** Accept limited contract assignment. **5 Inputs** agreement, assignment, due date and identity.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Scope to accepted task, expiry and rights terms. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed contractor_grants(user_id,task_id,expires_at,state), asset rights and upload policy.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** invited → accepted → delivered/expired (proposed).
- **14 Display** Assigned brief and upload (proposed). **15 Notifications** Notify creative lead (proposed); none emitted now. **16 Handoff** QA reviews licensed version.
- **17 Success** Only assignment visible (target). **18 Failure** Deny adjacent work, publishing or billing. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="support"></a>
### Open and resolve a support case

- **2 Roles with this step** Account manager or project manager, Community manager, Technical support or security administrator.
- **3 Screen** Support desk (proposed). **4 Action** Open and resolve a support case. **5 Inputs** brand, reason, severity, actor, minimum case evidence.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Authorize request, support elevation/expiry and privacy filtering. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed support_cases(brand_id,raised_by,owner_id,priority,state,escalation_reason); support_grants and audit.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** open → assigned → resolved/escalated (proposed).
- **14 Display** Scoped case history (proposed). **15 Notifications** Notify authorized owner (proposed); none emitted now. **16 Handoff** Account manager/security.
- **17 Success** Traceable support handoff (target). **18 Failure** Deny unrelated account access. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="security"></a>
### Recover privileged access and review incident

- **2 Roles with this step** Technical support or security administrator, Local system operator.
- **3 Screen** Security console (proposed). **4 Action** Recover privileged access and review incident. **5 Inputs** verified actor, case, reason and action.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes MFA, time-bounded elevation, revocation checks and redaction. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed identity events, scoped elevation, session generation, backup/restore run evidence.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** reported → contained → verified recovery (proposed).
- **14 Display** Operational evidence without unrelated data (proposed). **15 Notifications** Notify incident owner (proposed); none emitted now. **16 Handoff** Technical security lead and accountable owner.
- **17 Success** Revoked credentials lose access (target). **18 Failure** Abort unverifiable recovery. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="cms"></a>
### Draft, approve and publish marketing content

- **2 Roles with this step** CMS or marketing editor.
- **3 Screen** CMS and preview (proposed). **4 Action** Draft, approve and publish marketing content. **5 Inputs** revision, editor, approver, approved sources/rights.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate role, permissions, release date and portfolio claims. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed public_pages(slug,status,approved_revision,publish_at), case_studies, rights evidence.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** draft → reviewed → published (proposed).
- **14 Display** Original approved marketing page (proposed). **15 Notifications** Notify editorial owner (proposed); none emitted now. **16 Handoff** Public visitors.
- **17 Success** Verified copy published (target). **18 Failure** Keep unauthorized or unapproved claims offline. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="apply"></a>
### Submit job or creator application

- **2 Roles with this step** Job applicant or partner creator.
- **3 Screen** Public recruitment form if offered (proposed). **4 Action** Submit job or creator application. **5 Inputs** contact, role interest, portfolio and consent.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes Validate data and privacy basis, rate limit and restrict recipients. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed recruitment_applications(contact,purpose,notice_version,state,owner_id).
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** none → received when hiring approved (proposed).
- **14 Display** Receipt (proposed). **15 Notifications** Notify recruiting owner (proposed); none emitted now. **16 Handoff** Recruiting team.
- **17 Success** Application isolated from leads (target). **18 Failure** No entry until hiring workflow approved. **19 Classification** Missing. **20 Improvement** Decide and approve scoped implementation for the named objects.

<a id="audience"></a>
### Engage with published work

- **2 Roles with this step** External social audience.
- **3 Screen** Native social platform (proposed). **4 Action** Engage with published work. **5 Inputs** Public media, comment or follow.
- **6 Frontend** No current form. Proposed required fields as listed. **7 Backend** No current handler. Proposed validation includes External moderation policy and authorized account. **8 API** None in Buzz Lift.
- **9 Tables** No table supports the complete operation. **10 Columns** No current reads/writes for this operation. Proposed Proposed privacy-minimized support_cases and aggregate metric_observations; no audience identity in current DB.
- **11 Permission** No dedicated current permission. Proposed scoped role from this journey. **12 Constraints** Add scoped FKs and transaction guards for the recorded object and actor. **13 Status transition** External only (proposed).
- **14 Display** Post and native feedback (proposed). **15 Notifications** Native notifications only (proposed); none emitted now. **16 Handoff** Community manager.
- **17 Success** External engagement processed under platform policy (target). **18 Failure** Real account behavior unavailable for audit. **19 Classification** Unable to verify. **20 Improvement** Decide and approve scoped implementation for the named objects.
