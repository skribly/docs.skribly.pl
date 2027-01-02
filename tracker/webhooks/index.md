# Webhooks and signing

> Receive Skribly Tracker events as signed CloudEvents - the events, the request, Standard Webhooks signatures, replay protection, retries and secret rotation.

A webhook sends a signed `POST` to your URL when something happens to an issue. The body is a CloudEvent of the Skribly event catalogue, signed with Standard Webhooks v1. Admins add webhooks in **Administration → Webhooks** (`/settings`) or through the API.

## Events

| Event | When | `data` |
| --- | --- | --- |
| `issue.created` | An issue is created | `issueId`, `issueKey`, `projectId`, `type`, `statusId`, `statusCategory`, `priority`, `assigneeId`, `reporterId`, `parentKey` |
| `issue.updated` | Fields, the status, the assignee or the delegate change, or the issue moves to another column of the board | the fields of `issue.created`, plus `changes` and `updatedFrom` |
| `issue.deleted` | An issue is deleted | `issueId`, `issueKey`, `projectId` |
| `comment.created` | A comment is added | `issueId`, `issueKey`, `projectId`, `commentId`, `authorId` |

`data` carries ids and closed values only, never a title, a description or the text of a comment: read those through the [REST API](/tracker/rest-api/) with your own token. A webhook can listen to some events and to one project, or to everything.

## Add a webhook

<Steps>

1. Take an admin's [personal access token](/tracker/tokens/) with the `write` ability and set the API's base URL:

   ```bash
   export TRACKER=http://localhost:8100/api/v1
   export TOKEN='1|…'
   ```

2. Add the webhook with your receiver's URL, the events and, if you want, one project:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" "$TRACKER/webhooks" \
     -d '{"url": "https://example.com/hooks/skribly", "events": ["issue.updated", "comment.created"], "project": "WEB"}'
   # 201 … "secret": "whsec_…"   (shown once)
   ```

3. Store the `secret` from the response where your receiver can read it. **It is shown once.**

4. In the receiver, [check the delivery](#check-a-delivery) over the raw body and answer `2xx` within 5 seconds; do the work afterwards.

5. Change an issue in the project, for example its priority, and check that the receiver got an `issue.updated` delivery. Nothing is delivered while the worker is stopped. To check the address and the secret first, send a [test delivery](#test-delivery-and-the-delivery-log).

</Steps>

Without a `secret` in the request the Tracker makes a `whsec_` secret: `whsec_` and the base64 of 32 random bytes. Your own must be 16 to 80 characters. The secret is returned only by this request.

| Call | What it does |
| --- | --- |
| `GET /webhooks` | Lists the webhooks with their events, project, `active`, `last_status` and `last_delivered_at`, never the secret |
| `GET /webhooks/{id}` | Shows one webhook |
| `PATCH /webhooks/{id}` | Changes the fields sent: `url`, `events`, `project`, `secret` and `active` (`false` pauses it) |
| `DELETE /webhooks/{id}` | Removes a webhook |

All of them need an admin's token, and the changes also the `write` ability.

## The request

```http
POST /hooks/skribly
Content-Type: application/cloudevents+json; charset=utf-8
User-Agent: SkriblyTracker/0.1.0
webhook-id: 0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60
webhook-timestamp: 1765447200
webhook-signature: v1,<base64 HMAC-SHA256 of "<webhook-id>.<webhook-timestamp>.<raw body>">
X-Skribly-Event: issue.updated
X-Skribly-Signature: sha256=<hex HMAC-SHA256 of the raw body>

{"specversion":"1.0","id":"0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60","source":"/skribly/tracker","type":"issue.updated","time":"2026-12-11T10:00:00+01:00","subject":"DOCS-3","datacontenttype":"application/json","orgid":"…","actor":"12","actortype":"user","data":{"issueId":"3","issueKey":"DOCS-3","projectId":"1","statusId":"2","changes":["statusId"],…}}
```

| Header | Meaning |
| --- | --- |
| `webhook-id` | The event's `id`, the same on every try of a delivery; use it as your idempotency key |
| `webhook-timestamp` | The time of the try in whole seconds since the epoch; every try is signed again |
| `webhook-signature` | A space-separated list of `v1,<base64>` entries; accept the request when any entry matches |
| `X-Skribly-Event`, `X-Skribly-Signature` | The 0.2.0 headers, deprecated since train 0.5: still sent, and removed on 15 December 2027 at the earliest |

The body is the catalogue event as the change published it; `parseCatalogueEventJson` of `@skribly/core/events` parses and checks it. The 0.2.0 body (`{ id, event, sent_at, data: { issue } }`) is no longer sent.

## Delivery and retries

Deliveries are queued in the database and sent by the worker (pg-boss):

| | |
| --- | --- |
| Tries | 3 |
| Backoff | 10 seconds, then 60 seconds |
| Timeout | 5 seconds per try (`TRACKER_WEBHOOK_TIMEOUT`) |
| Tried again | Only when no answer came: a timeout, a refused connection or a host that does not resolve |
| Redirects | Never followed; a `3xx` is logged as the answer |

Any HTTP answer ends the delivery, so a `4xx` or `5xx` is logged and not sent again. Answer quickly with `2xx` and do the work afterwards. If the worker is not running, nothing is delivered.

## Test delivery and the delivery log

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/test"
# {"data":{"status_class":"2xx","error":null,"duration_ms":84}}
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/deliveries"
# {"data":[{"id":17,"event":"ping","status":200,"error":null,"duration_ms":84,"test":true,"created_at":"…"},…]}
```

