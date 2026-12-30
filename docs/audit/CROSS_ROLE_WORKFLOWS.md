# Cross-role workflow verification

[Numbered role journeys](COMPLETE_USER_JOURNEYS.md) · [States](DATABASE_STATUS_TRANSITIONS.md) · [Permissions](ROLE_PERMISSION_MATRIX.md) · [Required changes](SCHEMA_GAPS_AND_REQUIRED_CHANGES.md)

The blueprint's complete agency workflow requires independent commercial, creative, publishing and finance authority. The current integration path uses anonymous intake, admin, an assigned team account and a reviewer. The isolated test has working versions of several handoffs and explicit failures or omissions in others. [Research lifecycle](../Buzz_Lift_Fresh_Research_Blueprint.md) · [Source write paths](../../server.mjs) · [HTTP scenario](../../journey.test.mjs) · [Independent characterization](../audit-check.mjs).

## Worked sequence

| # | Handoff and expected actor | Actual API and writes | What the next actor receives | Verification / classification |
|---|---|---|---|---|
| 1 | Visitor → Sales Executive | Anonymous POST /inquire writes inquiries, inquiry_receipts, lead_history and audit_events. Lead stage new. Retried request keys replay receipt. | Global admin gets new lead on GET /state; no dedicated sales inbox or automatic receipt email. | Isolated HTTP fixture. Receipt and same-key idempotency verified. Different request keys can duplicate. **Partially implemented** |
| 2 | Sales Executive → assigned seller | GET /state admin branch reads leads and stage history; POST /change stage uses prior state. | Admin browses Inquiries and applies contacted, qualified or lost. | No scoped seller grant/assignment. **Partially implemented** |
| 3 | Sales Executive → prospect consultation | No handler or meeting record. | No booking, qualified consultation evidence or reminder. | Blueprint gap. **Missing** |
| 4 | Seller → client owner → finance/Sales | No quote, versioned proposal, contract record, currency or payment/start decision. | No accepted scope or authenticated buyer handoff. | A01 creates orgs without this gate. **Missing** |
| 5 | Qualified sale → admin provisioning | POST /change stage won inserts organizations and projects, updates inquiry, appends lead_history, commits audit. | Linked project exists immediately. No initial members or named account manager. | A01 verified shortcut. **Partially implemented** |
| 6 | Administrator → accountable manager and team | POST /change member creates pending users and grants team/reviewer. CLI activate sets users.hash. | Member sees project at next /state if grant active. No invite or AM owner. | Verified local role setup. **Partially implemented** |
| 7 | Client coordinator → account manager and strategist | POST /change profile updates goals/brand with audit revision; asset inserts shared BLOB independently. | All active members see current goals/guidelines and file list. No checklist/readiness. | A03 and integration test. **Partially implemented** |
| 8 | Strategist → client owner and production | No versioned strategy approval. POST /change campaign writes campaign name/brief. | Shared brief appears across org immediately; no milestone gates. | Campaign notice observed. **Partially implemented** |
| 9 | Account manager → creator | Admin POST /change task/item assigns team owner. Admin can reassign or change task day. Team self-creates only, and may complete own task. | Creator sees scoped task/draft at refresh. Assignment event exists but is absent from notices. | A04 and reschedule permission tests. **Partially implemented** |
| 10 | Creator → QA | POST /change item/edit creates a draft/version. POST /change submit sets internal. | Global admin sees internal queue. Client does not receive that draft. | Role tests and A03. No QA role, structured claims, rights or separate private file release. **Partially implemented** |
| 11 | QA → creator or client | Admin approve/changes inserts an internal decision and sets changes/client. | Upon approval, reviewers in same org see allowed version and shared comments. Changes status requires a fresh version. | A06 proves earlier shared feedback becomes visible. A10 demonstrates missing change reason and alert. **Partially implemented** |
| 12 | Client reviewer → creator | POST /change changes inserts client rejection, updates item. Creator uses edit to append version and restart review. | Actor and phase retained for old version. Changes event is filtered out of notifications. | A10 and integration tests. **Partially implemented** |
| 13 | QA and client reviewer → publisher | Re-submit and internally approve new version, then client approve. Final actor cannot be staff. Unique (version,phase) and fresh version and status. | Assigned team or admin can schedule. No designated reviewer or standalone publisher. | A07 concurrent clients returned one 200 and one 409. **Partially implemented** |
| 14 | Publisher → native platform | POST /change schedule updates items.day/status and inserts local publication event. | Date/time recorded locally. No destination record or outbound job. | A08 demonstrates timing can change after approval. **Partially implemented** |
| 15 | Native publisher → analyst | Actual native publishing outside app. POST /change published/failed requires latest scheduled event and writes manual text. | Published opens metric entry. Failure can be rescheduled; no remote verification, unknown state or failure alert. | A08 generic reference accepted. Native provider outcome **Unable to verify**. Local recording **Partially implemented** |
| 16 | Community/paid operator → agency | No issue log, ad budget authorizer or spend monitor. | Public service description only. | Source and blueprint. **Missing** |
| 17 | Analyst → authorized report releaser | Assigned team/admin POST /change metric writes manual observation. Admin report joins all campaign observations and publishes immediately. | Client reads shared reports; no independent analyst verification, drafts, provenance or correction. | A09 repeats duplicate zero observation in shared report. **Partially implemented** |
| 18 | Finance/client owner → renewal or account manager | No finance, billing state or renewal decision records. | No operational trigger or receipt. | Source and blueprint. **Missing** |
| 19 | AM and admin → exit and audit | POST /change close flags organizations.closed. Reads denied on next call, other records retained. | Admin archive retains file access. No export, integration revocation, cancellation or signed handoff. | A11 archived scheduled item/open task/grants in fixture. **Broken** against exit requirement. |

## Notifications and recipient model

For org-scoped events, log() writes one notifications row for each current member except the actor. Notifications use the audit event ID, recipient ID and unique pair. Creation does not check assignment or the visibility of the underlying object. GET /state later checks recipient, current membership and open org and admits only profile, asset, campaign, report, approve, schedule and published. The list is capped at 12. Consequently:

- Lead intake and ordinary lead status changes have no org recipient. Conversion has an org but no members yet.
- Membership, task creation, task owner/date changes, review submission, changes requested, manual failure, comments, metric entry and close can have database event rows with no visible member notice.
- Allowed generic notices can reveal that a peer action occurred in a shared org. Serialized notices include action, time and organization name only. There is no direct object link, per-user read state, reminder or outbox.
- Activity for admins shows recent global audit events. Client notifications and admin activity are different views. Audit evidence persists while /state hides an archived org from clients.
- A corrective design should resolve recipients per work object, verify them again at read/delivery time, and use minimally sufficient metadata. This is a proposed change.

## Concurrency and ownership results

- Same-key inquiry retry is atomic and returns the original reference. Cross-key submissions can create separate leads. No duplicate-merge function.
- Existing POST /change uses one transaction. A failed edition rolls back version, status and schedule cancellation. Approval version/state mismatch causes conflict. Assigned task rescheduling verifies the previous day. Assign/reassign bypass stale-owner protection.
- Separate client accounts in two organizations were denied reciprocal file access and cross-project/campaign mutation. This confirms tested routes only. The app's broad within-project rights remain wider than the blueprint.
- Role removal is blocked by assigned work. An ordinary removal immediately affects further state/file access. A later regrant can reuse a signed session. No account suspension invalidates all sessions.
- Archive leaves planned work intact. No native call is made, so neither real publication nor cancellation was tested.
