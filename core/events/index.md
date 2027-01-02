# Events

> The events Skribly Tracker sends as signed webhooks, the shared CloudEvents envelope and event catalogue of @skribly/core, Standard Webhooks signing, and the older 0.2.0 deliveries.

## Today: Tracker webhook deliveries

Skribly Tracker sends four events as [signed webhooks](/tracker/webhooks/): `issue.created`, `issue.updated`, `issue.deleted` and `comment.created`. Each body is an event of the [catalogue](#event-catalogue) in the [shared envelope](#the-shared-event-envelope), signed by [Standard Webhooks](#standard-webhooks). Its `data` holds ids and closed values only. A test delivery has the type `webhook.ping`, which is not in the catalogue. A receiver step by step: [How apps connect](/core/connecting/#connect-your-own-service).

## The 0.2.0 deliveries

Before Standard Webhooks the Tracker sent another body, with the whole issue in it. It no longer sends that body. `@skribly/core` keeps its schema, `WebhookDeliverySchema`, a union keyed by `event`, for a receiver that still reads an older Tracker:

```ts
type WebhookDelivery =
  | { id: string; event: 'issue.created'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.updated'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.deleted'; sent_at: string; data: { issue: { key: string; title: string }; actor: string | null } }
  | { id: string; event: 'comment.created'; sent_at: string; data: { issue: Issue; comment: { id: number; author: string | null; body: string } } }
```

`id` is a UUID per delivery and `sent_at` an ISO 8601 timestamp with an offset.

### Building and verifying them

```ts

const { body, headers } = buildWebhookRequest({ event: 'issue.updated', data: { issue }, secret, timeZone: 'Europe/Warsaw' })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
}
```

| Export | What it does |
| --- | --- |
| `buildWebhookRequest` | The body, byte for byte as that Tracker encoded it, and the headers: `X-Skribly-Event`, `X-Skribly-Signature` |
| `signWebhookBody` | `sha256=<hex HMAC-SHA256 of the raw body>` |
| `verifyWebhookSignature`, `verifyWebhookRequest` | Constant-time check of a body against a signature or a request's headers |
| `webhookEventOf` | The event name from `X-Skribly-Event`, or from the name that header had before |
| `parseWebhookBody` | Parses and validates a delivery |
| `WEBHOOK_DELIVERY_POLICY` | 3 tries, a 10 and 60 second backoff, and a 5 second timeout; the Tracker still delivers by it |

Verify against the raw body, never a re-serialised object. Queueing the deliveries belongs to the app that sends them. Both headers are deprecated; the Tracker still sends them beside the Standard Webhooks headers, over the new body.

## The shared event envelope

`@skribly/core` defines one envelope for every event in the ecosystem, in the [CloudEvents 1.0](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md) format. It holds two sets of types: the eight of 0.2.0, named `<app>.<noun>.<verb>`, and the [catalogue](#event-catalogue) of 0.3.0 with short types such as `issue.created`. New code uses the catalogue.

:::note[Status]
Skribly Tracker sends four types of the catalogue as webhooks. Skribly Agent does not send events yet: with **Report agent sessions to Skribly Tracker** on in a project, it reports its sessions to the Tracker through the REST API ([Agent sessions](/tracker/mission-control/)). agent-skills can print the `skills.task.completed` event of a task with `agent-skills tasks event <id>`; it sends nothing itself.
:::

```ts

const event = createEvent({
  type: 'agent.session.finished',
  source: 'https://agent.example.com',
  subject: 'session-42',
  data: { sessionId: 'session-42', outcome: 'completed', durationSeconds: 310, finishedAt: new Date().toISOString() }
})
```

Every event has `specversion`, `id`, `source`, `type`, `time`, an optional `subject` and `data`. `createEvent` knows the eight types of 0.2.0. It fills in the id and an ISO 8601 time with an offset, and checks the data:

| Type | Data |
| --- | --- |
| `tracker.issue.created`, `tracker.issue.updated` | `{ issue }`, as in the 0.2.0 deliveries |
| `tracker.issue.deleted` | `{ issue: { key, title }, actor }` |
| `tracker.comment.created` | `{ issue, comment }` |
| `agent.session.started` | `sessionId`, `startedAt`, and optionally `projectId`, `issueKey`, `model` and `userId` |
| `agent.session.finished` | `sessionId`, `outcome` (`completed`, `failed` or `cancelled`), `durationSeconds`, `finishedAt`, and optionally `projectId`, `issueKey` and `summary` |
| `skills.task.completed` | `taskId`, `skill`, `outcome` (`success`, `failure` or `skipped`), and optionally `projectId`, `issueKey`, `summary` and `durationSeconds` |
| `time.entry.created` | `{ entry }` with `minutes`, `activity`, `date` and the issue key |

`eventFromWebhookDelivery` lifts a 0.2.0 delivery into an envelope, and `CloudEventSchema` reads any envelope, including types this package does not know yet.

### Event catalogue

Beside the eight types above, the catalogue (`EVENT_CATALOGUE`) holds the short types of the products, each with a payload schema and a JSON Schema `$id`. The `agent` and `skills` types are in both sets, with the same data:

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

`createCatalogueEvent` sets `source` to `/skribly/<product>`, `datacontenttype` to `application/json` and `dataschema` to the payload's `$id`. The extension attributes are `actor`, `actortype` (`user`, `agent` or `app`), `orgid`, `correlationid`, and `traceparent` and `tracestate` for W3C Trace Context. `parseCatalogueEvent` checks a catalogue type against its payload and a type of 0.2.0 against its 0.2.0 data, and reads any other type as a generic CloudEvent.

| Product | Types | Stability |
| --- | --- | --- |
| `tracker` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created`, `project.*`, `status.*`, `label.*`, `time_entry.*`, `agent_session.started`, `agent_session.activity`, `agent_session.finished`; `work_limit.crossed` in the development line after 0.3.0 | Stable |
| `agent` | `agent.session.started`, `agent.session.finished` | Stable |
| `skills` | `skills.task.completed` | Stable |
| `id` | `user.created`, `user.deleted`, `org.created`, `org.member.added`, `org.member.removed`, `installation.created`, `installation.revoked`, `token.revoked` | Experimental |
| `newsletter` | `subscriber.confirmed`, `subscriber.unsubscribed` | Experimental |
| `extension` | `audit.report.created` | Experimental |
| `assistant` | `question.submitted` | Experimental |
| `hub` | `export.requested`, `export.completed` | Experimental |
| `community` | `community.member.verified`, `community.thread.escalated` | Experimental |

Payloads carry ids, keys and closed values, never a name, an e-mail address, a text a person wrote or a secret; a subscriber reads the rest through the API with its own scopes. The one free text is the optional `summary` of `agent.session.finished` and `skills.task.completed`, so a sender keeps private data out of it. A field the payload schema does not name is dropped. Experimental types may change in a 0.x minor. The fields of each type: [Event catalogue](/core/reference/events/).

### Any validation library

`createEventRegistry` maps event types to payload schemas of any library that implements [Standard Schema](https://standardschema.dev/) (Zod, Valibot, ArkType or a hand-written object), so a receiver is not tied to Zod:

```ts

const registry = createEventRegistry({ 'build.finished': BuildFinishedSchema }, { unknownTypes: 'accept' })
const result = await registry.safeParse(JSON.parse(rawBody))
```

An unregistered type is read as a generic CloudEvent (`registered: false`) unless `unknownTypes` is `'reject'`.

### Sending an event with the 0.2.0 signature

`buildEventRequest` and `parseAnyWebhookBody` know the eight types of the first table only:

```ts

const { body, headers } = buildEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const event = parseAnyWebhookBody(rawBody, 'https://tracker.example.com')
}
```

The body is sent as `application/cloudevents+json` and signed with the same `X-Skribly-Signature` as the 0.2.0 deliveries. `parseAnyWebhookBody` reads such a body and a 0.2.0 delivery, and always returns an envelope. It throws on every other type, `issue.created` included, so it cannot read what the Tracker sends today: use `parseCatalogueEventJson` for that. New senders use `buildStandardEventRequest` (see [Standard Webhooks](#standard-webhooks)).

## Standard Webhooks

New senders sign by [Standard Webhooks](https://www.standardwebhooks.com/) v1 with a CloudEvents body. The code runs on Web Crypto, so it works in Node, browsers, workers and React Native; import it from `@skribly/core/webhooks/standard` in browser code:

```ts

const secret = generateWebhookSecret() // whsec_ and 32 random bytes, stored per endpoint
const { body, headers } = await buildStandardEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

const replayGuard = createMemoryReplayGuard() // one for the whole process, not one per request
const result = await verifyStandardWebhook(rawBody, request.headers, secret, { replayGuard })
if (result.ok) {
  // result.id is the CloudEvents id: use it as the idempotency key
}
```

- The headers are `webhook-id` (the CloudEvents `id`), `webhook-timestamp` (seconds) and `webhook-signature`, a space-delimited list of `v1,<base64 HMAC-SHA256 of id.timestamp.body>`.
- A secret is the base64 of 24 to 64 bytes, with or without the `whsec_` prefix. The functions throw a `RangeError` for any other.
- A refused request answers `ok: false` with a `reason`: `missing_headers`, `invalid_headers`, `timestamp_too_old`, `timestamp_too_new`, `no_matching_signature`, `replayed` or `invalid_payload`.
- To rotate a secret, sign with several secrets; a receiver passes all its current secrets and accepts any match.
- A timestamp more than five minutes off is refused, and a replay guard refuses the same delivery twice inside that window. `createMemoryReplayGuard` covers one process; an app with several instances needs a guard on a shared store. A sender's retry keeps its `webhook-id` and gets a new timestamp, so it passes: use the id to act on an event once.
- `STANDARD_WEBHOOK_RETRY_POLICY`: ten attempts, exponential from 5 seconds, capped at 8 hours, about 24 hours in all, with 20 percent jitter. `standardWebhookRetryDelay(failedAttempt)` gives the seconds to wait, or `null` after the last try. The policy is for new senders; the Tracker keeps to [3 tries](/tracker/webhooks/#delivery-and-retries).
- `verifyStandardWebhookPayload` also validates the body with any Standard Schema once the signature passed, and lists the `issues` of a refused body.
- Subscription addresses: `CreateWebhookInputSchema` and `UpdateWebhookInputSchema` of `@skribly/core/contracts` refuse a `url` on a local or private host when a webhook is saved. An app with a development switch that delivers to a local receiver takes `webhookInputSchemas({ allowPrivate: true })`, the same two schemas without that one rule.
- For the move from the 0.2.0 format, `verifyStandardWebhook(..., { acceptLegacy: true })` also accepts a body signed only with `X-Skribly-Signature`. It has no timestamp and no replay protection, so it is off by default. A sender adds that header with `legacySecret`.

## Planned

- Skribly Agent sending the events of its sessions.
- One stream for every app that feeds webhooks, an inbox, activity feeds, the audit log and search. Inside Skribly Tracker the events of the catalogue already feed two of them, the webhooks and the inbox.

## Read next

- [Contracts and the Tracker client](/core/contracts/)
- [Webhooks and signing](/tracker/webhooks/)
- [How apps connect](/core/connecting/)
