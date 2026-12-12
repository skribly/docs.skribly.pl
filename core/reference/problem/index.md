# Problem details

> The RFC 9457 problem document every Skribly API answers with when a request fails.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The RFC 9457 problem document every Skribly API answers with when a request fails.

## Problem details (RFC 9457)

`https://core.skribly.pl/schemas/problem/problem.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `type` | string | no |
| `title` | string | yes |
| `status` | integer | yes |
| `detail` | string | no |
| `instance` | string | no |
| `message` | string | no |
| `errors` | object | no |
