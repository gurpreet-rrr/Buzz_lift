# Buzz Lift

A loopback-only agency workspace and public website. Use the installed Node.js 24 runtime with built-in SQLite. No package installation, remote assets or analytics are needed. Gemini is optional.

## Run in PowerShell

The optional visitor assistant is **off by default**. [ASSISTANT.md](ASSISTANT.md) covers approved passages, provider selection, costs, privacy controls and release checks. No AI key or service is needed to run the site.

From this folder, replace the example address with your own. The first command is for the trusted machine operator and runs once. Enter a unique password of 12–128 characters when prompted. Input is hidden.

```powershell
node server.mjs admin owner@example.test
node server.mjs
```

Open http://127.0.0.1:3030/ for the public page or http://127.0.0.1:3030/studio for login. Keep the terminal running. Ctrl+C stops the app. Opening index.html directly bypasses the server. JavaScript is required to submit forms.

To run the optional visitor assistant on the same main port, stop the regular app and run `node gemini-local.mjs` instead. On first run, paste the Gemini key at the hidden prompt. It is saved as DPAPI-protected data under your Windows LocalAppData folder and is unlocked on later starts. This mode uses the existing `buzz.sqlite` file and port 3030. Keep the Google project on Free Tier with billing disabled. Never run `server.mjs` and `gemini-local.mjs` at the same time.

The server creates missing tables in buzz.sqlite in the working directory. This database contains private records and uploads in plain SQLite. Protect the folder with OS permissions. This project is in OneDrive, so check synchronization and backup policies before entering any real information. Use synthetic records for evaluation. For backups, stop the process first and copy the entire database to approved protected storage. Do not serve the folder with a static file server.

## Walk through the workflow

For a short introduction and a safe manual test, open the [plain-English admin guide](docs/ADMIN_GUIDE_SIMPLE.md). Start the prefilled Practice Studio on port 3031 with `node demo.mjs`. It uses a separate in-memory database and its own session cookie.

For the authenticated agency overview, lead and project search, deadline management, review queues and prioritized feature proposals, see [ADMIN.md](ADMIN.md). Restart the local server to enable the new admin task date action.

Studio opens on Overview. The counts, review queue and calendar come from the signed-in account's visible work. Select a row to open the corresponding post or task under Projects. Inquiries and Activity are available to admins. Other members see Notifications. Use the navigation buttons to change views without reloading unsaved forms.

1. Send an inquiry from the public form and keep the displayed reference. If the response is lost, retry the same details in the same tab to get the same receipt. The admin can search for that reference in Inquiries, review the goals and move the lead to contacted, qualified or lost. Qualify before marking won. Provide a project name on conversion. The lead retains its stage history and links to one new project and its organization.
2. Open the project and People & access. Add separate team and reviewer email addresses. Verify the intended identity before granting access. Existing accounts gain the selected role immediately. For each new pending account, use a second local terminal in this directory and run the following command with that person's address. The trusted local operator must supervise activation. There is no email delivery or self-registration.

```powershell
node server.mjs activate writer@example.test
node server.mjs activate reviewer@example.test
```

3. Use separate browser profiles or sign out between roles. The reviewer can supply goals, brand guidelines and brand images. All project members share the profile, brief and asset library. Upload simple PNG or JPEG names up to 2 MiB. Only download trusted files. The server checks filename and boundary signatures and forces attachment downloads. It does not decode or scan files.
4. Admin or assigned team members plan campaigns. Admin assigns tasks and drafts to team members. Team members can self-assign new work and act on their own items. Admin sees all assignments. Reassign work before removing or changing a team member's role.
5. Under Content calendar, open the post and its version. Add comments, submit a draft for internal review, and have the admin approve it for client review. The client reviewer can comment and approve or request changes. Comments on shared versions are visible to the client. Use a new version to address changes. Every revision restarts review and cancels any local schedule. Published posts are frozen.
6. Staff enter the date and a 24-hour time with a zone, such as `14:00 IST` or `14:00 +05:30`. The server checks the format only. It does not resolve time zones or run a scheduler. Publish manually outside the app and record a reference or failure. A failure can be rescheduled. Enter dated, nonnegative whole-number metric observations after publication. Admin shares a report with a snapshot of the campaign observations at that point. No social APIs, background posting, automatic attribution or live analytics are connected.
7. Refresh for updates. Non-admin members have in-app activity notices. Admin has the latest 40 audit events. Audit metadata uses actor and target IDs and UTC timestamps. Closing a project removes member access immediately. Admin retains the archive in SQLite. The archive UI only offers asset downloads. There is no deletion or reopening UI.

