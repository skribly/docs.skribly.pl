# How apps connect

> Which Skribly app talks to which, over what, and with which credentials - and how to connect your own service to Skribly Tracker.

Apps never import each other. They talk over HTTP, and the shapes of what they send are defined once in `@skribly/core`.

## The connections

| From | To | Over | Credentials |
| --- | --- | --- | --- |
| Skribly Agent | Skribly Tracker | REST API v1 | A read-write [personal access token](/tracker/tokens/), stored encrypted with the system keychain |
| Skribly Agent | Jira, Redmine, GitHub, GitLab, Linear | Each tracker's own API | That tracker's token, stored the same way |
| Skribly Agent | agent sessions | Environment variables | `SKRIBLY_TRACKER_URL`, `SKRIBLY_TRACKER_TOKEN` and the variables agent-skills expects for other trackers |
| Skribly Agent | agent-skills | `git clone`, `skills.json`, the agent-skills CLI | None for a repository you can read |
| agent-skills | the project | `.skribly/project.json` in the schema of `@skribly/core`, and `.skribly/lessons.md` | None |
| agent-skills | Skribly Tracker and five other trackers | REST APIs, read-only unless you post a comment | Environment or `~/.config/agent-skills/credentials.env` |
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
7. Each change makes the Tracker send `comment.created` and `issue.updated` webhooks to any service that listens.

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

4. To react to changes, [add a webhook](/tracker/webhooks/#add-a-webhook) for your service's URL and keep its secret as `WEBHOOK_SECRET`.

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

</Steps>

Without `@skribly/core`, any language works: see the verification snippets in [Webhooks and signing](/tracker/webhooks/#check-a-delivery).

## Planned

- **Scoped app tokens.** Short-lived tokens for apps and agents, limited to chosen projects and actions. Skribly ID can issue them, in the scope format of [`@skribly/core`](/core/#identity-and-scopes); Skribly Agent still uses a personal token.
- **One event stream.** The Tracker's webhooks send the shared envelope; one stream for every app is planned. See [Events](/core/events/#the-shared-event-envelope).
- **One MCP address for every app.** The Tracker serves its own tools for MCP clients at `/mcp` today; see [MCP tools](/tracker/rest-api/#mcp-tools). Reaching them through [the MCP gateway](/core/mcp-gateway/) comes with the next release.
- **agent-skills on `@skribly/core`.** Skribly Agent's Skribly Tracker client is built on `createTrackerClient` from `@skribly/core/client`. agent-skills talks to the Tracker with its own client that follows the same API; moving it onto the shared package is planned.

See [Ecosystem architecture](/overview/architecture/#planned-building-blocks) for the whole list.

## Read next

- [Contracts and the Tracker client](/core/contracts/)
- [Events](/core/events/)
- [Core packages](/core/)
