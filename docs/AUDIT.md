# Buzz Lift launch-readiness audit

28 December 2026 · Reviewed local source and isolated HTTP behavior · Node 24.18.0 on Windows

**Decision: keep the current product as a supervised local prototype. Do not launch it with live client data yet.** Useful core work is already in place. Keep the public design, Studio, relational records and approval transactions. The largest missing controls are permission to start work, separation of responsibilities and confidential material, verified publication evidence, and safe exit.

## Deliverables and authority

- [Original research blueprint](Buzz_Lift_Fresh_Research_Blueprint.md) · All 306 lines read, including the tables, assumptions, source limitations and release plan. The project copy and the file found in Downloads both hashed to `00B18FEB716C772E420C279818F20B9C9EC9BF5F7627934E21E149381415295F`.
- [110 feature records](FEATURES.md) · [Filterable CSV](FEATURES.csv) · [Role journeys](ROLE-JOURNEYS.md) · [Proposed edits and risks](CHANGE-PLAN.md) · [Repeatable characterization](audit-check.mjs).
- The report describes a managed agency selling services, potentially retainers and one-off campaigns. Paid delivery, creator work, geography, channels and packages are assumptions. The vendor observations in §1 illustrate options. They do not prove Buzz Lift has any vendor capability. The document identifies itself as a direct-web research pass. No separate Deep Research output, external provider account or live policy was assumed.
- Scope covered the supplied request through its final visible rule about client isolation and the full blueprint. This is a functional and defensive code review, not a penetration test, compliance opinion, financial reconciliation, accessibility certification or external integration audit.
- Audit work added documentation and an isolated characterization script only. No product functions, credentials, branding, schema or operating records were modified for this audit. The separately authorized second administrator and earlier assistant work were present at review time. No active service was restarted.

## Classification

| Rating | Count | Meaning |
|---|---:|---|
| COMPLETE | 7 | Narrowly described behavior exercised with evidence. No entire role or system is declared complete by implication. |
| PARTIAL | 40 | A usable subset exists. A missing gate can still make a partial feature launch-blocking. |
| BROKEN | 3 | A working surface yields an observed failure relative to a required workflow. |
| MISSING | 34 | No implementation for the capability was found in the repository. External manual practice is unknown. |
| ADDITIONAL | 6 | Useful implementation choices or additions beyond the blueprint. Review retention and risk individually. |
| NOT RELEVANT | 1 | Grouped non-goals for this business model. |
| DEFERRED | 15 | Useful later or contingent on a service decision. |
| NEEDS CLARIFICATION | 1 | Grouped commercial baseline. More unresolved decisions appear under change control. |
| UNVERIFIED | 3 | The available evidence cannot establish the result. |

These are counts of scoped capabilities, not a percentage of product readiness. Related implementation and safety requirements have separate rows where their outcomes differ. The seven narrow passes are anonymous core browsing, basic inquiry creation, atomic lead conversion, tested organization isolation, copy/media revision restart, version-bound decisions and archived-member access denial.

## Most consequential findings

