# Admin workflow review

This review uses the local application, its schema and isolated tests. It does not include findings from the separate Deep Research task.

## Existing workflows

| Area | Already supported before this update |
| --- | --- |
| Intake | Public inquiry, history, contacted, qualified and lost stages, conversion of a qualified lead into one organization and project |
| Projects | Goals, brand library, membership roles, campaigns, assignment and reassignment, one-way archive |
| Delivery | Task completion, post calendar, version history, comments, internal review, separate client decision, scheduling and manual publication status |
| Reporting | Manually recorded metrics, saved report snapshots and a recent audit feed |

## Added in this update

- Overview shows new inquiries, active projects, overdue items and internal reviews. Each count opens its corresponding filtered list. The overview also shows the first four upcoming or overdue entries in each queue and up to four recent open inquiries.
- Inquiries shows a stage breakdown on Overview. Search the full list by contact, email, client or service. Open a won inquiry to jump to its project.
- Projects can be searched by project, client or campaign and filtered by active, archived or overdue status. Active project rows summarize campaigns, members, earliest open work date and overdue count.
- Deadlines combines open tasks and unpublished post dates in active projects. These are planned dates, not contractual project deadlines. Overdue means earlier than the browser's local date at the last load. Next 7 days excludes today. Scheduled or failed posts remain open until recorded as published. Reload to update counts after midnight or changes by another user.
- Select a task to complete, reassign or change its due date. Only admins can change the due date. The server checks the project, campaign, open status and previous date. The audit event identifies the actor and task. Rescheduling does not move any post.
- Approvals separates internal review, waiting for a client, and requested changes. Dates are post dates, not approval deadlines. Select an entry to open the latest version. Admins still cannot approve as a client.
- Search and filters are local to the current page. Navigation or saving resets filters. Draft fields are preserved during view switches. A successful save reloads the Studio data.

## Studio workflows

- **Inquiries** supports admin ownership, a next-contact date, missed follow-up filtering, and a change history. Agency notes and optional loss reasons are admin-only.
- **Approvals** shows the client review deadline separately from the publish date. An admin can designate an active project reviewer at release or assign one to a pending review. Designation applies to that version. Requests for changes require a reason. Agency staff can leave internal notes on their assigned posts.
- **Projects** supports a delivery date and custom milestones. Open tasks that fall after the relevant dates are visible for review. Dates remain as entered until an admin changes them.
- **Deadlines** includes the weekly workload by assignee. On a project with multiple active team members, **Bulk reassignment** previews selected tasks and posts before saving. A stale or out-of-project entry rejects the entire selection.
- **Activity** filters by project, action and UTC date. Load older entries in batches. New task reschedules include the previous and updated dates.

See the [project status report](docs/PROJECT-STATUS.md) for verification and the production decisions that remain open.
