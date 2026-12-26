# Registry

> The registry contracts: products, catalogue entries, app manifests and the extension points an app offers to the others.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

The registry contracts: products, catalogue entries, app manifests and the extension points an app offers to the others.

## App link

`https://core.skribly.pl/schemas/registry/app-link.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `rel` | string | yes |
| `href` | string (uri) | yes |
| `title` | string | no |

## Skribly app manifest

`https://core.skribly.pl/schemas/registry/app-manifest.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `version` | string | yes |
| `description` | string | no |
| `baseUrl` | string (uri) | yes |
| `apiUrl` | string (uri) | no |
| `capabilities` | array of string | no |
| `events` | object | no |
| `links` | array of `app-link` | no |
| `lifecycle` | one of `planned`, `experimental`, `production`, `deprecated` | no |
| `owner` | string | no |
| `supportPeriod` | string | no |
| `visibility` | one of `public`, `internal`, `private` | no |
| `mcpUrl` | string (uri) | no |
| `openapiUrl` | string (uri) | no |
| `extensionPoints` | `extension-points` | no |

## Product catalogue entry

`https://core.skribly.pl/schemas/registry/catalogue-entry.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `kind` | one of `site`, `app`, `library`, `cli`, `extension`, `redirect` | yes |
| `wave` | string or null | yes |
| `host` | string (hostname) or null | yes |
| `lifecycle` | one of `planned`, `experimental`, `production`, `deprecated` | yes |
| `visibility` | one of `public`, `internal`, `private` | yes |
| `gate` | string or null | yes |
| `enabled` | boolean | yes |
| `repository` | string or null | yes |
| `openapiUrl` | string (uri) or null | yes |

## Product catalogue group

`https://core.skribly.pl/schemas/registry/catalogue-group.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `kind` | one of `site`, `app`, `library`, `cli`, `extension`, `redirect` | yes |
| `wave` | string or null | yes |
| `products` | array of `catalogue-entry` | yes |

## Product catalogue

`https://core.skribly.pl/schemas/registry/catalogue.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `groups` | array of `catalogue-group` | yes |

## Command palette entry

`https://core.skribly.pl/schemas/registry/command.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `keywords` | array of string | no |
| `href` | string (uri) or string | yes |
| `shortcut` | string | no |
| `scope` | string | no |

## Data export

`https://core.skribly.pl/schemas/registry/export.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `url` | string (uri) or string | yes |
| `formats` | array of one of `jsonl`, `json`, `csv`, `ics` | yes |
| `scope` | string | no |

## Extension points of an app

`https://core.skribly.pl/schemas/registry/extension-points.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `nav` | array of `nav-entry` | no |
| `command` | array of `command` | no |
| `widget` | array of `widget` | no |
| `notification.reason` | array of `notification-reason` | no |
| `search.provider` | array of `search-provider` | no |
| `export` | array of `export` | no |
| `webhook.event` | array of `webhook-event` | no |
| `integration` | array of `integration` | no |

## Integration with an outside system

`https://core.skribly.pl/schemas/registry/integration.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `provider` | string | yes |
| `url` | string (uri) or string | no |
| `scopes` | array of string | no |

## Navigation entry

`https://core.skribly.pl/schemas/registry/nav-entry.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `href` | string (uri) or string | yes |
| `icon` | string | no |
| `order` | integer | no |
| `scope` | string | no |

## Notification reason

`https://core.skribly.pl/schemas/registry/notification-reason.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `description` | string | no |

## Product registry entry

`https://core.skribly.pl/schemas/registry/product.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `kind` | one of `site`, `app`, `library`, `cli`, `extension`, `redirect` | yes |
| `host` | string (hostname) or null | yes |
| `repository` | string or null | yes |
| `lifecycle` | one of `planned`, `experimental`, `production`, `deprecated` | yes |
| `visibility` | one of `public`, `internal`, `private` | yes |
| `owner` | string | yes |
| `supportPeriod` | string or null | yes |
| `gate` | string or null | yes |
| `wave` | string or null | yes |
| `enabled` | boolean | yes |

## Federated search provider

`https://core.skribly.pl/schemas/registry/search-provider.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `title` | string | yes |
| `url` | string (uri) or string | yes |
| `scope` | string | no |

## Webhook event type

`https://core.skribly.pl/schemas/registry/webhook-event.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `type` | string | yes |
| `description` | string | no |
| `dataschema` | string (uri) | no |
