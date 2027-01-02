# Audyt

> Wpis audytu, który każda aplikacja Skribly zapisuje dla zmiany zrobionej przez osobę, token, aplikację lub agenta.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Wpis audytu, który każda aplikacja Skribly zapisuje dla zmiany zrobionej przez osobę, token, aplikację lub agenta.

## Audit entry

`https://core.skribly.pl/schemas/audit/audit-entry.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `time` | string (date-time) | tak |
| `app` | string | tak |
| `organisationId` | string lub null | nie |
| `actor` | object | tak |
| `action` | string | tak |
| `target` | object | nie |
| `outcome` | jedna z wartości `success`, `failure` | nie |
| `reason` | string | nie |
| `changes` | object | nie |
| `requestId` | string | nie |
| `ip` | string (ipv4) lub string (ipv6) | nie |
| `userAgent` | string | nie |
| `metadata` | object | nie |