| Finding | Evidence and actual effect | Decision before launch |
|---|---|---|
| Tagged landing links break | A13 returned 401 on a public URL with a campaign parameter. GET / works. Exact matching includes the query string. | Correct public routing without serving arbitrary files. |
| Sales bypasses commercial approval | A01 created two new organizations from the same inquiry data. Qualification and a project name were enough. No documented acceptance, payment/start decision or AM is required. | Make inquiry retries idempotent. Distinguish qualification, agreement, provisioning and activation. |
| Tenant isolation is stronger than brand and role isolation | A02 passed two-way client denials. One project per organization means independent brands under one customer cannot be modeled. An organization reviewer can also update the brand, upload and decide. | Preserve existing org checks. Add brand, assignment, capability and field boundaries before delegating. |
| Sensitive work cannot be safely separated | A03 exposed the authorized project's library before post release. A06 demonstrated that an earlier shared comment becomes client-readable after release. The UI labels these comments shared. There is no internal comment channel. | Do not put private creative drafts or internal feedback into these shared areas. Require explicit asset and comment visibility. |
| Access removal can wait on business work | A05 membership removal was blocked by existing assigned work. After removal data was denied, but the old signed-in session regained access on regrant. | Add immediate suspension and revoke active access independently of reassignment. |
| Review protection is incomplete | A07 accepted exactly one competing decision. A different reviewer can decide on another revision without being designated. A10 accepted a change request without a reason. Admin client approval is denied. | Keep uniqueness and current-version checks. Require approval authority, reason and escalation policy. |
| Notification records do not guarantee delivery | A04 and A10 had no visible task/change event for the assigned maker. A successful report or approval is visible on refresh. There are no delivery workers. | Implement action-specific recipients, safe links, persistence and failure handling. |
| Manual publishing evidence is too weak | A08 changed the day after approval and accepted a generic word as success evidence. No network post was made. | Specify reapproval rules. Validate destination, observed time, evidence and reconciliation. |
| Reporting can duplicate observations | A09 shared two identical zero-valued measurements. Report membership is frozen on creation, but its source data is not reconciled. | Define period and observation identity, then add verified review and release. |
| Offboarding leaves work unresolved | A11 closed an organization with one scheduled record, one open task and three membership rows. Access checks succeeded. No background job exists here, so this proves neither real dispatch nor remote cancellation. | Require verified cancellation, handover and exit evidence before closing. |
| Operational readiness is unproven | No staging evidence, privileged MFA, tested backup restoration, scoped support process or production load test. A demo admin password was already shown in conversation. | Treat that account as temporary. Rotate or retire it under owner authorization before real data. Do not reproduce its password in documentation. |

## End-to-end workflow

| Lifecycle transition | Observed disposition | Feature IDs |
|---|---|---|
| Discovery → inquiry | Plain URL and validated form work. Tagged links, evidence, notices and reliable receipt incomplete. | P01–10, L01–06 |
| Lead → consultation | Global admins see and advance leads. No actual booking, discovery record, seller assignment or no-show handling. | L07–08 |
| Proposal → agreement | Missing opportunity, approved commercial version, contract and start gate. Existing win skips these steps. | L09–12 |
| Onboarding → brand collaboration | Profile, shared library and roles exist. No kickoff, per-brand grants, rights, access register or required checklist. | I01–10, O01–07 |
| Strategy → campaign | Named briefs and repeat campaigns work. No approved strategy, pause state or milestone dependency. | O08–09, C01–06 |
| Creation → internal QA | Text, one image and revision history work. No separate designer/editor access, preview, QA criteria or internal-only notes. | C07–10, Q01–02 |
| Client review → schedule | Client decision required by normal API progression. No named reviewer per request, withdrawal/expiry or destination policy. | Q03–06, S01–02 |
| Manual publishing → monitoring | Staff log success, failure or retry locally. Native operations, ad authorization, inbox and incident response remain outside the product. | S03–12 |
| Measurement → released report | Manual observations and immediate admin snapshots. Verification, source periods and corrections missing. | R01–08 |
| Billing → renewal or offboarding | No finance or term workflow. Archive denies access but does not complete commercial or operational closeout. | F01–08 |

## Architecture and routes

The repository is a dependency-free local Node application, plain HTML/CSS and browser JavaScript. No package manifest, migration runner, .env configuration, AGENTS.md or deployment configuration was found in the project root. The server uses Node HTTP, node:sqlite DatabaseSync, built-in crypto, and an explicit file allowlist. Sessions and throttles live in one process. Loopback binding and HTTP are intended for local use. There is no worker, job broker, object-store client or live third-party service.

| Entry | Actual behavior and authority |
|---|---|
| GET / | index.html, style.css, site.js, lift.png, bloom.svg. Sections use fragments including services, process, about and contact. No separate service, work, privacy or booking page. |
| GET /studio | studio.html and studio.js are public shells. Sign-in or workspace is selected through GET /state. Individual dashboard panes are DOM state, not independent URLs or protected server pages. |
| GET /style.css, /site.js, /studio.js, /bloom.svg, /lift.png | Explicit assets. Database, reports, test pages and server modules are not public files. Unmatched anonymous requests fall into authentication. |
| GET /assistant/status, POST /assistant | Public and isolated from sessions. Default status false, requests 503. Curated text only. No free-form output, connected model, auto-inquiry or human conversation. |
| POST /inquire | Anonymous same-origin JSON. Validation, history and audit insert in one transaction. 201 with ok. |
| POST /login, POST /logout | Local password verification, session issuance/termination. CLI admin, second-admin and activate are distinct trusted machine operations, not public endpoints. |
| GET /state | Full role-filtered snapshot. Includes profile, campaigns, assets, tasks, items, versions, decisions, comments, publication events, manual observations as permitted and reports. Admin additionally sees people, leads/history and recent activity. |
| GET /asset/:id | Authenticated organization/open-state check or global admin. BLOB download, forced attachment, audit entry. No signed external URL. |
| POST /change | Session required. One synchronous write transaction per action. The action matrix below identifies server policy. |

