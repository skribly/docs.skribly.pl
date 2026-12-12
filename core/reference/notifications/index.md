# Notifications

> The notification that a Skribly app sends to a person, with its tone, its links and its reason.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The notification that a Skribly app sends to a person, with its tone, its links and its reason.

## Notification

`https://core.skribly.pl/schemas/notifications/notification.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `recipientId` | string | yes |
| `organisationId` | string or null | no |
| `app` | string | yes |
| `tone` | one of `success`, `info`, `warning`, `error` | yes |
| `title` | string | yes |
| `body` | string | no |
| `url` | string (uri) | no |
| `eventId` | string | no |
| `createdAt` | string (date-time) | yes |
| `readAt` | string (date-time) or null | yes |
