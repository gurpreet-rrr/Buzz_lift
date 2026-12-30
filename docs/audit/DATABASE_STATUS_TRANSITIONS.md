# Database status transitions

The table documents **current source behavior**. A schema CHECK verifies a value, while the HTTP handler verifies some transitions and identities. There are no transition triggers. See [column definitions](DATABASE_SCHEMA_ANALYSIS.md), [workflow paths](CROSS_ROLE_WORKFLOWS.md), [server.mjs](../../server.mjs) fileInquiry/change and [schema.sql](../../schema.sql).

| Entity | Prior → next | Actual guard and written columns |
|---|---|---|
| Inquiry | None → new | POST /inquire inserts lead with default stage and new history; receipt and event created transactionally. UUID replay → same state and reference. |
| Inquiry | Any non-won → contacted, qualified or lost | Admin. Matching prior stage and new stage differs. Direct new→qualified and lost→contacted or qualified are allowed. Writes inquiries.stage/project and lead_history. |
| Inquiry | qualified → won | Admin and named project. Creates organizations/project and links inquiries.project. No commercial prerequisites. Won terminal by API. |
| Membership | Absent → team/reviewer | Admin on open project. Existing or pending non-admin user. User may be created with null hash. |
| Membership | team/reviewer → team/reviewer or removed | Admin. Role is replaced or row deleted; ownership prevents any non-team target state on that project. Same-role replace can create an audit event. No suspended/expired state. |
| Account | Missing → active admin | Local operator, first admin only or explicit second admin with one existing admin, valid password/email and unique account. |
| Account | Pending hash NULL → active hash set | Local activation with open-org membership and valid password. Active users cannot re-run activation. No password reset or deactivation action. |
| Session | No token → signed in → removed or expired | In-memory eight-hour cookie and map. Successful login rotates current token, logout removes it, process exit drops sessions. Role is re-read. |
| Organization/project | None → closed=0 → closed=1 | Created by won transition and closed only by admin. No required exit clearance or re-open. Child statuses stay as-is. |
| Profile | Content and revision R → updated content and latest event id | Any active project member or admin. Current max audit id for that org's profile action must match (initial zero). Writes projects.goals/brand and audit. |
| Campaign | None → created | Admin/team. No persisted stage or update path. |
| Task | None → done=0 → done=1 | Same-org team assignee by admin or self assignment. Completion by admin/owner and conflict if already done. |
| Task date/owner | day→different day, owner→eligible member | Admin; rescheduling needs unchanged prior day and open task. Owner change can include completed work and has no stale owner guard. |
| Item and version | None → draft with version | Admin or team self-create. Item owner must be team. Version written in same transaction. |
| Item | draft → internal | Admin/assigned team; current version and status must match. |
| Approval and item | internal → client or changes | Admin writes internal approve/changes row and item status. One row per phase/version. |
| Approval and item | client → approved or changes | Same-org reviewer, current internally approved version requested. Writes client phase decision and actor/time. Concurrent stale decisions rejected. |
| Item edit | draft/internal/client/approved/changes/scheduled/failed → draft + new version | Admin or assigned team. Latest version/status and where relevant publication id. Scheduled also appends cancelled for prior version. Published edit is denied. |
| Item assignment | Any existing open-project item → owner changed only | Admin. Bypasses version/status comparison, including published item. |
| Schedule | approved/failed → scheduled | Admin or assigned team with current item version/status and latest event if failed. Updates items.day and writes publication event. No destination or resolved UTC schedule. |
| Publication | scheduled → published or failed | Admin or assigned team with latest publication id; any valid nonempty detail. No outbound dispatch or validation against external platform. |
| Publication | scheduled → cancelled event + draft version | Via edit only. Old version records preserved; archive leaves scheduled events alone. |
| Comment | State unchanged → new comment | Current version/status must match. Staff or authorized reviewer of internally released current version. |
| Observation | Absent → manual | Published item only, nonnegative integer API validation. Multiple rows can share same facts. No delete or correction path. |
| Report | Absent → shared | Admin and existing campaign; summary and report_metrics links created in same transaction. No independent state column. |
| Audit/notification | None → appended | App inserts audit event and optional peer notifications. No update, read state, deletion or retention path. Notice read is a filtered query. |
| Assistant | No provider → unavailable | Runtime configuration only. Offline provider can be passed to factory. No DB state. |

## Proposed transitions for approval

- Opportunity moves from qualification through proposal, acceptance and contract/start gate before creating a brand workspace. Billing authorization follows explicit scope.
- Membership gains invited, active, suspended and revoked states with reviewable grant scope. Suspension takes effect independently of workload.
- Onboarding and strategy proceed through draft, internal QA and designated client sign-off before delivery. Campaign and task states gain owner, prerequisites and blockers.
- Publisher has a dedicated authorization and explicit destination/version. A real result starts with verified evidence or an unresolved status. Timings use defined reapproval rules and a resolved timestamp.
- Reports progress through draft, validated, released and superseded with period and provenance. Exit passes through ending and reconciliation before archive.
- Each change requires server transactional verification, SQL relationship review and tests for allowed, denied, concurrent and retired-state cases. No table changes have been applied.
