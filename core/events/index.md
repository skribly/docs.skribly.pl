# Events

> The events Skribly apps send today as signed webhooks, how @skribly/core builds and verifies them, the shared CloudEvents envelope and event catalogue it defines, and Standard Webhooks signing.

## Today: Tracker webhook deliveries

Skribly Tracker sends four events as [signed webhooks](/tracker/webhooks/). Their payloads are defined once in `@skribly/core`, as `WebhookDeliverySchema`, a union keyed by `event`:

```ts
type WebhookDelivery =
  | { id: string; event: 'issue.created'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.updated'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.deleted'; sent_at: string; data: { issue: { key: string; title: string }; actor: string | null } }
  | { id: string; event: 'comment.created'; sent_at: string; data: { issue: Issue; comment: { id: number; author: string | null; body: string } } }
```

`id` is a UUID per delivery and `sent_at` an ISO 8601 timestamp with an offset.

## Building and verifying deliveries

```ts

const { body, headers } = buildWebhookRequest({ event: 'issue.updated', data: { issue }, secret, timeZone: 'Europe/Warsaw' })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
}
```

| Export | What it does |
| --- | --- |
| `buildWebhookRequest` | The body, byte for byte as the released Tracker encodes it, and the headers: `X-Skribly-Event`, `X-Skribly-Signature` |
| `signWebhookBody` | `sha256=<hex HMAC-SHA256 of the raw body>` |
| `verifyWebhookSignature`, `verifyWebhookRequest` | Constant-time check of a body against a signature or a request's headers |
| `webhookEventOf` | The event name from either header |
| `parseWebhookBody` | Parses and validates a delivery |
| `WEBHOOK_DELIVERY_POLICY` | 3 tries, a 10 and 60 second backoff, and a 5 second timeout |

Verify against the raw body, never a re-serialised object. Queueing the deliveries belongs to the app that sends them.

## The shared event envelope

`@skribly/core` 0.3.0 defines one envelope for every event in the ecosystem, in the [CloudEvents 1.0](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md) format, with dot-delimited types named `<app>.<noun>.<verb>`.

:::note[Status]
The envelope and the catalogue are in the shared package, but no released app sends them yet. Skribly Tracker still sends the deliveries above. agent-skills can print the `skills.task.completed` event of a task with `agent-skills tasks event <id>`; it sends nothing itself.
:::

```ts

const event = createEvent({
  type: 'agent.session.finished',
  source: 'https://agent.example.com',
  subject: 'session-42',
  data: { sessionId: 'session-42', outcome: 'completed', durationSeconds: 310, finishedAt: new Date().toISOString() }
})
```

Every event has `specversion`, `id`, `source`, `type`, `time`, an optional `subject` and `data`. `createEvent` fills in the id and an ISO 8601 time with an offset, and checks the data against the catalogue:

| Type | Data |
| --- | --- |
| `tracker.issue.created`, `tracker.issue.updated` | `{ issue }`, as in today's deliveries |
| `tracker.issue.deleted` | `{ issue: { key, title }, actor }` |
| `tracker.comment.created` | `{ issue, comment }` |
| `agent.session.started` | `sessionId`, `startedAt`, and optionally `projectId`, `issueKey`, `model` and `userId` |
| `agent.session.finished` | `sessionId`, `outcome` (`completed`, `failed` or `cancelled`), `durationSeconds`, `finishedAt`, and optionally `summary` |
| `skills.task.completed` | `taskId`, `skill`, `outcome` (`success`, `failure` or `skipped`), and optionally `summary` and `durationSeconds` |
| `time.entry.created` | `{ entry }` with `minutes`, `activity`, `date` and the issue key |

`eventFromWebhookDelivery` lifts a delivery of today's format into an envelope, and `CloudEventSchema` reads any envelope, including types this package does not know yet.

### Event catalogue

Beside the eight types above, the catalogue (`EVENT_CATALOGUE`) holds the short types of the products, each with a payload schema and a JSON Schema `$id`:

```ts

const event = createCatalogueEvent({
  type: 'issue.deleted',
  subject: 'WEB-12',
  actor: 'u1',
  actortype: 'user',
  orgid: 'o1',
  data: { issueId: '41', issueKey: 'WEB-12', projectId: '3' }
})
const received = parseCatalogueEventJson(serialiseEvent(event))
```

`createCatalogueEvent` sets `source` to `/skribly/<product>`, `datacontenttype` to `application/json` and `dataschema` to the payload's `$id`. The extension attributes are `actor`, `actortype` (`user`, `agent` or `app`), `orgid`, `correlationid`, and `traceparent` and `tracestate` for W3C Trace Context. `parseCatalogueEvent` checks a catalogue type against its payload and reads any other type as a generic CloudEvent.

