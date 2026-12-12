# Szczegóły problemu

> Dokument problemu według RFC 9457, którym każde API Skribly odpowiada na nieudane żądanie.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Dokument problemu według RFC 9457, którym każde API Skribly odpowiada na nieudane żądanie.

## Problem details (RFC 9457)

`https://core.skribly.pl/schemas/problem/problem.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `type` | string | nie |
| `title` | string | tak |
| `status` | integer | tak |
| `detail` | string | nie |
| `instance` | string | nie |
| `message` | string | nie |
| `errors` | object | nie |