## Tests

```powershell
node --test --test-isolation=none journey.test.mjs assistant.test.mjs gemini.test.mjs
node browser-check.mjs
```

The first command uses an isolated in-memory database, throwaway test identities, loopback HTTP and simulated network errors. It does not seed the working database. The second generates .browser/check.html for offline browser checks. Open it in Chrome and read the tab title for PASS or FAIL. It uses the page scripts, markup and CSS with simulated server responses at 320, 390, 768, 1024 and 1440 pixels. It checks overflow, programmatic focus, tab eligibility, labels, empty-form validity, rejected inquiries, studio rendering and a committed save followed by a failed refresh.

For hands-on verification, use Tab from the page start, Enter on Skip to content, and Tab and Shift+Tab through the links and form. Check visibility of the focus ring. Try an incomplete address and short goals. Disconnect the server before submitting, confirm the text stays in place, restart and retry. On a phone-sized viewport check portrait and landscape, touch controls and zoom. In Studio, expand summaries with Space and submit with Enter. Test a stale review in two browser profiles. Check live feedback with a screen reader before wider rollout.

## Design and motion

The public page uses normal scrolling. Large screens stack the service panels when there is enough height. CSS view timelines animate the artwork in supporting browsers. Reduced motion removes the entrance, scroll animation and stacking. Run the offline browser check with both system motion settings to compare. It checks the public page, sign-in and an admin fixture, including keyboard focus targets and navigation to the approval queue.

The original flower illustration remains in bloom.svg. The glossy flower is rendered offline by render.mjs using Node's built-in libraries. The finished lift.png is included, so no build step is needed. Restart an older server to pick up the new image route. Restarting ends in-memory sessions.

## Local limits

- Up to two global admins and one project per organization, multiple campaigns and role memberships. On a fresh instance with one owner, the trusted local operator can add one other full-access account with `node server.mjs second-admin second@example.test`. It cannot overwrite an existing account. Project access is shared for onboarding and planning. Team assignments restrict post and task access. Clients see internally approved versions and shared reports. The calendar is a date-ordered list by campaign.
- In-memory eight-hour sessions expire on restart. Passwords are salted and hashed with scrypt. Same-origin JSON writes, strict cookies, host checks, body limits and local throttling apply. The local instance shares limits of six inquiries, 15 logins and 180 POST requests per ten minutes. Sign-out is exempt so users can always end their sessions. No TLS, MFA, password reset, production rate limiting, encrypted file store or remote access is included.
- Save one form at a time. The studio warns before discarding changes in another form on submission. Failed saves keep inputs. If a save succeeds but reloading fails, refresh the page to see it. If the response is lost, check state before resubmitting. Shared profiles, post versions, review states and schedule outcomes reject stale edits. Copy any unsaved text before reloading to resolve a conflict.
- Restart the server and reload open tabs after updating. The schema adds indexes when the app next starts. Existing records and login hashes remain in place. Only admins receive membership lists. Activation requires a pending account on an open project.
- Gemini is optional and powers the public visitor assistant in Gemini mode. Only the matched public passages and topic settings reach the provider. Studio work and client data stay outside that integration. See [ASSISTANT.md](ASSISTANT.md).