| Actions | Who can actually perform them |
|---|---|
| stage | Admin. Checks previous stage and qualified before won. Can move directly from new to qualified. |
| member, close | Admin on open project. Existing work can block removal. Closure sets an organization flag. |
| profile, asset | Any active project member or admin. Profile uses latest audit event as concurrency token. |
| campaign | Admin or team on project. No separate campaign-level staff membership. |
| task, item | Team self-assignment or admin selects a team member of that organization. |
| done, assignTask, rescheduleTask | Completion by admin or assigned team member. Admin-only reassignment and rescheduling. Date change requires open task and matching prior date. |
| assign, edit, submit | Admin-only post reassignment. Admin or assigned team may revise nonpublished versions or submit a draft. Content revision restarts review. |
| comment | Admin, assigned team or reviewer of internally released current version. Shared comments only. |
| approve, changes | Admin at internal review. Reviewer at client review. No final admin substitute. |
| schedule, published, failed | Admin or assigned team, not reviewer. Approved or failed can schedule. Scheduled can record success/failure. Latest event guards stale outcomes. |
| metric, report | Admin or assigned team can enter published-post measurements. Admin creates immediately shared campaign report. |

Frontend checks improve usability. The relevant enforcement points are server.mjs setup, snapshot, change, transaction, log and the HTTP handler. studio.js login, dashboard, adminWork, directory, project, campaign, post, refresh and the submit handler implement a single rebuilt DOM. Existing style, routes and authorization were retained.

## Technical and security findings

### Relational mapping to blueprint §7

| Actual SQLite objects | Present relationships | Missing distinctions and integrity risk |
|---|---|---|
| users, organizations, memberships, projects | Unique case-insensitive email, nullable activation hash, admin flag, composite org/user membership and two role strings. One project per org. | No account state, accepted invite history, brand or granular permissions. Global admin count cap enforced by setup logic only. |
| inquiries, lead_history | Won requires a unique linked project. History records stage, actor and time. | Contact and commercial evidence, opportunities, proposal versions, engagements, consent and ownership absent. History has no independent stage check. |
| campaigns, tasks | Campaign references project. Tasks reference campaign and user, with day and done flag. | No campaign state/owner, per-item dependency, priority, blocker or reference to current role grant. |
| assets, items, versions | Project-owned BLOB, item owner and channel, many versions by item, optional single asset FK. Highest version ID is current. | Asset and item can belong to different projects at raw schema level. API checks asset membership. No immutable revision number, ordered join, alt, time or destination snapshot. |
| approvals, comments | Version actor and time. One decision per version and phase. Comments reference version. | No request, nominee, withdrawal, reason, visibility or reply-resolution fields. App treats versions and approvals as append-only. DB does not prohibit direct edits. |
| publications | Version, actor, local event, detail and timestamp. | No unique external identity, dispatch job, attempts, account FK, idempotency key or structured schedule instant. |
| metrics, reports, report_metrics | Version-level manual integer measurements, report by campaign, membership frozen via composite report/metric join. | Separate observations may represent identical facts. No campaign-composite constraint on the join. Reports reference existing values, not immutable copied facts. |
| audit_events, notifications | Actor, org, opaque action text, numeric target and timestamp. Unique event/recipient. | No object FK or diff, grant history, outbox, channel, delivery state or read time. Audit rows also supply profile revision tokens, so deleting audit history could change concurrency behavior. |
| No corresponding tables | — | Social accounts/connections, checklists, strategies, review requests, rights, finance, support cases, offboarding, public CMS, retention and consent require explicit designs. |

