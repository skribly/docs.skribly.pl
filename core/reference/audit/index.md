# Audit

> The audit entry every Skribly app writes for a change made by a person, a token, an app or an agent.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The audit entry every Skribly app writes for a change made by a person, a token, an app or an agent.

## Audit entry

`https://core.skribly.pl/schemas/audit/audit-entry.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `time` | string (date-time) | yes |
| `app` | string | yes |
| `organisationId` | string or null | no |
| `actor` | object | yes |
| `action` | string | yes |
| `target` | object | no |
| `outcome` | one of `success`, `failure` | no |
| `reason` | string | no |
| `changes` | object | no |
| `requestId` | string | no |
| `ip` | string (ipv4) or string (ipv6) | no |
| `userAgent` | string | no |
| `metadata` | object | no |
