# Webhooks and signing

> Receive Skribly Tracker events as signed JSON webhooks - the events, the payload, the headers, retries, and how to verify the HMAC-SHA256 signature.

A webhook sends a signed JSON `POST` to your URL when something happens to an issue. Admins add webhooks in **Administration → Webhooks** (`/settings`) or through the API.

## Events

| Event | When | `data` |
| --- | --- | --- |
| `issue.created` | An issue is created | `{ issue }`, the full [issue object](/tracker/rest-api/#the-issue-object) |
| `issue.updated` | Fields, the status or the assignee change, or the issue moves to another column of the board | `{ issue }` |
| `issue.deleted` | An issue is deleted | `{ issue: { key, title }, actor }` |
| `comment.created` | A comment is added | `{ issue, comment: { id, author, body } }` |

A webhook can listen to some events and to one project, or to everything.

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
   # 201 … "secret": "…"   (shown once)
   ```

3. Store the `secret` from the response where your receiver can read it. **It is shown once.**

4. In the receiver, [verify the signature](#verify-the-signature) over the raw body and answer `2xx` within 5 seconds; do the work afterwards.

5. Change an issue in the project, for example its priority, and check that the receiver got an `issue.updated` delivery. Nothing is delivered while the worker is stopped. To check the address and the secret first, send a [test delivery](#test-delivery-and-the-delivery-log).

</Steps>

Without a `secret` in the request the Tracker makes one of 40 random letters and digits; your own must be 16 to 80 characters. The secret is returned only by this request.

| Call | What it does |
| --- | --- |
| `GET /webhooks` | Lists the webhooks with their events, project, `active`, `last_status` and `last_delivered_at`, never the secret |
| `GET /webhooks/{id}` | Shows one webhook |
| `PATCH /webhooks/{id}` | Changes the fields sent: `url`, `events`, `project`, `secret` and `active` (`false` pauses it) |
| `DELETE /webhooks/{id}` | Removes a webhook |

All of them need an admin's token, and the changes also the `write` ability.

## The request

> **0.2.0 receivers:** Existing receivers that still verify `X-Skribly-Signature` continue to receive the legacy headers until train 0.6, but the request body is now always a CloudEvent (`application/cloudevents+json`) rather than the 0.2.0 `{ id, event, sent_at, data: { issue } }` payload.

```http
POST /hooks/skribly
Content-Type: application/cloudevents+json; charset=utf-8
User-Agent: SkriblyTracker/0.1.0
webhook-id: 0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60
webhook-timestamp: 1765447200
webhook-signature: v1,<base64 HMAC-SHA256 of "<webhook-id>.<webhook-timestamp>.<raw body>">
X-Skribly-Event: issue.updated
X-Skribly-Signature: sha256=<hex HMAC-SHA256 of the raw body>

{"specversion":"1.0","id":"0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60","source":"/skribly/tracker","type":"issue.updated","time":"2026-12-11T10:00:00+01:00","subject":"DOCS-3","datacontenttype":"application/json","orgid":"…","actor":"12","actortype":"user","data":{"issueId":"3","issueKey":"DOCS-3","projectId":"1","statusId":"2","changes":["statusId"]}}
```

| Header | Meaning |
| --- | --- |
| `webhook-id` | Event `id` (preserved across retries; use as your idempotency key) |
| `webhook-timestamp` | Delivery attempt timestamp in whole Unix seconds (verified within 5 minutes) |
| `webhook-signature` | Space-separated `v1,<base64>` Standard Webhooks v1 HMAC-SHA256 signatures |
| `X-Skribly-Event`, `X-Skribly-Signature` | Legacy 0.2.0 headers kept until train 0.6 |

Receivers should verify `webhook-id`, `webhook-timestamp`, and `webhook-signature` using Standard Webhooks v1 (`verifyStandardWebhook` / `verifyWebhookRequest` in `@skribly/core/webhooks`) and parse the CloudEvent body with `parseCatalogueEventJson` from `@skribly/core/events`.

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

`POST /webhooks/{id}/test` sends a signed delivery of the event `ping`, with `{"webhook_id": …}` as its `data`, at once and outside the queue. It answers only the class of the status (`2xx` to `5xx`, or `null` when no answer came), the error and the duration. `ping` is never sent for a real change, and a webhook cannot subscribe to it.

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

## Verify the signature

The signature is `sha256=` followed by the lowercase hex HMAC-SHA256 of the **raw request body**, keyed with the webhook secret. Compute it over the bytes you received, never over a re-serialised object, and compare in constant time.

### Node.js, no dependencies

```js

export function verify(rawBody, signatureHeader, secret) {
  const expected = 'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex')
  const given = String(signatureHeader ?? '')
  return given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}
```

### With `@skribly/core`

```ts

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
  if (delivery.event === 'issue.updated') console.log(delivery.data.issue.key)
}
```

`verifyWebhookRequest` reads either header pair, and `parseWebhookBody` validates the payload against the shared [contract](/core/contracts/).

### PHP

```php
$expected = 'sha256=' . hash_hmac('sha256', file_get_contents('php://input'), $secret);
$valid = hash_equals($expected, $_SERVER['HTTP_X_SKRIBLY_SIGNATURE'] ?? '');
```

### Python

```python

def verify(raw_body: bytes, signature: str, secret: str) -> bool:
    expected = "sha256=" + hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature or "")
```

## Standard Webhooks v1 and CloudEvents

Every delivery is signed with Standard Webhooks v1 (`webhook-id`, `webhook-timestamp`, `webhook-signature`) and carries a CloudEvents v1.0 JSON envelope. Legacy `X-Skribly-Signature` headers remain alongside them until train 0.6. See [Events](/core/events/) and [API and webhook limits](/tracker/limits/).

## Read next

- [API and webhook limits](/tracker/limits/)
- [REST API guide](/tracker/rest-api/)
- [Events](/core/events/)
- [Personal access tokens](/tracker/tokens/)
