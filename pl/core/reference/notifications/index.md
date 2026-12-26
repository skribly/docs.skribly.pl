# Powiadomienia

> Powiadomienie, które aplikacja Skribly wysyła osobie, z tonem, linkami i powodem.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Powiadomienie, które aplikacja Skribly wysyła osobie, z tonem, linkami i powodem.

## Notification

`https://core.skribly.pl/schemas/notifications/notification.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `recipientId` | string | tak |
| `organisationId` | string lub null | nie |
| `app` | string | tak |
| `tone` | jedna z wartości `success`, `info`, `warning`, `error` | tak |
| `title` | string | tak |
| `body` | string | nie |
| `url` | string (uri) | nie |
| `eventId` | string | nie |
| `createdAt` | string (date-time) | tak |
| `readAt` | string (date-time) lub null | tak |
