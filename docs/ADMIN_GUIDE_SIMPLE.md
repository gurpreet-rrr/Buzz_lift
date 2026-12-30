# Buzz Lift for beginners

Buzz Lift is where we plan social media work. Think of it as a shared board. One person asks for help. Someone makes a post. Two people check it. Then someone puts it online and writes down what happened.

## Start with the practice board

Open [Practice Studio](http://127.0.0.1:3031/studio). Everything on this board is made up. You can change it freely. If the practice server is stopped, run `node demo.mjs` in the Buzz Lift folder. Restarting the practice server gives you a fresh board.

All four practice accounts use the password `BuzzLiftPractice2026!`.

| Person | How to sign in | What they do |
|---|---|---|
| Admin | `admin@buzz-demo.test` | Looks after leads, assigns work, checks drafts, shares reports and closes finished projects |
| Creator | `creator@buzz-demo.test` | Makes and edits posts, completes tasks, records schedules and results |
| Client reviewer | `reviewer@buzz-demo.test` | Checks posts for Paper Kite Bakery and says yes or asks for a change |
| Second client reviewer | `other-reviewer@buzz-demo.test` | Sees Quiet Harbor Books only. Use this login to check that they cannot see the bakery's work. |

The practice board uses port **3031**. The main app uses port **3030** and has its own database. Practice changes do not go into it. Use a second browser profile or a private window to keep two practice roles open at the same time.

## Try it as an admin

1. **Find a new request.** Sign in as admin. Open **Inquiries** and choose **Moss Street Cafe**. Assign an inquiry owner, set a follow-up date, and add an agency note. Change the stage to **Contacted** once you've pretended to say hello. Change it to **Qualified** if the request fits.
2. **Make a place for the work.** Once a request is qualified, **Mark won & create client project** makes a project. In real work, get the client's agreement before doing this. For practice, we already made **Paper Kite Bakery** for you.
3. **Give someone a job.** Open **Projects → Paper Kite Bakery → First week launch**. Open **Add task or draft**. Give the job a name, choose the creator, and set a due date. The creator can see the task and its notice.
4. **Check a draft.** Open **Approvals** and choose **Opening day carousel**. Read the caption and check the image. Use **Add internal note** for agency feedback. Choose a reviewer and deadline when you approve it for client review. If it needs work, select **Request changes** and give the creator a reason.
5. **Let the client check it.** Sign in as the client reviewer. Open the post or choose **Meet the bakery team**, which is already waiting. Try approving it or asking for a change. If the creator edits the post, the new version goes back through review. The old approval stays in the history.
6. **Put it on the calendar.** Sign in as admin or creator. Choose an approved post such as **First week reminder**. Choose **Schedule locally** and pick a date and time. Studio saves the plan. For a real post, a person publishes it separately using the client's social account. In practice, just choose **Record published** and enter a made-up reference, or choose **Record failure** to try a retry.
7. **Show what happened.** Open a published post and add a **manual metric**. That means a number you type in, such as how many people viewed the post. In the campaign's **Shared reports** area, the admin can share those numbers with the client. The demo has **120 sample views** to show how this looks.
8. **Close the project when the work is done.** Try archiving Paper Kite Bakery before finishing its tasks and resolving its scheduled post. Studio should stop you. Finish the tasks and resolve the post first. If something is queued on a real social account, cancel it there before recording the cancellation in Studio.

## What we offer

I checked the homepage against sections 1, 8, 11 and 12 of the [research blueprint](Buzz_Lift_Fresh_Research_Blueprint.md).

| Service | In simple words | What Studio helps us do |
|---|---|---|
| Social strategy | Decide who we want to reach, what to say and where to post | Save the client's goals, brand guidance and a campaign brief |
| Content creation | Make captions, image ideas, carousels and short video ideas | Give someone a draft, keep versions and let people review it |
| Social management | Make a calendar and help get posts out | Plan dates, collect approvals and record when a person posts. Agree separately on who answers comments and messages. |
| Paid social, when included in the proposal | Plan ads that use money from the client's own ad account | Discuss it in an inquiry and record the work plan. The client approves the budget and creative before launch. The ad spend and launch happen outside Studio. |
| Reporting | Show the client what happened | Type in verified numbers and share a report. Sample numbers belong only on the practice board. |

## What still needs work

- Quotes, signed agreements, invoices and payments still need their own process. The practice flow uses fictional examples for those steps. See the [flowchart](BUZZ_LIFT_FLOWCHART.html).
- Studio does not post to social accounts, buy ads or pull in numbers automatically.
- Finer brand permissions, private media, email delivery, formal handover and export still need work.
- The public inquiry form works in both server modes. The visitor assistant runs in Gemini mode on the main site.
- Exact prices, which channels we sell, who signs contracts and who approves ad spend are business decisions. The blueprint lists these as things to agree before launch.
