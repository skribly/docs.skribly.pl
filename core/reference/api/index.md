# API conventions

> The shared shapes of the Skribly HTTP APIs: cursor pages, filters, sorting, idempotency and rate limits.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The shared shapes of the Skribly HTTP APIs: cursor pages, filters, sorting, idempotency and rate limits.

## Cursor page query

`https://core.skribly.pl/schemas/api/cursor-page-query.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `limit` | integer | no |
| `cursor` | string | no |

## Cursor page

`https://core.skribly.pl/schemas/api/cursor-page.v1.json`

A page of a list. `next` is the cursor of the following page, null on the last page.

| Field | Type | Required |
| --- | --- | --- |
| `data` | array of any | yes |
| `next` | string or null | yes |

## Filter

`https://core.skribly.pl/schemas/api/filter.v1.json`

Parsed filter[<field>][<operator>]=<value> parameters; every condition must hold.

Type: array of object

## Idempotency key

`https://core.skribly.pl/schemas/api/idempotency-key.v1.json`

Type: string

## Idempotency record

`https://core.skribly.pl/schemas/api/idempotency-record.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `orgId` | string | yes |
| `actorId` | string | yes |
| `key` | `idempotency-key` | yes |
| `requestHash` | string | yes |
| `status` | one of `processing`, `completed` | yes |
| `responseCode` | integer or null | yes |
| `responseContentType` | string or null | yes |
| `responseBody` | string or null | yes |
| `lockedUntil` | string (date-time) or null | yes |
| `createdAt` | string (date-time) | yes |

## Rate-limit policy

`https://core.skribly.pl/schemas/api/rate-limit-policy.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `quota` | integer | yes |
| `window` | integer | no |
| `unit` | one of `requests`, `content-bytes`, `concurrent-requests` | no |

## Rate-limit state

`https://core.skribly.pl/schemas/api/rate-limit-state.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `remaining` | integer | yes |
| `reset` | integer | no |

## Sort

`https://core.skribly.pl/schemas/api/sort.v1.json`

Parsed sort=<field>,-<field> parameter; earlier keys win.

Type: array of object
