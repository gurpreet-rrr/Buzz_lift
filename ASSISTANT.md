# Ask Buzz AI

## Run locally

Run `node gemini-local.mjs` from the project directory. It opens `buzz.sqlite` and serves the homepage and Studio on port 3030. The first run prompts for the Gemini key and saves it with Windows DPAPI. Subsequent runs unlock the saved key. **Ask Buzz AI** opens the compact panel on the homepage.

Run `node server.mjs` on port 3030 when the visitor assistant is disabled. Both launchers use the same port and database. **Talk to our team** opens the public inquiry form. It does not forward the conversation.

## How Buzz answers

- Greetings, small talk, thanks, some clarification prompts, and private-account requests are handled locally. Buzz has no access to bank accounts, private Studio records, client files, or inquiry data.
- The browser remembers the last recognized topic while the panel is open. A reply to “Tell me more” can build on that topic. The browser clears it with the transcript on **New chat** or when the panel closes.
- The server matches the question locally and sends Gemini a canonical topic, a detail flag, and approved public passages from `public-knowledge.mjs`. The raw question and conversation history stay out of the Gemini request.
- Gemini composes plain-text answers from those passages. The adapter checks the returned structure, citation IDs, and output bounds. Site links come from the local source list. The checks do not independently verify every paraphrased claim.
- If Gemini is unavailable, busy, over its request budget, or returns an invalid result, Gemini mode replies with the original approved passages for a recognized topic. Out-of-scope questions use the team handoff.

## Local API and operating limits

| Request | Behavior |
| --- | --- |
| `GET /assistant/status` | Availability and provider metadata when enabled |
| `POST /assistant` | Same-origin JSON with `question` (1–400 characters), `consent: true`, and optional `topic` containing the previous approved topic or null |
| HTTP 200 | `message` with local text, `answer` with the approved topic, source list and optional Gemini prose, or `handoff` |
| HTTP 400 / 403 / 413 / 429 / 503 | Invalid input, origin, or size, local request limit reached, or assistant disabled |

The endpoint omits browser credentials and does not persist transcripts. The local server processes questions in memory. Requests to the endpoint and status checks each have a 60-per-ten-minute instance limit. Gemini generation has a separate ten-request budget per ten minutes, at most two concurrent calls, and a twelve-second server timeout. The browser timeout is fifteen seconds. Restarting resets these counters.

The launcher uses Gemini 3.1 Flash-Lite through a fixed Google endpoint. It requests at most 520 output tokens per call and bounds the upstream response. Use an approved Gemini project. Verify provider terms, billing, privacy notices, spend limits, and access controls before offering the assistant on a public deployment.

## Verification

Run `node --test --test-isolation=none assistant.test.mjs gemini.test.mjs journey.test.mjs` and `node browser-check.mjs`. The automated suite uses mock provider responses. To check the running Gemini instance, ask “Which service do you offer?”, then “Can you explain these services little bit more?” in the same chat and verify the citations.
