# Role and permission matrix

The only application roles are **global admin**, **team**, **reviewer**, and **anonymous**. The trusted local operator is a separate entry point with filesystem authority. A logged-in person with no grant receives only their basic identity and an empty work snapshot. Role assignment is per organization, with one role per organization. Multiple org grants are allowed. An organization has at most one project. Campaign-level and brand-level grants do not exist. Approval and scheduling rights do not map to separate publisher, legal or finance roles.

Evidence comes from [server.mjs](../../server.mjs) setup, snapshot, change and HTTP handler, [studio.js](../../studio.js) dashboard/project/campaign/post, and [schema.sql](../../schema.sql). Proposed responsibilities come from [blueprint §§3 and 6](../Buzz_Lift_Fresh_Research_Blueprint.md) and are mapped in [individual journeys](COMPLETE_USER_JOURNEYS.md).

## Pages and endpoints

| Screen or endpoint | Anonymous | Signed in, no grant | Reviewer | Team | Admin | Enforcement |
|---|---|---|---|---|---|---|
| GET / and allowed assets | Yes | Yes | Yes | Yes | Yes | Fixed static path list. Public GET query handling exists in source. |
| GET /studio | Shell/sign-in | Shell, overview, projects, notifications | Same, scoped | Same, scoped | Plus Inquiries, Deadlines, Approvals, Activity and People & access | Shell is public, content loaded through GET /state. Views are UI state, not separate routes. |
| GET /assistant/status and POST /assistant | Yes, provider disabled | Same | Same | Same | Same | Current source before session. Typed JSON, same-origin POST and independent quota. No Studio data/DB. |
| POST /inquire | Yes | Yes | Yes | Yes | Yes | Current source before session. Content fields and rate limits. |
| POST /login | Yes | Can replace current session | Same | Same | Same | Validates local credentials and rate limits. |
| POST /logout | 401 | Yes | Yes | Yes | Yes | Valid session, same-origin. Clears current session only. |
| GET /state | 401 | Identity, empty projects | Open, granted orgs | Open, granted orgs | Every project including archived | Backend projects then selects child records by role. |
| GET /asset/:id | 401 | 403 | Any asset in open granted org | Same | Any asset including archived | Server-side org and closed filter, direct download, audit. No version-release check. |
| POST /change | 401 | 403 for real work | Actions below | Actions below | Actions below | Same-origin JSON and session. Project hierarchy resolved server-side. |

Private database files, test files, provider modules and docs are outside the static allowlist. Host is restricted to loopback names on the bound port. Authenticated requests for unknown paths receive 404. Unauthenticated unmatched requests usually receive 401 because routing reaches the session guard first.

## Persistent data read scope

| Data | Admin | Team | Reviewer | Anonymous or no grant |
|---|---|---|---|---|
| users | Own id/email/admin. For members in each project, user ID/email and computed active flag | Own id/email/admin only | Same as team | Anonymous none. Signed-in no-grant own identity. Password hash is never projected. |
| organizations, projects, memberships | All project-associated organization id/name/closed and project id/org/name/goals/brand, role if any; per-project member roster | Project in active grant plus own role, public-to-project profile | Same | No projects without a grant. |
| inquiries, lead_history, receipts | All inquiries, stage/date history, receipt reference when present | Denied | Denied | Public receipt only for submitting/replaying a valid request. No lookup API. Neither digest nor request ID is exposed through /state. |
| campaigns, assets | All project campaigns and asset id/name; authorized BLOB download | All in granted project, not limited to assigned work | Same. Includes draft-use asset library and full campaign brief | Denied. |
| tasks | All tasks | Only owner=caller in granted project | Omitted | Denied. |
| items and versions | All items/current and historical versions | Only owned items, all versions of those items | Items with current internally approved version and eligible status. Historical versions also require internal approve. | Denied. |
| approvals, comments, publications | For visible versions | For owned item's visible versions | For internally approved visible versions, including earlier shared comments | Denied. |
| metrics, reports, report_metrics | Post observations and shared reports | Direct post observations on owned work. Shared reports may include other assignees' observations | No direct metrics array. All shared report observations, item title and source metadata | Denied. |
| audit_events, notifications | Last 40 audit rows. The notice query also uses current membership if any | Up to 12 recent allowlisted events for active grants | Same as team | Denied. Signed-in no-grant notices empty. |

Client-visible item states are client, approved, changes, scheduled, failed and published, and the latest version must have an approved internal decision. Draft and internal states are absent. A fresh revision resets visibility of the item until release. UI may collapse an archive but the admin snapshot includes its records.

