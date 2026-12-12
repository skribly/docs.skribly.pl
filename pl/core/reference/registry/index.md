# Rejestr

> Kontrakty rejestru: produkty, wpisy katalogu, manifesty aplikacji i punkty rozszerzeń, które aplikacja udostępnia innym.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Kontrakty rejestru: produkty, wpisy katalogu, manifesty aplikacji i punkty rozszerzeń, które aplikacja udostępnia innym.

## App link

`https://core.skribly.pl/schemas/registry/app-link.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `rel` | string | tak |
| `href` | string (uri) | tak |
| `title` | string | nie |

## Skribly app manifest

`https://core.skribly.pl/schemas/registry/app-manifest.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `name` | string | tak |
| `version` | string | tak |
| `description` | string | nie |
| `baseUrl` | string (uri) | tak |
| `apiUrl` | string (uri) | nie |
| `capabilities` | tablica string | nie |
| `events` | object | nie |
| `links` | tablica `app-link` | nie |
| `lifecycle` | jedna z wartości `planned`, `experimental`, `production`, `deprecated` | nie |
| `owner` | string | nie |
| `supportPeriod` | string | nie |
| `visibility` | jedna z wartości `public`, `internal`, `private` | nie |
| `mcpUrl` | string (uri) | nie |
| `openapiUrl` | string (uri) | nie |
| `extensionPoints` | `extension-points` | nie |

## Product catalogue entry

`https://core.skribly.pl/schemas/registry/catalogue-entry.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `name` | string | tak |
| `kind` | jedna z wartości `site`, `app`, `library`, `cli`, `extension`, `redirect` | tak |
| `wave` | string lub null | tak |
| `host` | string (hostname) lub null | tak |
| `lifecycle` | jedna z wartości `planned`, `experimental`, `production`, `deprecated` | tak |
| `visibility` | jedna z wartości `public`, `internal`, `private` | tak |
| `gate` | string lub null | tak |
| `enabled` | boolean | tak |
| `repository` | string lub null | tak |
| `openapiUrl` | string (uri) lub null | tak |

## Product catalogue group

`https://core.skribly.pl/schemas/registry/catalogue-group.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `kind` | jedna z wartości `site`, `app`, `library`, `cli`, `extension`, `redirect` | tak |
| `wave` | string lub null | tak |
| `products` | tablica `catalogue-entry` | tak |

## Product catalogue

`https://core.skribly.pl/schemas/registry/catalogue.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `groups` | tablica `catalogue-group` | tak |

## Command palette entry

`https://core.skribly.pl/schemas/registry/command.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `keywords` | tablica string | nie |
| `href` | string (uri) lub string | tak |
| `shortcut` | string | nie |
| `scope` | string | nie |

## Data export

`https://core.skribly.pl/schemas/registry/export.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `url` | string (uri) lub string | tak |
| `formats` | tablica jedna z wartości `jsonl`, `json`, `csv`, `ics` | tak |
| `scope` | string | nie |

## Extension points of an app

`https://core.skribly.pl/schemas/registry/extension-points.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `nav` | tablica `nav-entry` | nie |
| `command` | tablica `command` | nie |
| `widget` | tablica `widget` | nie |
| `notification.reason` | tablica `notification-reason` | nie |
| `search.provider` | tablica `search-provider` | nie |
| `export` | tablica `export` | nie |
| `webhook.event` | tablica `webhook-event` | nie |
| `integration` | tablica `integration` | nie |

## Integration with an outside system

`https://core.skribly.pl/schemas/registry/integration.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `provider` | string | tak |
| `url` | string (uri) lub string | nie |
| `scopes` | tablica string | nie |

## Navigation entry

`https://core.skribly.pl/schemas/registry/nav-entry.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `href` | string (uri) lub string | tak |
| `icon` | string | nie |
| `order` | integer | nie |
| `scope` | string | nie |

## Notification reason

`https://core.skribly.pl/schemas/registry/notification-reason.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `description` | string | nie |

## Product registry entry

`https://core.skribly.pl/schemas/registry/product.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `name` | string | tak |
| `kind` | jedna z wartości `site`, `app`, `library`, `cli`, `extension`, `redirect` | tak |
| `host` | string (hostname) lub null | tak |
| `repository` | string lub null | tak |
| `lifecycle` | jedna z wartości `planned`, `experimental`, `production`, `deprecated` | tak |
| `visibility` | jedna z wartości `public`, `internal`, `private` | tak |
| `owner` | string | tak |
| `supportPeriod` | string lub null | tak |
| `gate` | string lub null | tak |
| `wave` | string lub null | tak |
| `enabled` | boolean | tak |

## Federated search provider

`https://core.skribly.pl/schemas/registry/search-provider.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `id` | string | tak |
| `title` | string | tak |
| `url` | string (uri) lub string | tak |
| `scope` | string | nie |

## Webhook event type

`https://core.skribly.pl/schemas/registry/webhook-event.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `type` | string | tak |
| `description` | string | nie |
| `dataschema` | string (uri) | nie |