The 19 application tables use integer IDs, foreign keys and selected CHECK/UNIQUE rules. A12 and read-only database checks passed. Row existence is distinct from same-tenant membership. The API validates the selected project, campaign, owner, item and asset on normal writes. A restored or imported inconsistent row would not necessarily have equivalent database protection. Introduce scoped keys and validation before imports. Avoid wholesale ID conversion without an external reference requirement. Record UTC instants separately from local business dates. The proposed money representation is integer minor units with ISO currency once billing is approved.

### Reliability and defensive controls

- **Authentication.** Random per-password salt, scrypt, constant-time comparison, random in-memory session, eight-hour expiry, HttpOnly and SameSite Strict. Cookie lacks Secure under local HTTP. Local session reuse after membership regrant and unavailable account suspension matter before wider use. Member deletion is not session revocation.
- **Input and output.** Exact host, same-origin JSON writes, bounded bodies, parameterized values, escaped client text, restrictive CSP, no-store and nosniff are present. Input rules include 2 MiB image cap, field lengths, numeric IDs, ISO day checks, state and ownership checks. Labels exist, but server errors are typically form-level. No claim of comprehensive injection, file safety or CSRF coverage.
- **Storage.** Private authorized BLOB access avoids serving user files as site assets. Boundary signatures do not decode media. No scan, quarantine, content rights, at-rest encryption in app, verified backup or signed expiring transfer. The working directory is under OneDrive. Sync state and processor arrangements were not checked. Git ignores database artifacts, generated browser directory and logs. Ignore rules do not protect local storage.
- **Atomicity and errors.** BEGIN IMMEDIATE wraps mutations and related business events. Rejected revisions roll back schedule changes. The backend returns 400, 401, 403, 409, 413, 429 or generic 500 as appropriate. Some reassignments and membership edits lack stale guards. The snapshot consists of many reads without a single consistent cross-process read transaction. Refresh is manual. No durable retry worker or replay-safe request identity.
- **Performance.** Synchronous scrypt and SQLite share the HTTP event loop. Each project, campaign, item and version adds queries, and the client builds hidden panes and historical forms on each save. Large responses, uploads, report references and history have no pagination. A14 quantifies read scaling only. Separate scoped list/detail queries before considering a database switch.
- **Maintainability.** All mutation policies live in a long dispatch function, and state strings, supported services, status labels and date interpretation span SQL, server and browser code. Public knowledge intentionally repeats selected website text and has drift checks. Studio renders the same work in several queues and history views. The two browser fetch paths have different privacy requirements. Consolidate policy constants and bounded response helpers where safe, retaining separate assistant and authenticated request handling. No duplicate backend product or dead page removal is justified.
- **Third parties.** No actual email, booking, OAuth, scheduler, paid media, export ingestion, finance, signing, support or analytics connection was demonstrated. Native platform work, offline agreements and invoicing cannot be inferred from absence of app records. Validate the linked provider and legal references separately when those decisions are authorized.

## Test evidence and reproducibility

Run from the project root using the installed Node runtime. Use only synthetic data.

```powershell
node --test --test-isolation=none journey.test.mjs assistant.test.mjs
node docs/audit-check.mjs
node browser-check.mjs
```

The audit script creates a unique temporary directory **inside the project**, runs the real server on a loopback ephemeral port, uses test accounts, closes and reopens only that SQLite file, then removes the fixture. No live database path is passed. It characterizes the reviewed behavior. Successful execution can expose a gap. Assertions for current behavior are not a specification for future changes. The browser builder produces .browser/check.html. Load it offline with normal motion and again with reduced motion.

| Code | Evidence | Boundaries |
|---|---|---|
| S | Static inspection of the listed code, routes, DDL, UI handlers and project documentation. | Missing means no relevant implementation located, not that an external practice is absent. |
| J | 9 tests in journey.test.mjs, including a multi-step integration test with real local HTTP, SQLite, negative roles, version restart, rollback, reports and archive. Additional VM checks render Studio from actual state responses. | In-memory fixtures. No external delivery, full browser login or UAT. |
| K | 6 tests in assistant.test.mjs. Text and anchor checks, conservative retrieval, unknown requests, consent, isolated fixtures, cancellation and invalid structured selection. | Contract probes and synthetic source markers. No live inference. |
| B | Offline Chrome fixture ran 1,108 checks with normal motion and 1,113 reduced at widths 320, 390, 768, 1024 and 1440. Includes public, login and simulated admin, filters, dialog opening, ESC, focus restoration, manual handoff, consent and rejected saves. | Counts are assertions, not unique scenarios. Programmatic focus, activation and synthetic Escape are not a physical keyboard, real touch or assistive technology audit. Browser responses are simulated. |
| D | Read-only working database integrity_check returned ok. foreign_key_check returned zero rows and 19 application tables were enumerated. | No client content sampled. Does not prove business correctness, encrypted backups or a complete historical tenant audit. |