`POST /webhooks/{id}/test` sends the CloudEvent `webhook.ping`, with `{"webhookId": "…"}` as its `data` and `X-Skribly-Event: ping`, signed the same way, at once and outside the queue. It answers only the class of the status (`2xx` to `5xx`, or `null` when no answer came), the error and the duration. `webhook.ping` is never sent for a real change, and a webhook cannot subscribe to it.

`GET /webhooks/{id}/deliveries` lists the last 50 tries, newest first, test deliveries included (`test: true`). `status` is `null` when no answer came, and `error` is one of:

| `error` | Meaning |
| --- | --- |
| `blocked_address` | The address points to an internal network (see below); never tried again |
| `unresolved_host` | The host name did not resolve |
| `timeout` | No answer within the timeout |
| `connection_failed` | The connection failed |

The log never holds the text of an answer, the text of a network error or the secret.

## Internal addresses are refused

A webhook never reaches an internal network:

- An address whose host is `localhost` or a loopback, private, link-local or unique-local address (`127.0.0.1`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `[::1]`, `fc00::/7`, `fe80::/10`) is refused with `422` when it is saved.
- Before every delivery the host is resolved again, and the delivery is refused with `blocked_address` when any of its addresses is internal. The connection goes only to an address that the same lookup has just checked, so a name cannot switch to an internal address in between.
- IPv6 addresses that carry an internal IPv4 address (mapped, NAT64, 6to4) count as internal.

For local development only, `TRACKER_WEBHOOK_ALLOW_PRIVATE=true` turns this rule off; the Tracker refuses to start with it when `APP_ENV` is `production`. See [Configuration](/tracker/configuration/).

## Check a delivery

With `@skribly/core` (Node, browsers and workers; `@skribly/core/webhooks/standard` imports no Node module):

```ts

const replayGuard = createMemoryReplayGuard()

export async function receive(request: Request, secret: string): Promise<Response> {
  const body = await request.text()
  const verdict = await verifyStandardWebhook(body, request.headers, secret, { replayGuard })
  if (!verdict.ok) return new Response(null, { status: 400 })
  await handle(JSON.parse(body), verdict.id)
  return new Response(null, { status: 204 })
}
```

<Steps>

1. **Read the raw body.** The signature covers the bytes on the wire; never verify a re-serialised object.

2. **Verify with core's verifier** (`verifyStandardWebhook`), which compares every signature entry in constant time.

3. **Refuse a timestamp more than 5 minutes away** from your clock, in either direction. The verifier does it before it computes a signature.

4. **Keep the `webhook-id`s you have seen for that window** and refuse a repeat. `createMemoryReplayGuard` keeps them for one process for 5 minutes; with several instances, give `replayGuard` a store they share. A genuine retry has the same id and a new timestamp, so it passes: your own idempotency by `webhook-id` decides whether to act on it again.

5. **Answer `2xx` quickly**, within the 5 seconds of a try.

</Steps>

Give the verifier the secret exactly as the Tracker answered it. A secret is read as the Standard Webhooks specification reads it: the base64 of the key, with or without the `whsec_` prefix, and the key must be 24 to 64 bytes. Any Standard Webhooks library verifies the same deliveries with the same secret.

## Rotate the secret

The Tracker keeps one secret per webhook. To change it without losing a delivery:

<Steps>

1. Make the new secret (`whsec_` and 32 random bytes in base64) and let your receiver accept both: `verifyStandardWebhook(body, headers, [oldSecret, newSecret])` matches any entry against any secret.

2. `PATCH /webhooks/{id}` with `{"secret": "<new secret>"}`. Deliveries signed from now on use the new one.

3. After the last try of the old deliveries (about 70 seconds), drop the old secret from the receiver.

</Steps>

## Deprecated: the 0.2.0 headers

`X-Skribly-Event` and `X-Skribly-Signature` (`sha256=` and the hex HMAC-SHA256 of the raw body, keyed by the UTF-8 bytes of the secret) are still sent beside the Standard Webhooks headers, so a receiver on core's `verifyWebhookRequest` keeps verifying while it moves. They are deprecated and go away on 15 December 2027 at the earliest. A secret that is not the base64 of a key of 24 to 64 bytes, with or without the `whsec_` prefix, still works and gets only the 0.2.0 headers, so rotate it to a `whsec_` secret. `verifyStandardWebhook(body, headers, secret, { acceptLegacy: true })` reads them only when no Standard Webhooks header is present, so a request cannot downgrade.

## Read next

- [API and webhook limits](/tracker/limits/)
- [REST API guide](/tracker/rest-api/)
- [Events](/core/events/)
- [Personal access tokens](/tracker/tokens/)
