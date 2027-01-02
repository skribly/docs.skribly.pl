# How apps connect

> Which Skribly app talks to which, over what, and with which credentials - and how to connect your own service to Skribly Tracker.

Apps never import each other. They talk over HTTP, and the shapes of what they send are defined once in `@skribly/core`.

## The connections

| From | To | Over | Credentials |
| --- | --- | --- | --- |
| Skribly Agent | Skribly Tracker | REST API v1: tasks, comments, status and time, and its [agent sessions](/tracker/mission-control/) when you switch their reports on | A read-write [personal access token](/tracker/tokens/), stored encrypted with the system keychain |
| Skribly Agent | Jira, Redmine, GitHub, GitLab, Linear | Each tracker's own API | That tracker's token, stored the same way |
| Skribly Agent | agent sessions | Environment variables | `SKRIBLY_TRACKER_URL`, `SKRIBLY_TRACKER_TOKEN` and the variables agent-skills expects for other trackers |
| Skribly Agent | agent-skills | `git clone`, `skills.json`, the agent-skills CLI | None for a repository you can read |
| agent-skills | the project | `.skribly/project.json` in the schema of `@skribly/core`, and `.skribly/lessons.md` | None |
| agent-skills | Skribly Tracker and five other trackers | REST APIs, read-only unless you post a comment or, for Skribly Tracker, switch on the [work record](/releases/agent-skills-0-6/) | Environment or `~/.config/agent-skills/credentials.env` |
| Skribly Tracker, Skribly Hub | [Skribly ID](/account/) | OpenID Connect sign-in | A client of each app at Skribly ID, with its own secret |
| Skribly Hub | Skribly ID | The admin API of Skribly ID: members, access and the audit list | A short-lived token of the signed-in person |
| Skribly Tracker | any service | [Signed webhooks](/tracker/webhooks/) | A per-webhook secret |
| Scripts and agents | Skribly Agent | The local control API on `127.0.0.1`, the `skribly` CLI and `skribly mcp` | A random token in `~/.skribly/control.json`, new on every start |
| Agents, through `skribly-mcp` | Skribly Tracker, Skribly ID and the newsletter | _In the next release._ [The MCP gateway](/core/mcp-gateway/) at `mcp.skribly.pl` | Your Skribly ID sign-in from [`skribly-mcp login`](/core/mcp-login/), exchanged by Skribly ID for one app at a time |

## A task from start to finish

1. You create `WEB-12` in Skribly Tracker.
2. Skribly Agent lists it under **Tasks** through `GET /issues?assignee=me&status=open`.
3. **Start with an agent** writes `.skribly/tasks/WEB-12/TASK.md` and `STATE.md`, creates a branch and starts an agent with `SKRIBLY_TRACKER_URL` and `SKRIBLY_TRACKER_TOKEN` in its environment.
4. Inside the session, the agent-skills `task` skill can refresh the task with `agent-skills tasks fetch WEB-12`, which prints only what changed.
5. The agent works, runs the checks and commits after your OK, with no AI trailers.
6. Skribly Agent posts a comment, sets the status and logs time through the API.
7. The Tracker sends a `comment.created` webhook for the comment and `issue.updated` for the status to any service that listens. Logged time sends none.

## Connect your own service

To read or change issues, use the [REST API](/tracker/rest-api/) with a token, or `@skribly/core` in Node.js and browsers.

<Steps>

1. Create a [personal access token](/tracker/tokens/) and give your service the Tracker's URL and the token:

   ```bash
   export SKRIBLY_TRACKER_URL=http://localhost:8100
   export SKRIBLY_TRACKER_TOKEN='1|…'
   ```