| Product | Types | Stability |
| --- | --- | --- |
| `tracker` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created`, `project.*`, `status.*`, `label.*`, `time_entry.*`, `agent_session.started`, `agent_session.activity`, `agent_session.finished` | Stable |
| `agent` | `agent.session.started`, `agent.session.finished` | Stable |
| `skills` | `skills.task.completed` | Stable |
| `id` | `user.created`, `user.deleted`, `org.created`, `org.member.added`, `org.member.removed`, `installation.created`, `installation.revoked`, `token.revoked` | Experimental |
| `newsletter` | `subscriber.confirmed`, `subscriber.unsubscribed` | Experimental |
| `extension` | `audit.report.created` | Experimental |
| `assistant` | `question.submitted` | Experimental |
| `hub` | `export.requested`, `export.completed` | Experimental |
| `community` | `community.member.verified`, `community.thread.escalated` | Experimental |

Payloads carry ids, keys and closed values only, never a name, an e-mail address, a text a person wrote or a secret; a subscriber reads the rest through the API with its own scopes. Experimental types may change in a 0.x minor.

### Any validation library

`createEventRegistry` maps event types to payload schemas of any library that implements [Standard Schema](https://standardschema.dev/) (Zod, Valibot, ArkType or a hand-written object), so a receiver is not tied to Zod:

```ts

const registry = createEventRegistry({ 'build.finished': BuildFinishedSchema }, { unknownTypes: 'accept' })
const result = await registry.safeParse(JSON.parse(rawBody))
```

An unregistered type is read as a generic CloudEvent (`registered: false`) unless `unknownTypes` is `'reject'`.

### Sending an event as a webhook

```ts

const { body, headers } = buildEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const event = parseAnyWebhookBody(rawBody, 'https://tracker.example.com')
}
```

The body is sent as `application/cloudevents+json` and signed with the same `X-Skribly-Signature` as today's deliveries. `parseAnyWebhookBody` reads both formats and always returns an envelope, so a receiver built on it keeps working when an app moves to the new format. New senders use `buildStandardEventRequest` instead (see [Standard Webhooks](#standard-webhooks)).

## Standard Webhooks

New senders sign by [Standard Webhooks](https://www.standardwebhooks.com/) v1 with a CloudEvents body. The code runs on Web Crypto, so it works in Node, browsers, workers and React Native; import it from `@skribly/core/webhooks/standard` in browser code:

```ts

const secret = generateWebhookSecret() // whsec_ and 32 random bytes, stored per endpoint
const { body, headers } = await buildStandardEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

const result = await verifyStandardWebhook(rawBody, request.headers, secret, { replayGuard: createMemoryReplayGuard() })
if (result.ok) {
  // result.id is the CloudEvents id: use it as the idempotency key
}
```

- The headers are `webhook-id` (the CloudEvents `id`), `webhook-timestamp` (seconds) and `webhook-signature`, a space-delimited list of `v1,<base64 HMAC-SHA256 of id.timestamp.body>`.
- To rotate a secret, sign with several secrets; a receiver passes all its current secrets and accepts any match.
- A timestamp more than five minutes off is refused, and a replay guard refuses the same delivery twice inside that window. `createMemoryReplayGuard` covers one process; an app with several instances needs a guard on a shared store.
- `STANDARD_WEBHOOK_RETRY_POLICY`: ten attempts, exponential from 5 seconds, capped at 8 hours, about 24 hours in all, with jitter.
- `verifyStandardWebhookPayload` also validates the body with any Standard Schema once the signature passed.
- Subscription addresses: `CreateWebhookInputSchema` and `UpdateWebhookInputSchema` of `@skribly/core/contracts` refuse a `url` on a local or private host when a webhook is saved. An app with a development switch that delivers to a local receiver takes `webhookInputSchemas({ allowPrivate: true })`, the same two schemas without that one rule.
- For the move from the format above, `verifyStandardWebhook(..., { acceptLegacy: true })` also accepts a body signed only with `X-Skribly-Signature`. It has no timestamp and no replay protection, so it is off by default.

## Planned

- Apps sending the envelope: the Tracker for its issue and comment events, Skribly Agent for its sessions.
- One stream that feeds webhooks, an inbox, activity feeds, the audit log and search.

## Read next

- [Contracts and the Tracker client](/core/contracts/)
- [Webhooks and signing](/tracker/webhooks/)
- [How apps connect](/core/connecting/)
