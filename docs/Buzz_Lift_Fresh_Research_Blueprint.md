# Buzz Lift
## End-to-end social media/several staff roles; the system should still distinguish the permissions and responsibilities.

**Evidence terminology:** O = publicly observed page or documented provider feature; I = reasonable inference from the observable process, not proof of a particular agency's internal system; P = Buzz Lift proposal. All product fields, screens, statuses, policies and acceptance criteria below are P unless expressly marked O or I. Public examples are not an audit of the agencies' private portals. No private accounts were accessed or tested. Links were consulted for this fresh research.

## 1. What real agencies and workflow products show

| Source | O: what the public source demonstrates | I/P: implication for Buzz Lift |
|---|---|---|
| [Sociallyin contact](https://sociallyin.com/contact/) | Strategy-call request, discovery discussion, optional follow-up, tailored proposal and partnership; also a public testimonial about collaborative project management. | I: there is a sales-to-delivery handoff; P: create a lead pipeline tied to proposals and a brand workspace. The testimonial does not establish its portal's exact screens. |
| [Sociallyin management services](https://sociallyin.com/services/social-media-management/) | Advertises kickoff, strategy, creative, posting, community management and reporting check-ins. | P: separate onboarding, planning, production, publishing and reporting milestones. |
| [LYFE Marketing](https://www.lyfemarketing.com/) | Service positioning, custom-proposal CTA and client testimonials. | P: use service-specific landing pages, permissioned case studies and an inquiry CTA. |
| [LYFE paid advertising](https://www.lyfemarketing.com/services/social-media-advertising-services/) | Describes campaign goals, creative, targeting, tracking, monitoring and case-study outcomes. | P: separate paid media workflow, budget authorization and metrics from organic content. Do not guarantee similar results. |
| [The Social Shepherd](https://thesocialshepherd.com/) / [work](https://thesocialshepherd.com/case-studies) / [contact](https://thesocialshepherd.com/contact) | Public service categories, creative/social/paid capabilities, case studies and regional contact routes. | P: group services by client need and showcase verifiable project results. |
| [Sprout Social for agencies](https://sproutsocial.com/agencies/) | Describes client groups, roles, shared calendars, approvals and reports. | P: per-brand permissions, collaboration calendar, review queue and client reports. This is a vendor's documented offering, not an agency portal inspection. |
| [Planable agency setup](https://help.planable.io/hc/en-us/articles/21715325828380-How-to-set-up-your-agency-in-Planable) | Documents client-specific workspaces, collaborators, pages, approval modes, optional locking and reminders. | P: immutable content revisions and explicit client approval before dispatch. |
| [Planable's onboarding guide](https://planable.io/blog/social-media-client-onboarding/) | Practitioner-oriented onboarding, questions, access, strategy and calendar advice. | P: checklist and kickoff workflow; treat guidance as vendor-authored practice, not a universal rule. |
| [Buffer draft approvals](https://support.buffer.com/en-us/articles/managing-and-approving-draft-posts-57li7M8tDA) | Documented drafts, roles, approval queue and configurable notification behavior. | P: separate creator, approver and publisher; drafts may not be dispatched through an alternate interface. |

**Business model assumption:** Buzz Lift sells monthly organic social management retainers, one-off campaigns and optionally paid social or creator production. The site is an agency front door plus managed client portal; not an open creator marketplace. Confirm the target geography, channels and services before finalizing scope.

## 2. Architecture of the user experience

There are four access zones:

1. **Public marketing site:** prospects, job applicants (if hiring), potential partner creators; anonymous visitors.
2. **Client portal:** invitation-only brand owners, marketing managers, authorized reviewers and view-only stakeholders.
3. **Agency operations:** founder/admin, sales, account management, strategist, creatives, reviewers, publisher, analyst, finance and support.
4. **External systems:** social networks, email, calendar, payment/invoicing, analytics, storage and optionally a scheduler. Third-party systems do not get blanket access to the portal.

Public journey: Search / referral / social → landing page → service eligibility → case studies → inquiry → discovery → proposal → contract.

Delivery journey: Contracted → onboarding → brand brief approved → strategy → content plan → creation → internal review → client review → approval → scheduling → publication → analytics → report → renewal or offboarding.

Campaigns can repeat inside an active brand. A campaign may be paused or closed without terminating the client relationship. A client may own multiple brands and each brand may contain many campaigns and social channels.

### Sitemap and primary functions

| Zone | Pages | Key functions |
|---|---|---|
| Public | Home; Services; service detail; Work/case study; About; Contact; Privacy; Terms | Offer, scope, evidence, CTA, inquiry form, booking link, accessible navigation |
| Optional public | Blog/resources; Careers; creator application | Education/SEO and recruitment, only with a defined owner and moderation |
| Authentication | Invite acceptance; sign-in; verification; reset; MFA; account settings | Secure identity, invitations and sessions |
| Client | Dashboard; Onboarding; Brand kit; Campaigns; Calendar; Content/detail; Approvals; Files; Reports; Support; Settings | Progress, required inputs, preview, revisions, decisions, official reports, contacts, member management within permission |
| Sales | Leads; opportunity detail; calls; proposal/contract records | Qualify, respond, track source, scope, handoff |
| Agency operations | Overview; clients/brands; team; campaign board; task board; calendar; editor; QA/review queue; publishing queue; reporting; asset library | Work allocation, approvals and delivery |
| Admin | Users & roles; workspace provisioning; integrations; audit log; settings; notification templates; support queue; CMS; finance summary | Manage access, service continuity, data governance and content administration |
| Finance | Engagements; invoices, payments, credits and reconciliation | Contract terms, billing and financial record access |
| External collaborator | Assigned tasks, brief, upload, feedback | Narrow, time-limited access; no unrelated brand, ad spend or contract details |

## 3. Role journeys and responsibility

| Role | Goals and actions | Primary pages and handoff |
|---|---|---|
| Anonymous prospect / buyer | Understand fit, compare work, submit inquiry, book discovery; can leave without account. | Marketing site/contact → sales; confirmation and a reference ID. |
| Company decision maker / client owner | Agree scope, nominate authorized brand owner and approvers, invite staff, approve strategy and sensitive spend, decide renewal. | Proposal/signing external link, client settings, strategy, reports → account manager and finance. |
| Client marketing coordinator | Supply brand materials, goals, deadlines and account access; review content and coordinate comments; submit requests. | Onboarding, brand kit, campaigns, calendar, comments → strategist and account manager. |
| Client designated approver (including legal/compliance) | Verify claims, brand voice, disclosures and rights; request changes or sign a specific version. May differ by campaign. | Approval queue and preview → creator via requested changes, publisher on approval. |
| Client stakeholder/viewer | Read released strategy, approved work, status and reports without modifying them. | Dashboard, calendar, released reports → optional feedback only if enabled. |
| Agency owner/admin | Set services and policy, provision teams and clients, monitor pipeline, capacity, deadlines, exceptions, audit and retention. | Admin overview, clients/users, access matrix, integrations, audits, CMS, escalations → responsible leads; least-privilege operational access. |
| Sales/business development | Deduplicate leads, qualify needs/budget, schedule call, draft proposal, track won/lost, request contract. | CRM, proposal and call notes → account manager after won criteria. |
| Account manager/project manager | Own relationship, kickoff, scope, client requests, timeline, dependencies, overdue approvals; resolve blockers and escalate scope changes. | Client hub, task board, campaigns, approvals, support, report release, renewal/offboarding. |
| Social strategist | Audit profiles and competitors, agree objectives/audience/KPIs, derive themes and channel format, plan calendar and experiments. | Brand kit, strategy and campaign brief, calendar → production team and client. |
| Copywriter | Write per-channel captions, scripts, CTA, claims, tags and alt text; revise based on comments. | Task board, editor, brand guidelines → design and QA. |
| Designer/video editor/photographer | Create visual assets and variants, record rights, upload previews and final media, revise. | Assigned briefs, asset library, editor → QA. |
| Creative lead/internal QA | Check brand, format, grammar, rights, factual claims, accessibility, and policy; reject or submit content for external review. | Internal review queue → creator or client approver. |
| Publisher/social manager | Confirm approved version, channel, account, date/time; use native scheduler or supported integration; verify live URL and correct version. | Publishing queue, calendar, error queue → analyst/account manager. |
| Community manager | Monitor comments/messages with platform permissions, answer within approved playbook, escalate complaints, sensitive messages or crises. | Native platform inbox in MVP; issue log → client/account manager. |
| Paid media specialist (if contracted) | Plan audiences/budget/objective, obtain authorization, launch or pause approved ads, monitor results and spending. | Campaign brief, budget approval, external Ads Manager, report → decision maker/finance. |
| Creator/influencer/freelancer | Accept assigned brief and deadline, deliver licensed content, make revisions; sign agreement outside system if needed. | Restricted task/asset workspace → creative lead; no publishing credentials. |
| Analyst/reporting specialist | Retrieve source metrics, reconcile dates and organic/paid splits, calculate defined KPIs, identify recommendations. | Analytics import, report draft → account manager review → client. |
| Finance | Issue invoices, maintain payment status and tax/currency records, reconcile refunds and credits, flag overdue terms. | Finance dashboard → account manager/admin for approved service holds. |
| Technical support/security admin | Investigate access, errors and integration failures; revoke credentials and recover services. | Ticket queue, operational logs and narrowly scoped access tools → incident owner. |
| CMS/marketing editor | Update public pages, articles and approved portfolio assets; verify claims and consent; request publication. | CMS preview → authorized public publisher. |
| External social audience | Receives posts, comments, clicks links; does not become portal user by default. | Social platform and brand destination → aggregate analytics/community escalation. |

In an early team, owner may handle sales/finance and account manager may act as strategist. Separate permissions even if assigned to one user; prohibit unauthorized self-approval for client-required decisions.

## 4. Detailed lifecycle, handoffs and data flow

| Stage / accountable role | Actions and pages | Records, status and next handoff | Notifications and exceptions |
|---|---|---|---|
| 1. Discovery / public marketing | Prospect finds service pages, checks industry fit and case studies, reads privacy notice. | Anonymous page event and coarse campaign attribution only where appropriate. | Broken links, missing consent or accessibility issues: marketing/support fixes. |
| 2. Inquiry / sales | Submit name, work email, company, website/social links, service interests, objectives, optional budget range and contact preference. | Lead = New, timestamp/source, privacy notice version, optional marketing subscription separately; route to sales. | Confirmation to prospect, alert to assigned seller. Spam validation, deduplication, failed sends retried; no account automatically. |
| 3. Qualification / sales | Schedule call, review fit and public profiles, document goals, approximate deliverables, timeline and blockers. | New → Contacted → Qualified / Unqualified; opportunity = Discovery. Internal notes hidden from client. | Booking confirmation/reminders; no-show reschedule, duplicate merge with audit, decline respectfully. |
| 4. Proposal & contract / sales + finance | Prepare versioned proposal: channels, deliverables, fee, ad spend distinction, revisions, review SLA, reporting, scope exclusions, term and ownership. Client accepts explicitly via external e-sign or recorded document. | Opportunity = Proposal sent → Negotiation → Won/Lost; engagement = Pending signature → Active after contract and agreed payment gate. | Proposal sent/expired/revised; acceptance attached, stale versions not accepted. No work before authorized gate except explicitly agreed discovery. |
| 5. Provisioning / admin + account manager | Create client org and brand workspace, assign staff, invite client owner and approvers. Establish access boundaries and onboarding due dates. | Workspace = Onboarding; memberships = Invited → Active; checklist seeded, kickoff scheduled. | Invite token expiration/re-send, verify intended brand, revoke wrong invitations. |
| 6. Onboarding / client + account manager | Collect brand name, logo, brand guide, audience, products/services, voice, restricted claims, examples, past assets, competitors, contact/escalation, channel inventory, goals, cadence, time zone and planned events. | Brand brief versions; assets, rights metadata, goal/KPI baseline, social access register; checklist = Not started/In progress/Blocked/Complete. Client/AM sign off. | Missing inputs and access reminders; upload scan errors, disputed rights or inaccessible account block affected task. Never collect network passwords. |
| 7. Strategy / strategist | Audit accessible profiles, define audience/pillars, channel mix, desired outcomes, measurement definitions, themes and weekly/monthly cadence. | Strategy version = Draft → Internal review → Client review → Approved; brand becomes Ready only after required checklist and plan approvals. | Request review, change requests and approval. Not-ready channels remain blocked. |
| 8. Campaign planning / account manager & strategist | Create campaign brief and target dates, budget (paid separately), formats, owners, milestones, content calendar and post tasks. | Campaign = Planned/Active/Paused/Completed/Cancelled; each task = To do/In progress/Blocked/Done. | Assignment notice and deadline alerts. Scope expansion opens change request with revised cost/timing authorization. |
| 9. Creation / creatives | Write copy, design media, record source/licensing, create platform variants, previews, alt text, captions/subtitles, UTM links. | Content item with current revision; revision frozen when submitted; assets linked to revision. Draft → Internal review. | Internal review notification; missing asset, format mismatch or overdue task surfaced; creator revises. |
| 10. Internal review / QA | Verify brief, factual accuracy, client rules, rights, accessibility, disclosures and format. | Internal review → Changes requested → new Draft revision, or Client review. Comments tagged internal/client-visible. | Return reason required; client only sees explicitly released versions. |
| 11. Client review / designated approver | Review channel preview with caption/asset/target date, comment or approve exact revision; request changes with reason. | Client review → Changes requested or Approved. Decision contains reviewer ID, time, revision ID and authorization policy; one nominated final approver for MVP. | Ready-for-review email/in-app; reminders after agreed SLA, escalation to AM. No silent approval. Amendments invalidate affected sign-off. |
| 12. Schedule / publisher | Check approval and connection, confirm timezone/date/channel/account, create publish job or record scheduled item externally. | Approved → Scheduled; job = Pending/Scheduled; link to immutable revision and destination. | Schedule conflicts, account inaccessible, blocked format; reschedule may require renewed approval under recorded policy. |
| 13. Publish / publisher | Dispatch via native platform or connected scheduler, verify success and save the actual live URL/external ID. | Job = Publishing → Published/Failed/Unknown/Cancelled; post status derived per destination. | Failure alert, investigate before retrying uncertain outcomes; no duplicate publication; incorrect post triggers incident and correction workflow. |
| 14. Engage / community manager | Review audience interactions, respond according to approved playbook or refer to client. | Issue record: open, escalated, resolved; avoid copying unnecessary personal DMs into portal. | Escalate crisis, privacy complaint, misinformation or threat per client policy; pause posting when authorized. |
| 15. Report / analyst + account manager | Collect platform exports, metric period/source, compare baseline and goals, add explanation and actions. | Report = Draft → Reviewed → Released; data points attached to campaign and channel. Client sees published report only. | Report ready alert; stale/missing metrics explicitly tagged; corrections use a new version. |
| 16. Billing, renewal and growth / finance + owner | Track invoice reference and payment externally, review utilization and performance, propose next cycle or scope change. | Invoice = Draft/Issued/Paid/Overdue/Void/Part-paid; engagement = Renewal due/Renewed/Ending. | Due/reminder and finance exceptions. No automatic service stop without defined contractual policy and authorized decision. |
| 17. Offboarding / account manager + admin + client owner | Agree exit date, stop new work, settle outstanding deliverables, cancel unapproved queued jobs, prepare files/rights/export, remove agency access, revoke integrations and staff/client memberships as appropriate. | Engagement = Ending → Closed; handover checklist, final invoice/report, access revocations, archive/retention dates, completion record. | Confirm with owner, track outstanding approvals or obligations; hold only records required by applicable obligations; delete or anonymize eligible data. |

### Handoff gates

- Sales can set opportunity Won only with documented scope, authorized acceptance and payment/start criteria agreed in the engagement.
- Provisioning requires verified client organization and at least one named account manager; no cross-brand default access.
- Strategy/client approvals are attached to exact revisions; a plan cannot be silently edited after approval.
- Publishing requires the approved revision and valid brand/channel assignment. Emergency pause/takedown is separate from approval to publish.
- Reporting release requires source verification and selected client visibility.
- Offboarding must cancel queued jobs and revoke integrations; closure requires checklist evidence or an explicitly documented exception with owner.

### Example: one Instagram post

Client supplies product details → strategist creates campaign/pillar and due date → writer creates caption → designer attaches licensed image and alt text → QA checks claims and dimensions → client reviewer requests correction → new revision created → QA and client approve current revision → publisher schedules native Instagram → logs live URL, timestamp and actual revision → analyst imports results into campaign report. On a later caption/media change, the old approval is preserved in history but cannot authorize the new revision. If an API timeout occurs after a publish request, verify remote state before retrying.

## 5. States and operational events

Keep business state separate from task, approval and technical job state. A campaign can be Active while content is Blocked and a channel is Disconnected.

| Entity | State progression | Guard |
|---|---|---|
| Lead | New → Contacted → Qualified/Unqualified → Converted/Archived | Duplicate merge audit; retain lawful contact basis and preferences. |
| Engagement | Pending → Active → Paused/Ending → Closed | Contract evidence and start policy; no unrecorded financial decisions. |
| Brand workspace | Onboarding → Ready → Active → Archived | Required intake, owner, roles and account register. |
| Campaign | Planned → Active ↔ Paused → Completed/Cancelled | Check unresolved tasks/jobs before closing. |
| Task | Todo → In progress ↔ Blocked → Done/Cancelled | Actor assigned; blocker reason. |
| Content | Draft → Internal review → Client review → Approved → Scheduled → Published; change request returns to new revision | Editable only in draft; approval binds version; states for destinations may differ. |
| Approval | Requested → Approved/Changes requested/Withdrawn/Expired | Authorized approver, version and timestamp; no forced client approval. |
| Publish job | Pending → Scheduled → Dispatching → Published/Failed/Unknown/Cancelled | Idempotent job; verify remote result; audit attempts. |
| Social connection | Not connected → Connected → Expired/Revoked/Error | Owner grants/revokes scoped access. |
| Report | Draft → Reviewed → Released → Superseded | Keep source and period, revision and author. |
| Membership | Invited → Active → Suspended/Revoked | Invitation expiry and server-side authorization. |

Events drive notifications, not the other way around. Persist business events and an outbox atomically; background workers deliver email and in-app notifications. Use a unique event-recipient-channel key to avoid duplicate reminders. Trigger for newly submitted inquiries, assignments, approvals, overdue actions, failed publication, expiring credentials, report release, scope revisions and exit milestones. Emails contain a safe deep link and minimal details, never confidential content or credentials. Client notification preferences can control routine updates but critical security/action alerts remain governed by policy. Track unread/read and queued/sent/failed separately.

## 6. Role permission model

Design for deny-by-default permissions using organization and brand membership plus action-specific capabilities. System admin is not automatically a client approver. The following matrix is conceptual; scoped to assigned brand or record unless marked global. R = read, W = create/update, A = approve/release, M = manage access, — = none. Public info is universally readable.

| Capability | Client owner | Client coordinator | Client approver | Viewer | Sales | AM/strategist | Creative | QA | Publisher | Analyst | Finance | Admin |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Own org/brand brief | W | W | R | R | — | W | R | R | R | R | — | M |
| Sales pipeline/internal notes | — | — | — | — | W | assigned converted summary | — | — | — | — | contract refs | M |
| Plan/strategy | A if designated | comment | A if assigned | R released | — | W | R assigned | R | R | R | — | M policy |
| Draft content/internal comments | — | — | — | — | — | W | W assigned | R/W QA | R approved only | R released | — | limited support |
| External review | R/A if designated | comment | A | R released | — | W requests | reply when assigned | W release to review | R approved | R published | — | M policy |
| Scheduling/publishing | R | R | R | R | — | R | — | — | W | R | — | manage outage, not approve |
| Reports | R released | R released | R released | R released | — | A release | R assigned published | — | R | W | billing only | M |
| Client membership | M own org* | — | — | — | — | request | — | — | — | — | — | M |
| Contracts and invoices | R own | — | — | — | W proposal | R own scope | — | — | — | — | W | M |
| Audit/security/integrations | own connection actions | — | — | — | — | limited | — | — | scoped platform access | scoped metric access | — | M |

*Client owner may invite or revoke allowed client roles within their own organization; cannot grant global staff, finance or administrator privileges. Finance and security roles scoped independently. External freelancers have only specific tasks and uploads; CMS publishers have public-site rights but no private brand data by default. Use time-limited support elevation with reason and logs. Field-level access controls protect internal margin, notes, token references and billing. Never rely on hiding buttons alone; enforce authorization for API, database, background worker and files.

## 7. Proposed relational data model

Use PostgreSQL (or comparable transactional relational database), private object storage for binary files, backend access checks and an async worker. IDs are opaque UUIDs. Use UTC timestamps and IANA time zone for intended publish time. Monetary amounts use integer minor units and ISO currency, not floating point.

| Table | Important fields and foreign keys |
|---|---|
| users | id PK, email unique, name, identity_provider_id, state, created_at |
| organizations | id PK, name, type (agency/client), legal_name, state |
| brands | id PK, client_org_id FK organizations, name, timezone, state |
| roles / permissions / role_permissions | role_id PK; permission_id PK; join keys, capability |
| org_memberships / brand_memberships | user_id FK, org_id/brand_id FK, role_id FK, state, invited_by, expires_at; unique grant |
| invitations | id, target email, org_id/brand_id, role_id, token_hash, expires_at, accepted_at |
| leads | id, name, work_email, company, channel, goals, source, assignee_id, state, notice_version, contact_preference, created_at |
| opportunities | id, lead_id FK, owner_id, state, expected_scope; converted_org_id optional |
| proposal_versions | id, opportunity_id FK, revision, scope_json or structured deliverables, fee_minor, currency, expiry, status, document_asset_id |
| engagements | id, brand_id FK, accepted_proposal_version_id FK, start/end, contract_ref, billing_terms, state, owner_user_id |
| onboarding_items | id, brand_id, engagement_id, key, owner_id, due_at, state, evidence_asset_id, blocker_reason |
| brand_brief_versions | id, brand_id, revision, audience, guidelines, objectives, sensitive_topics, approval_state, created_by |
| assets | id, brand_id, storage_key, mime, checksum, scan_state, license_source, usage_expiry, uploaded_by, visibility, created_at |
| social_accounts | id, brand_id, provider, external_account_id, profile_url, owner_contact, access_method, time_zone, state; unique provider+account per brand policy |
| connections | id, social_account_id FK, scopes, token_secret_ref (not raw token), expires_at, last_verified, state |
| campaigns | id, brand_id, engagement_id, objective, name, date range, state, owner_id, budget_minor/currency (optional) |
| strategy_versions | id, campaign_id or engagement_id (explicit valid ownership), revision, goals, pillars, channel_plan, state |
| tasks | id, campaign_id, assigned_user_id, content_item_id optional, title, priority, due_at, status, blocked_reason; dependency table if needed |
| content_items | id, campaign_id, social_account_id, type/format, intended_at_utc, intended_timezone, state, current_version_id, owner_id |
| content_versions | id, content_item_id FK, revision_no, caption, CTA, link, alt_text, approved scheduling metadata, author_id, created_at; immutable after submit |
| content_version_assets | content_version_id, asset_id, sort_order, media_alt_text; join |
| review_requests | id, content_version_id, required_role/approver_id, stage, due_at, status |
| approval_decisions | id, review_request_id, reviewer_id, decision, reason, decided_at; append-only |
| comments | id, content_version_id or task_id via explicit FK, author_id, body, visibility, created_at, resolved_at; threads/replies optional |
| publish_jobs | id, content_version_id, social_account_id, run_at, status, external_post_id, live_url, idempotency_key unique, attempts |
| publish_attempts | id, job_id, attempt_no, started_at, result, sanitized_error_code, provider_request_id, finished_at |
| metric_definitions | id, provider, key, unit, definition, aggregation_rule |
| metric_observations | id, brand_id, social_account_id, campaign_id optional, job_id optional, metric_definition_id, period_start/end, value, source, imported_at, attribution_window |
| reports / report_versions | id, brand_id, campaign_id optional, period, status; version id, report_id, snapshot, author, released_at, source notes |
| invoices | id, engagement_id, external_invoice_ref, amount_minor, currency, issued_at, due_at, status |
| payments | id, invoice_id, external_transaction_ref unique, amount_minor, state, received_at |
| change_requests | id, engagement_id, requested_by, scope_delta, price_delta, schedule_delta, status, approval_ref |
| support_cases | id, brand_id, raised_by, owner_id, priority, state, escalation_reason |
| offboarding_items | id, engagement_id, owner_id, key, due_at, status, evidence_ref |
| event_outbox / notifications | event id, actor, brand, event_type, object_id, timestamp, delivery_state; notification id, event_id, recipient_id, channel, status, read_at |
| audit_events | id, actor_id, tenant/brand_id, action, entity/id, redacted change, request_id, occurred_at |
| consent_preferences | user or prospect ID, purpose, choice, notice_version, changed_at |
| public_pages / case_studies | slug, state, content revision, SEO metadata, approved evidence/permissions, publish_at |

Relationship map: client organization 1:N brands; brand 1:N engagements, members, campaigns, social accounts and assets; engagement 1:N campaigns, invoices, onboarding/exit records; campaign 1:N tasks and content items; content item 1:N versions; version 1:N review requests, decisions via requests, assets through join; version 1:N publish jobs; social account 1:N jobs and metric observations; report 1:N report versions. Use one content item per platform destination in MVP; group related variants via campaign or optional content_group_id.

Integrity: include brand scope in foreign keys or enforce equivalent composite constraints wherever referenced entities must belong to one brand. Do not accept a brand_id from a client request without validating membership. Unique revision number per content item; unique provider post identity in relevant channel; prevent duplicate successful dispatch. Transactionally recheck final approval and current revision before scheduling/dispatch. Optimistic concurrency prevents lost edits. Record historical approvals and financial records; use controlled retention/deletion, not permanent soft deletion everywhere. Use audit events for critical transitions, but never raw secrets, private messages or full sensitive payloads.

## 8. Integration decisions

| Integration | MVP | Later / constraint |
|---|---|---|
| Email | Inquiry receipt, invite, task/approval, publish failure, report alert via transactional provider | Delivery webhooks, bounce suppression and preferences; verified sending domain. |
| Calendar/meeting | Booking link and calendar event references | Bidirectional sync only after scoped permission and conflict tests. |
| Files | Private object store, signed expiring links, size/type validation, scanning | CDN for approved public assets, media processing, rendition/transcription. |
| Instagram/Facebook | Client grants native business asset access; authorized publisher works natively and enters live URL | Approved OAuth integration, supported content types and account types. API scopes, review, quotas, platform policy and revocation must be confirmed. |
| LinkedIn | Native organization publishing and export | Official Posts API with eligible org roles/scopes and vetted Community Management access; version lifecycle and access restrictions apply. |
| Other channels (YouTube, TikTok, X etc.) | Only channels explicitly contracted and supported manually | Evaluate each separately; don't promise parity across networks. |
| Paid media | Client-owned platform ad accounts; external Ads Manager; recorded budget approval and reported spend | Authorized Ads API; separate paid permission, budget limits and reconciliation. |
| Analytics | Source exports/manual validated import with period/provider metadata | Read-only approved API sync, rate limits, retry/backfill, schema changes. |
| Invoicing/e-sign | Link documents from approved external provider, manual verified status/reference | Hosted checkout and signed webhooks; verify payment status server-side, no card storage. |
| Support | Email plus assigned support case | In-app ticketing or integration if volume warrants it. |

Evidence: [Meta Instagram Business Asset Management](https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/instagram-accounts) documents separate task access. [Meta's Instagram API collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api?entity=request-23987686-e2cfad80-45dd-4111-9ac4-9ae96b9d7ed0) describes account and publishing restrictions for the specified login method. [LinkedIn Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-04) documents permissions and versioning; [Community Management review](https://learn.microsoft.com/en-us/linkedin/marketing/community-management-app-review?view=li-lms-2026-07) describes access review. These are capabilities conditional on access, not a guarantee Buzz Lift will receive approval. Validate live policies and requirements at implementation.

### Reporting definitions

Agree targets and definitions at strategy signoff: delivered vs planned posts, on-time publication, reach, impressions, engagements, engagement rate (explicit denominator and source), clicks, conversions (attribution window/model), organic vs paid, ad spend, CPA (spend divided by attributed conversions when nonzero), ROAS (attributed revenue divided by spend when nonzero). Mark missing, delayed and estimated data; don't add unique reach across networks as if deduplicated. Distinguish relative change from percentage-point change. Compare periods of equal duration where appropriate, and expose filters/time zone and data freshness. Use consistent campaign tags per [Google Analytics UTM guidance](https://support.google.com/analytics/answer/10917952). Do not equate clicks with sales or claim causal lift without suitable evidence.

Internal operational KPIs: inquiry-to-qualified rate, lead response time, proposal win rate, time to onboard, first-pass content approval rate, approval turnaround, on-time delivery, publish failure rate, client retention, and outstanding invoices. Define denominators and exclude or label cancelled work.

## 9. Security, privacy and accessibility

- **Identity/access:** managed authentication or securely implemented password hashing, verification, MFA for admins/publishers, secure session cookies, CSRF protection where applicable, rate limiting, reset and invite expiry, no shared logins; revoke sessions on membership suspension. Every API route, file access, export and job executes tenant/brand authorization.
- **Content/file safety:** private uploads, allowlisted formats, file size caps, scan and quarantine, safe random storage paths, safe preview, signed URLs; avoid executing user uploads. Server-side input validation, parameterized queries, safe template rendering, XSS protections, dependency scanning and secrets management.
- **Integrations:** OAuth scopes restricted to contracted channels, encrypt credential material in a secret store, track expiry/revocation, never request raw social credentials. Authenticate webhook signatures, reject replay, use idempotency, reconcile provider state. Client remains account owner; disable access at exit.
- **Audit and availability:** append-only audit trail for role changes, published versions, approvals, financial records, export and deletion; separate logs, redact PII and tokens. Encrypt in transit and at rest, encrypted backups and tested restoration. Monitor job queues, errors, storage growth and alerts. Establish incident contacts and access-review cadence.
- **Privacy:** document data inventory, purpose, access, processor relationships and retention. Minimize lead data and audience exports; consent/preferences distinct from service delivery. Publish notices, offer correction/deletion/request channel and document processor agreements, jurisdiction, cross-border storage, retention and incident plan. India's [Digital Personal Data Protection Act 2023](https://www.indiacode.nic.in/indiacode/handle/123456789/22037?view_type=browse) and [2025 Rules notification](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) require jurisdiction- and commencement-specific analysis. The notifications have staged effective dates; verify applicable duties, including [commencement of Act provisions](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf), before launch with qualified counsel. For overseas clients evaluate any applicable local obligations separately. Do not use client assets in public case studies without authorization.
- **Accessibility:** target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Keyboard-operable controls and calendar/list alternative; logical headings, labels and error association; readable contrast and visible focus; responsive reflow; avoid color-only statuses; announce upload/save/approval feedback with accessible semantics; caption videos, alt text meaningful images, accessible reports. Manual keyboard/screen reader checks in addition to automated testing.
- **Security verification reference:** [OWASP ASVS](https://devguide.owasp.org/en/03-requirements/05-asvs/), [access control](https://top10proactive.owasp.org/the-top-10/c1-accesscontrol/), [file handling](https://github.com/OWASP/ASVS/blob/master/5.0/en/0x14-V5-File-Handling.md). Use these as testable requirements, not as a claim of certification.

## 10. Testing and acceptance criteria

| Test area | Must pass before launch |
|---|---|
| Public conversion | Inquiry creates exactly one assigned lead; form errors accessible; spam and duplicate handling; confirmation and email failure observed; proof only from approved case studies. |
| Identity and authorization | Invite correct org/brand; expired/revoked invite fails; viewer cannot edit; designer cannot access unrelated client or invoice; client cannot read internal comments/asset URLs; removed user and stale session denied. |
| Onboarding | Missing required inputs block readiness; unsafe upload quarantined; no social passwords collected; brand owner can see required checklist. |
| Revision and approval | Internal review required before client visibility; nonapprover rejected; approve v1 then edit v2 clears valid publish authority; parallel review changes produce consistent result; decision history retained. |
| Scheduling/publishing | Time-zone and DST handling; multiple platforms separate jobs; stale/revoked approval blocks dispatch; duplicate click/job retry does not duplicate post; unknown external outcome investigated, not retried blindly; manual success requires evidence. |
| Notifications | Correct recipient, tenant and deep link; duplicate event suppressed; overdue approval escalates; email delivery failure does not lose workflow data; notification preferences honored. |
| Data/reporting | Metric source and definitions visible; duplicate import handled; zeros/missing values distinct; aggregation respects granularity; report draft invisible until release; corrected report supersedes safely. |
| Billing | Invoice association and currencies correct; duplicate webhook no duplicate payment; finance-only data protected; refund/void documented. |
| Offboarding | Future jobs cancelled; relevant access revoked, exports validated, retention policy applied; no cross-tenant leakage through archived links. |
| Performance/reliability | Typical mobile public pages usable; dashboard pagination; load test large calendars/uploads; worker restart recovery; backups restore to tested environment. |
| Accessibility | Keyboard-only navigation and sign-off, screen reader for forms/status, contrast, zoom/reflow and mobile touch checks. |
| Security | OWASP-based authorization negative tests, file tests, injection/CSRF/XSS controls, rate limit, dependency and secrets checks, audit review and incident drill. |

Use unit tests for state transitions/permission functions; integration tests with test DB and storage; end-to-end browser tests for prospect→lead→brand→review→manual post→report→exit; mocked provider failure and signed webhook fixtures; staging with nonproduction accounts. Do not publish to real client profiles in tests. Obtain UAT from a prospect, salesperson, client approver, creator, publisher, finance and admin.

## 11. MVP vs later release plan

| Priority | Scope and exit condition |
|---|---|
| P0 foundation | Public responsive site, services, real evidence/case studies, inquiry/CRM, authentication, RBAC, brand isolation, invitations, audit, backup, privacy/accessibility. Prospect can submit and sales can qualify safely. |
| P0 client delivery | Proposal reference, client workspace, onboarding checklist/brand kit, campaign/tasks/calendar, asset upload, content revisions, internal and required client approval, manual publish evidence, report upload/release, action notifications; end-to-end UAT passes. |
| P0 admin and lifecycle | Owner overview, users/memberships, lead/client/campaign filters, assignment/overdue queues, access revocation, offboarding/export, basic support and finance status; staff can run work without informal spreadsheet-only approvals. |
| P1 operational refinement | Template briefs, user preferences, change-order workflow, richer campaign metrics imports, capacity controls, email delivery monitoring, renewal reminders, multi-client brand management and CMS editorial workflow. |
| P2 automation | Supported API publishing, platform analytics sync, integration health, scheduling job controls, payment/invoice webhooks, multi-stage approval, collaboration and notification digest. Launch per network only after approval and reliability testing. |
| P3 expansion | Paid media console, influencer contracting/rights, community inbox/listening, advanced attribution, approved AI drafting or insights with human review, external review links with secure identity and expiry, multi-agency SaaS only after proven demand. |

Recommended initial build order: (1) domain model and auth/RBAC; (2) public pages and inquiry/CRM; (3) client onboarding and brand boundaries; (4) campaign/calendar/creative/version/approval; (5) manual publication and reporting; (6) admin exceptions, billing status and offboarding; (7) security, accessibility, UAT and deploy. Security and testing happen throughout, not only at the end.

**Not MVP:** auto-publishing to every network, programmatic ad buying, full social inbox, full accounting, unrestricted public registration, creator marketplace, proprietary social analytics engine. Native tools/external services can bridge those needs. Do not prebuild a massive CRM or a complete workflow engine before validating users.

## 12. Assumptions and open decisions

These are proposed defaults, not facts about Buzz Lift:

| Decision | Suggested baseline / question to resolve |
|---|---|
| Market and positioning | India-first service business? Define vertical, customer size and international scope. |
| Packages | Custom proposal initially; decide retainers vs fixed packages and whether prices are public. |
| Platform scope | Start with one or two channels actually offered, not all. Which of Instagram, Facebook, LinkedIn? |
| Organic vs paid | Initially organic content + manual reporting; is paid media an MVP service or a distinct package? |
| Brand ownership | One client org can own multiple brands; confirm whether staff may work across brands. |
| Approval | One nominated client approver plus internal QA. How many revision rounds and what is approval SLA? Legal review for regulated brands? |
| Schedule policy | Explicit dates/time zone. Which timing-only edits can be rescheduled without renewed client approval? |
| Contract and billing | External contract and invoice tool; decide currency, taxes, deposit/payment gate, cancellation/late-payment rules. |
| Account access | Client-owned profiles with native delegated access. No passwords, no implied transfer of ownership. |
| Assets and IP | Who owns creative outputs, source files, raw footage and licenses? What may appear in portfolio? |
| Community | Is DMs/comments management included; hours, escalation and crisis policy? |
| Contractors | Are freelance creators part of initial model? Time-limited project accounts or external coordination? |
| Reports | Monthly baseline; choose KPIs and source of truth, attribution definition and approval owner. |
| Admin | Who can assign roles, approve external releases, access billing, pause jobs or authorize support elevation? |
| Privacy | Confirm jurisdictions, legal/processor roles, hosting regions, retention and deletion schedules with counsel. |
| Tech | What's existing stack/budget? Proposed relational DB, app backend, email provider and private object store are choices not mandates. |
| Success criteria | What counts as a successful early deployment: first client onboarded, approved batch shipped, timely report, low manual duplication? |

### Next step

Validate the operating model with the founder, an account manager, a creative, a publishing operator and one representative client. Map the first real engagement using the proposed lifecycle, then convert approved priorities into user stories, wireframes, API contracts and migrations. A working prototype should demonstrate the complete narrow path (inquiry → contracted client → brand → content version → approval → manual live post → report → exit) before adding automation.

### Source and limitations note

Public websites establish marketing surfaces and advertised services, not internal administrative implementation. Vendor help pages document their own product capabilities and may describe features that require specific subscriptions. Technical documentation is versioned; verify access and API policies when building. This report is a new direct-web research pass, not a restarted session in the dedicated Deep Research tool. The workflow, schema, permissions, MVP boundaries and security defaults are recommendations to validate, not claimed observations of a private Buzz Lift system. Sources are linked inline throughout.
