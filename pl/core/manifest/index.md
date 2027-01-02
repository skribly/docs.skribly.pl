# Manifest aplikacji

> Manifest, który publikuje każda aplikacja Skribly: jej identyfikator, nazwa, wersja i adres, co potrafi, jakie zdarzenia wysyła i czyta, jej linki i punkty rozszerzeń.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Każda aplikacja Skribly opisuje się w jednym manifeście, dokumencie JSON udostępnianym pod `/.well-known/skribly-app.json`. `defineManifest` z `@skribly/core/registry` sprawdza go według schematu poniżej, `fetchManifest` czyta go z innej aplikacji, a `createRegistry` przechowuje manifesty aplikacji, które aplikacja zna. Aplikacja może mieć dowolny identyfikator, więc nowa aplikacja dołącza bez wydania `@skribly/core`. Każdy adres w manifeście musi być bezwzględnym adresem URL `http` lub `https`.

`https://core.skribly.pl/schemas/registry/app-manifest.v1.json`

## Przykład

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

## Pola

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

## Linki

`https://core.skribly.pl/schemas/registry/app-link.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `rel` | string | tak |
| `href` | string (uri) | tak |
| `title` | string | nie |

## Punkty rozszerzeń

Tu aplikacja udostępnia miejsca innym aplikacjom: polecenia, pozycje nawigacji, widżety, dostawców wyszukiwania, eksporty, integracje, zdarzenia webhooków i powody powiadomień. Każda lista zawiera obiekty własnego schematu ze [strony rejestru](/pl/core/reference/registry/).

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