2. [Install `@skribly/core`](/core/#install) in the service.

3. Read your open issues:

   ```ts
   import { createTrackerClient, defineEnv, trackerClientEnvSchema } from '@skribly/core'

   const env = defineEnv(trackerClientEnvSchema)
   const tracker = createTrackerClient({ baseUrl: env.SKRIBLY_TRACKER_URL, token: env.SKRIBLY_TRACKER_TOKEN })

   for (const issue of (await tracker.mine()).data) console.log(issue.key, issue.title)
   ```

4. To react to changes, [add a webhook](/tracker/webhooks/#add-a-webhook) for your service's URL and keep its secret as `WEBHOOK_SECRET`. Leave `secret` out of the request, so the Tracker makes a Standard Webhooks one: a secret of your own that is not the base64 of 24 to 64 bytes gets only the [old headers](/core/events/#the-020-deliveries), and the code below refuses them.

5. Verify each delivery, answer at once and do the work afterwards:

   ```ts
   import { parseCatalogueEventJson } from '@skribly/core/events'
   import { createMemoryReplayGuard, verifyStandardWebhook } from '@skribly/core/webhooks/standard'

   const replayGuard = createMemoryReplayGuard()

   app.post('/hooks/skribly', async (c) => {
     const raw = await c.req.text()
     const verdict = await verifyStandardWebhook(raw, c.req.raw.headers, process.env.WEBHOOK_SECRET!, { replayGuard })
     if (!verdict.ok) return c.body(null, 401)
     const event = parseCatalogueEventJson(raw)
     queueMicrotask(() => handle(event))
     return c.body(null, 204)
   })
   ```

   A try that is sent again has the same `event.id`, so handle an id once. Ignore a type you do not know: the [test delivery](/tracker/webhooks/#test-delivery-and-the-delivery-log) has the type `webhook.ping`, and new types can come later.

</Steps>

Without `@skribly/core`, any language works. This Python example uses only the standard library. Pass it the raw body bytes and the request headers with lowercase names (`webhook-id`, `webhook-timestamp`, `webhook-signature`), and the secret exactly as the Tracker gave it to you:

```python

def verify(body: bytes, headers: dict[str, str], secret: str) -> bool:
    headers = {name.lower(): value for name, value in headers.items()}
    event_id = headers.get("webhook-id", "")
    timestamp = headers.get("webhook-timestamp", "")
    signatures = headers.get("webhook-signature", "")
    if not re.fullmatch(r"[\x21-\x2d\x2f-\x7e]{1,256}", event_id):
        return False
    if not re.fullmatch(r"[0-9]{1,15}", timestamp) or not signatures:
        return False
    if abs(int(time.time()) - int(timestamp)) > 300:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_"), validate=True)
    if not 24 <= len(key) <= 64:
        raise ValueError("The webhook secret must be the base64 of 24 to 64 bytes.")
    content = f"{event_id}.{timestamp}.".encode("ascii") + body
    expected = base64.b64encode(hmac.new(key, content, hashlib.sha256).digest())
    matched = False
    for entry in signatures.split(" "):
        matched |= hmac.compare_digest(entry.encode("utf-8"), b"v1," + expected)
    return matched
```

It checks the Standard Webhooks signature only. After it returns `True`, refuse a repeated delivery and handle each `webhook-id` once, as described in [Webhooks and signing](/tracker/webhooks/#check-a-delivery).

An app built on the server kit of `@skribly/core` can also give agents its own tools: `defineTool` of `@skribly/core/server/mcp` describes a tool with its scope, input and output, and `createApp` of `@skribly/core/server/app` serves the tools of every module at `/mcp`. It takes bearer tokens only, and a tool that changes something runs only after a confirmation.

## Planned

- **Scoped app tokens.** Short-lived tokens for apps and agents, limited to chosen projects and actions. Skribly ID can issue them, in the scope format of [`@skribly/core`](/core/#identity-and-scopes), and Skribly Tracker accepts them on part of its API; Skribly Agent still uses a personal token.
- **One event stream.** The Tracker's webhooks send the shared envelope, and the same events feed its inbox; one stream for every app is planned. See [Events](/core/events/#the-shared-event-envelope).
- **One MCP address for every app.** The Tracker serves its own tools for MCP clients at `/mcp` today; see [MCP tools](/tracker/rest-api/#mcp-tools). Reaching them through [the MCP gateway](/core/mcp-gateway/) comes with the next release.
- **agent-skills on `@skribly/core`.** Skribly Agent's Skribly Tracker client is built on `createTrackerClient` from `@skribly/core/client`. agent-skills talks to the Tracker with its own client that follows the same API; moving it onto the shared package is planned.

See [Ecosystem architecture](/overview/architecture/#planned-building-blocks) for the whole list.

## Read next

- [Contracts and the Tracker client](/core/contracts/)
- [Events](/core/events/)
- [Core packages](/core/)
