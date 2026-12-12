# Zdarzenia

> Zdarzenia, które aplikacje Skribly wysyłają dziś jako podpisane webhooki, ich budowanie i weryfikacja przez @skribly/core wspólny envelope CloudEvents i katalog zdarzeń, które ten pakiet definiuje, oraz podpisywanie według Standard Webhooks.

## Dziś: dostarczenia webhooków Trackera

Skribly Tracker wysyła cztery zdarzenia jako [podpisane webhooki](/pl/tracker/webhooks/). Ich ładunki są zdefiniowane raz w `@skribly/core` jako `WebhookDeliverySchema`, unia rozróżniana polem `event`:

```ts
type WebhookDelivery =
  | { id: string; event: 'issue.created'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.updated'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.deleted'; sent_at: string; data: { issue: { key: string; title: string }; actor: string | null } }
  | { id: string; event: 'comment.created'; sent_at: string; data: { issue: Issue; comment: { id: number; author: string | null; body: string } } }
```

`id` to UUID dostarczenia, a `sent_at` to znacznik czasu ISO 8601 z offsetem.

## Tworzenie i weryfikowanie dostarczeń

```ts

const { body, headers } = buildWebhookRequest({ event: 'issue.updated', data: { issue }, secret, timeZone: 'Europe/Warsaw' })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
}
```

| Eksport | Działanie |
| --- | --- |
| `buildWebhookRequest` | Treść, bajt w bajt tak, jak koduje ją wydany Tracker, oraz nagłówki: `X-Skribly-Event`, `X-Skribly-Signature` |
| `signWebhookBody` | `sha256=<hex HMAC-SHA256 of the raw body>` |
| `verifyWebhookSignature`, `verifyWebhookRequest` | Sprawdzenie w stałym czasie treści względem podpisu albo nagłówków żądania |
| `webhookEventOf` | Nazwa zdarzenia z jednego z nagłówków |
| `parseWebhookBody` | Parsuje i waliduje dostarczenie |
| `WEBHOOK_DELIVERY_POLICY` | 3 próby, odstępy (backoff) 10 i 60 sekund oraz limit czasu 5 sekund |

Weryfikuj surową treść, nigdy ponownie zserializowany obiekt. Kolejkowanie dostarczeń należy do aplikacji, która je wysyła.

## Wspólny envelope zdarzeń

`@skribly/core` 0.3.0 definiuje jeden envelope dla każdego zdarzenia w ekosystemie, w formacie [CloudEvents 1.0](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md), z typami rozdzielonymi kropkami i nazwanymi `<app>.<noun>.<verb>`.

:::note[Status]
Envelope i katalog są we wspólnym pakiecie, ale żadna wydana aplikacja jeszcze ich nie wysyła. Skribly Tracker nadal wysyła opisane wyżej dostarczenia. agent-skills potrafi wypisać zdarzenie `skills.task.completed` zadania poleceniem `agent-skills tasks event <id>`; samo niczego nie wysyła.
:::

```ts

const event = createEvent({
  type: 'agent.session.finished',
  source: 'https://agent.example.com',
  subject: 'session-42',
  data: { sessionId: 'session-42', outcome: 'completed', durationSeconds: 310, finishedAt: new Date().toISOString() }
})
```

Każde zdarzenie ma pola `specversion`, `id`, `source`, `type`, `time`, opcjonalne `subject` oraz `data`. `createEvent` uzupełnia identyfikator i czas ISO 8601 z offsetem oraz sprawdza dane względem katalogu:

| Typ | Dane |
| --- | --- |
| `tracker.issue.created`, `tracker.issue.updated` | `{ issue }`, jak w dzisiejszych dostarczeniach |
| `tracker.issue.deleted` | `{ issue: { key, title }, actor }` |
| `tracker.comment.created` | `{ issue, comment }` |
| `agent.session.started` | `sessionId`, `startedAt` oraz opcjonalnie `projectId`, `issueKey`, `model` i `userId` |
| `agent.session.finished` | `sessionId`, `outcome` (`completed`, `failed` lub `cancelled`), `durationSeconds`, `finishedAt` oraz opcjonalnie `summary` |
| `skills.task.completed` | `taskId`, `skill`, `outcome` (`success`, `failure` lub `skipped`) oraz opcjonalnie `summary` i `durationSeconds` |
| `time.entry.created` | `{ entry }` z polami `minutes`, `activity`, `date` i kluczem zgłoszenia |

`eventFromWebhookDelivery` zamienia dostarczenie w dzisiejszym formacie na envelope, a `CloudEventSchema` czyta każdy envelope, także o typach, których ten pakiet jeszcze nie zna.

### Katalog zdarzeń produktów

Obok ośmiu typów powyżej katalog (`EVENT_CATALOGUE`) zawiera krótkie typy produktów, każdy ze schematem danych i identyfikatorem `$id` w JSON Schema:

```ts

const event = createCatalogueEvent({
  type: 'issue.deleted',
  subject: 'WEB-12',
  actor: 'u1',
  actortype: 'user',
  orgid: 'o1',
  data: { issueId: '41', issueKey: 'WEB-12', projectId: '3' }
})
const received = parseCatalogueEventJson(serialiseEvent(event))
```

`createCatalogueEvent` ustawia `source` na `/skribly/<product>`, `datacontenttype` na `application/json`, a `dataschema` na `$id` schematu danych. Atrybuty rozszerzeń to `actor`, `actortype` (`user`, `agent` lub `app`), `orgid`, `correlationid` oraz `traceparent` i `tracestate` dla W3C Trace Context. `parseCatalogueEvent` sprawdza typ z katalogu względem jego danych, a każdy inny typ czyta jako ogólne zdarzenie CloudEvents.

