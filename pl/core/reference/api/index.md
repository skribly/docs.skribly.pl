# Konwencje API

> Wspólne kształty interfejsów HTTP Skribly: strony z kursorem, filtry, sortowanie, idempotencja i limity zapytań.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Wspólne kształty interfejsów HTTP Skribly: strony z kursorem, filtry, sortowanie, idempotencja i limity zapytań.

## Cursor page query

`https://core.skribly.pl/schemas/api/cursor-page-query.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `limit` | integer | nie |
| `cursor` | string | nie |

## Cursor page

`https://core.skribly.pl/schemas/api/cursor-page.v1.json`

A page of a list. `next` is the cursor of the following page, null on the last page.

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `data` | tablica dowolny | tak |
| `next` | string lub null | tak |

## Filter

`https://core.skribly.pl/schemas/api/filter.v1.json`

Parsed filter[<field>][<operator>]=<value> parameters; every condition must hold.

Typ: tablica object

## Idempotency key

`https://core.skribly.pl/schemas/api/idempotency-key.v1.json`

Typ: string

## Idempotency record

`https://core.skribly.pl/schemas/api/idempotency-record.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `orgId` | string | tak |
| `actorId` | string | tak |
| `key` | `idempotency-key` | tak |
| `requestHash` | string | tak |
| `status` | jedna z wartości `processing`, `completed` | tak |
| `responseCode` | integer lub null | tak |
| `responseContentType` | string lub null | tak |
| `responseBody` | string lub null | tak |
| `lockedUntil` | string (date-time) lub null | tak |
| `createdAt` | string (date-time) | tak |

## Rate-limit policy

`https://core.skribly.pl/schemas/api/rate-limit-policy.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `name` | string | tak |
| `quota` | integer | tak |
| `window` | integer | nie |
| `unit` | jedna z wartości `requests`, `content-bytes`, `concurrent-requests` | nie |

## Rate-limit state

`https://core.skribly.pl/schemas/api/rate-limit-state.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `name` | string | tak |
| `remaining` | integer | tak |
| `reset` | integer | nie |

## Sort

`https://core.skribly.pl/schemas/api/sort.v1.json`

Parsed sort=<field>,-<field> parameter; earlier keys win.

Typ: tablica object