All 15 J/K checks passed in the reviewed run. The following additional observations use docs/audit-check.mjs.

| Probe | Result |
|---|---|
| A01 | Acknowledgement had only ok. Two identical inquiries could each convert without contract or AM. |
| A02 | Two separate client sessions denied cross-org reads/writes and mixed campaign access. Each state omitted the other client's fixture data. File access denied in both directions. |
| A03 | A same-organization client saw one asset and zero posts during drafting. |
| A04 | The assigned maker saw campaign activity, not a task assignment notice. |
| A05 | Assigned maker removal returned 400. A removed reviewer lost access including file access. On regrant the same session again saw one project. |
| A06 | A shared comment made before internal approval became visible after release. This confirms the lack of a private mode, not a cross-client read. |
| A07 | Concurrent current-version decisions from two organization reviewers returned one 200 and one 409. |
| A08 | An approved Jan 1 target was scheduled on Feb 1 and a generic 'recorded' string was accepted as publication evidence. |
| A09 | Two identical zero observations both appeared in the immediately shared report. |
| A10 | Another reviewer requested changes without a reason. Status changed. The maker's visible notices excluded this request. |
| A11 | Archive left one scheduled item, one open task and three membership rows. Member asset access was denied and project disappeared from member state. |
| A12 | Closing and reopening the file retained three versions, one report and two assets. Prior session received 401. Foreign-key check clean. |
| A13 | Anonymous GET /?utm_source=fixture returned 401. |
| A14 | In one local run the median of five GET /state requests per fixture was 16.5 ms for 7,794 bytes at baseline, 109.7 ms for 35,083 bytes with 100 added drafts and 495.2 ms for 145,483 bytes with 500 added drafts. |

A14 added one version per synthetic item directly to test storage, then used an authenticated admin read. These local sequential samples include loopback transfer, omit cold-start isolation, client rendering and concurrency, and are not a prediction or SLA. No load test touched the working service.

## Blueprint §10 launch checks

| Area | Available evidence | Still required |
|---|---|---|
| Public conversion | J, B, A01, A13 | One assigned lead per retry, attribution, notices, approved evidence and mail failure |
| Identity | A02 A05 J | Brand and field isolation, expiring invites, suspension, viewer and finance denial, MFA |
| Onboarding | J A03 | Checklist and access readiness, media rejection/quarantine, rights |
| Review | J A06 A07 A10 | Designated authority, private feedback, reason, expiry, release preview |
| Publishing | J A08 | DST, changed timing policy, per-channel evidence, unknown outcome and no duplicate remote dispatch |
| Notices | A04 A10 | Recipients, object links, delivery retry and escalation |
| Reporting | J A09 | Source/period validation, duplicate guard, draft/release and corrected version |
| Billing | No implementation | Currency, external reference, refund, authorization and replay tests |
| Exit | J A11 | Safe export, rights, external cancellation, retained evidence and deletion |
| Performance and recovery | B A12 A14 | Production-scale data, concurrency, worker restart and tested restore |
| Accessibility | B | Real Tab order, focus with sticky elements, contrast, zoom, screen reader and touch |
| Security | J K A02 D | Independent defensive verification, secret handling, backup/incident exercise and staging review |

No complete multi-party end-to-end user acceptance conclusion is justified yet. After approval of the changes, rehearse the narrow workflow with a prospect, seller, client decision maker, creator, QA reviewer, publisher, analyst, finance and administrator. Use nonproduction records and never publish to client profiles in the rehearsal.

## Scope boundary

The optional assistant is an additional public feature. The audit describes the default disconnected behavior. A separately requested Gemini adapter can be evaluated outside this baseline. Neither the blueprint nor a provider selection grants permission to transmit private information or activate visitor responses.