| Produkt | Typy | Stabilność |
| --- | --- | --- |
| `tracker` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created`, `project.*`, `status.*`, `label.*`, `time_entry.*`, `agent_session.started`, `agent_session.activity`, `agent_session.finished` | Stabilne |
| `agent` | `agent.session.started`, `agent.session.finished` | Stabilne |
| `skills` | `skills.task.completed` | Stabilne |
| `id` | `user.created`, `user.deleted`, `org.created`, `org.member.added`, `org.member.removed`, `installation.created`, `installation.revoked`, `token.revoked` | Eksperymentalne |
| `newsletter` | `subscriber.confirmed`, `subscriber.unsubscribed` | Eksperymentalne |
| `extension` | `audit.report.created` | Eksperymentalne |
| `assistant` | `question.submitted` | Eksperymentalne |
| `hub` | `export.requested`, `export.completed` | Eksperymentalne |
| `community` | `community.member.verified`, `community.thread.escalated` | Eksperymentalne |

Dane zdarzeń zawierają tylko identyfikatory, klucze i wartości z zamkniętych list, nigdy imienia i nazwiska, adresu e-mail, tekstu napisanego przez człowieka ani sekretu; subskrybent czyta resztę przez API z własnymi zakresami. Typy eksperymentalne mogą się zmienić w wydaniu minor 0.x.

### Dowolna biblioteka walidacji

`createEventRegistry` przypisuje typom zdarzeń schematy danych z dowolnej biblioteki zgodnej ze [Standard Schema](https://standardschema.dev/) (Zod, Valibot, ArkType albo obiekt napisany ręcznie), więc odbiornik nie jest związany z Zod:

```ts

const registry = createEventRegistry({ 'build.finished': BuildFinishedSchema }, { unknownTypes: 'accept' })
const result = await registry.safeParse(JSON.parse(rawBody))
```

Niezarejestrowany typ jest czytany jako ogólne zdarzenie CloudEvents (`registered: false`), chyba że `unknownTypes` ma wartość `'reject'`.

### Wysyłanie zdarzenia jako webhooka

```ts

const { body, headers } = buildEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const event = parseAnyWebhookBody(rawBody, 'https://tracker.example.com')
}
```

Treść jest wysyłana jako `application/cloudevents+json` i podpisywana tym samym `X-Skribly-Signature` co dzisiejsze dostarczenia. `parseAnyWebhookBody` czyta oba formaty i zawsze zwraca envelope, więc odbiornik oparty na nim działa dalej, gdy aplikacja przejdzie na nowy format. Nowi nadawcy używają zamiast tego `buildStandardEventRequest` (zobacz [Standard Webhooks](#standard-webhooks)).

## Standard Webhooks

Nowi nadawcy podpisują według [Standard Webhooks](https://www.standardwebhooks.com/) v1, z treścią w formacie CloudEvents. Kod działa na Web Crypto, więc działa w Node, w przeglądarkach, w workerach i w React Native; w kodzie przeglądarki importuj go z `@skribly/core/webhooks/standard`:

```ts

const secret = generateWebhookSecret() // whsec_ i 32 losowe bajty, zapisywane dla każdego endpointu
const { body, headers } = await buildStandardEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

const result = await verifyStandardWebhook(rawBody, request.headers, secret, { replayGuard: createMemoryReplayGuard() })
if (result.ok) {
  // result.id to identyfikator CloudEvents: użyj go jako klucza idempotencji
}
```

- Nagłówki to `webhook-id` (identyfikator `id` z CloudEvents), `webhook-timestamp` (w sekundach) i `webhook-signature`, czyli lista rozdzielona spacjami w postaci `v1,<base64 HMAC-SHA256 z id.timestamp.body>`.
- Aby zmienić sekret, podpisz kilkoma sekretami; odbiorca przekazuje wszystkie swoje bieżące sekrety i przyjmuje każde dopasowanie.
- Znacznik czasu przesunięty o więcej niż pięć minut jest odrzucany, a strażnik powtórzeń odrzuca to samo dostarczenie po raz drugi w tym oknie. `createMemoryReplayGuard` obejmuje jeden proces; aplikacja z kilkoma instancjami potrzebuje strażnika na wspólnym magazynie.
- `STANDARD_WEBHOOK_RETRY_POLICY`: dziesięć prób, wykładniczo od 5 sekund, najwyżej 8 godzin przerwy, łącznie około 24 godzin, z losowym rozrzutem.
- `verifyStandardWebhookPayload` po sprawdzeniu podpisu waliduje też treść dowolnym schematem Standard Schema.
- Adresy subskrypcji: `CreateWebhookInputSchema` i `UpdateWebhookInputSchema` z `@skribly/core/contracts` odrzucają `url` wskazujący host lokalny lub prywatny przy zapisie webhooka. Aplikacja z przełącznikiem deweloperskim, który dostarcza do lokalnego odbiornika, bierze `webhookInputSchemas({ allowPrivate: true })`, czyli te same dwa schematy bez tej jednej reguły.
- Na czas przejścia z formatu opisanego wyżej `verifyStandardWebhook(..., { acceptLegacy: true })` przyjmuje też treść podpisaną tylko nagłówkiem `X-Skribly-Signature`. Nie ma ona znacznika czasu ani ochrony przed powtórzeniami, więc ta opcja jest domyślnie wyłączona.

## Planowane

- Aplikacje wysyłające envelope: Tracker dla zdarzeń zgłoszeń i komentarzy, Skribly Agent dla sesji.
- Jeden strumień, który zasila webhooki, skrzynkę odbiorczą, kanały aktywności, dziennik audytu i wyszukiwanie.

## Czytaj dalej

- [Kontrakty i klient Trackera](/pl/core/contracts/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
- [Jak łączą się aplikacje](/pl/core/connecting/)
