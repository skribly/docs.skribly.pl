# App manifest

> The manifest every Skribly app publishes: its id, name, version and address, what it can do, the events it sends and reads, its links and its extension points.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

Every Skribly app describes itself in one manifest, a JSON document it serves at `/.well-known/skribly-app.json`. `defineManifest` of `@skribly/core/registry` checks it against the schema below, `fetchManifest` reads it from another app, and `createRegistry` keeps the manifests of the apps an app knows. An app may carry any id, so a new app joins without a release of `@skribly/core`. Every address in a manifest must be an absolute `http` or `https` URL.

`https://core.skribly.pl/schemas/registry/app-manifest.v1.json`

## An example

```json
{
  "id": "example-notes",
  "name": "Example notes",
  "version": "1.2.0",
  "baseUrl": "https://notes.example.com",
  "capabilities": [
    "notes.read",
    "notes.write"
  ],
  "events": {
    "emits": [
      "skribly.notes.note.created"
    ],
    "consumes": [
      "skribly.tracker.issue.created"
    ]
  },
  "lifecycle": "experimental",
  "visibility": "public"
}
```

## Fields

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

## Links

`https://core.skribly.pl/schemas/registry/app-link.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `rel` | string | yes |
| `href` | string (uri) | yes |
| `title` | string | no |

## Extension points

An app offers its places for other apps here: commands, navigation entries, widgets, search providers, exports, integrations, webhook events and notification reasons. Each list holds objects of its own schema on the [registry page](/core/reference/registry/).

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