## Mutation and decision matrix

All rows use POST /change with the stated action except public/CLI rows. For project mutations the organization must be open. Assigned team implies both current team membership in that org and ownership for existing item/task operations. Owner selection by admins requires any team membership in that org, including pending activation. Numeric body IDs do not grant access. **Deny** includes absent UI and backend denial for the role. The named operations exhaust the server write branches.

| Action | Anonymous | No grant | Reviewer | Team | Admin | Record and transition guard |
|---|---|---|---|---|---|---|
| POST /inquire | Allow | Allow | Allow | Allow | Allow | Insert lead, receipt, history, audit in one transaction. Stable request replay. |
| stage | Deny | Deny | Deny | Deny | Allow | Current stage checked. Qualified required for won. Won creates organization and project. |
| member | Deny | Deny | Deny | Deny | Allow | Admin can add/change non-admins; existing work blocks remove/demotion. This is the sole exposed physical delete, on memberships. |
| close | Deny | Deny | Deny | Deny | Allow | Sets closed=1; work and grants retained. No restore. |
| profile | Deny | Deny | Allow same org | Allow same org | Allow | Update goals/brand, latest profile audit id comparison. |
| asset | Deny | Deny | Allow same org | Allow same org | Allow | Add BLOB; no user-facing update/delete. |
| campaign | Deny | Deny | Deny | Allow same org | Allow | Create brief/name; no update/delete. |
| report | Deny | Deny | Deny | Deny | Allow | Insert immediately visible report and links to existing campaign observations. |
| task, item | Deny | Deny | Deny | Self assign | Assign same-org team member | Create scheduled work; item creates first revision. |
| done | Deny | Deny | Deny | Assigned only | Allow | Open task required. |
| assignTask | Deny | Deny | Deny | Deny | Allow | Same-org team owner. Completed tasks allowed. |
| rescheduleTask | Deny | Deny | Deny | Deny | Allow | Open task, matching previous date and different valid new date. |
| assign | Deny | Deny | Deny | Deny | Allow | Same-org team owner. Early return before version check, including published items. |
| comment | Deny | Deny | Released current version only | Assigned only | Allow | Version/status match. One common audience. |
| edit | Deny | Deny | Deny | Assigned only | Allow | Any nonpublished item, current revision/status; schedule cancellation when applicable. |
| submit | Deny | Deny | Deny | Assigned only | Allow | Draft to internal review. |
| approve, changes (internal) | Deny | Deny | Deny | Deny | Allow | Internal review and current version. Admin author can self-review internally. |
| approve, changes (external) | Deny | Deny | Allow all reviewers of that org | Deny | Deny | Client stage/current internally approved version. No designated approval-request grant. |
| schedule | Deny | Deny | Deny | Assigned only | Allow | Approved/failed to scheduled. Current publication ID required when retrying. |
| published, failed | Deny | Deny | Deny | Assigned only | Allow | Scheduled to outcome. Latest publication identity and nonempty detail. |
| metric | Deny | Deny | Deny | Assigned only | Allow | Published only. Manual nonnegative whole number, duplicate observations permitted. |
| CLI admin, second-admin, activate | No HTTP privilege | Same | Same | Same | Same | Machine operator only. Account creation/activation in a transaction. DB file access bypasses web roles. |

## Enforcement and verified exceptions

- UI design disables or omits unavailable controls. Backend remains authoritative. Internal release decisions and client final decisions were tested separately, and two simultaneous client decisions yielded one success and one conflict.
- Tenant isolation is verified for ordinary reads, mutations and downloads across two distinct client sessions. This differs from proposed intra-organization confidentiality. A reviewer may see an organization's asset before the attached version is released and may later see earlier shared comments. There is no private comment or asset visibility field.
- Creator ownership carries publisher rights on that person's items. A global admin can review their own draft internally. Same-org reviewers can write brand profile and upload files as well as approve. These are real privileges beyond proposed separation, not a way to access another tenant.
- SQL CHECKs and FKs protect role labels, entity existence and uniqueness. There is no row-level user policy. The DB cannot independently prevent cross-project asset links, cross-campaign report links, invalid owner grants or approval by an inappropriate actor. Controlled app paths verify relationships before writing.
- Membership removal cuts off subsequent authorized reads but does not invalidate the session. A later regrant can restore access under the same cookie. Removal blocked by assignment is not suspension. Archive forbids client writes and reads while retaining grants and queued records.
