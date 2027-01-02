# Zdarzenia

> Zdarzenia, które Skribly Tracker wysyła jako podpisane webhooki, wspólny envelope CloudEvents i katalog zdarzeń z @skribly/core, podpisywanie według Standard Webhooks oraz starsze dostarczenia 0.2.0.

## Dziś: dostarczenia webhooków Trackera

Skribly Tracker wysyła cztery zdarzenia jako [podpisane webhooki](/pl/tracker/webhooks/): `issue.created`, `issue.updated`, `issue.deleted` i `comment.created`. Każda treść to zdarzenie z [katalogu](#katalog-zdarzeń-produktów) we [wspólnym envelope](#wspólny-envelope-zdarzeń), podpisane według [Standard Webhooks](#standard-webhooks). Pole `data` zawiera tylko identyfikatory i wartości z zamkniętych list. Dostarczenie testowe ma typ `webhook.ping`, którego nie ma w katalogu. Odbiornik krok po kroku: [Jak łączą się aplikacje](/pl/core/connecting/#połącz-własną-usługę).

## Dostarczenia 0.2.0

Przed Standard Webhooks Tracker wysyłał inną treść, z całym zgłoszeniem w środku. Już jej nie wysyła. `@skribly/core` zachowuje jej schemat, `WebhookDeliverySchema`, unię rozróżnianą polem `event`, dla odbiornika, który nadal czyta starszy Tracker:

```ts
type WebhookDelivery =
  | { id: string; event: 'issue.created'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.updated'; sent_at: string; data: { issue: Issue } }
  | { id: string; event: 'issue.deleted'; sent_at: string; data: { issue: { key: string; title: string }; actor: string | null } }
  | { id: string; event: 'comment.created'; sent_at: string; data: { issue: Issue; comment: { id: number; author: string | null; body: string } } }
```

`id` to UUID dostarczenia, a `sent_at` to znacznik czasu ISO 8601 z offsetem.

### Tworzenie i weryfikowanie

```ts

const { body, headers } = buildWebhookRequest({ event: 'issue.updated', data: { issue }, secret, timeZone: 'Europe/Warsaw' })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
}
```

| Eksport | Działanie |
| --- | --- |
| `buildWebhookRequest` | Treść, bajt w bajt tak, jak kodował ją tamten Tracker, oraz nagłówki: `X-Skribly-Event`, `X-Skribly-Signature` |
| `signWebhookBody` | `sha256=<hex HMAC-SHA256 of the raw body>` |
| `verifyWebhookSignature`, `verifyWebhookRequest` | Sprawdzenie w stałym czasie treści względem podpisu albo nagłówków żądania |
| `webhookEventOf` | Nazwa zdarzenia z `X-Skribly-Event` albo z nagłówka o jego dawnej nazwie |
| `parseWebhookBody` | Parsuje i waliduje dostarczenie |
| `WEBHOOK_DELIVERY_POLICY` | 3 próby, odstępy (backoff) 10 i 60 sekund oraz limit czasu 5 sekund; Tracker nadal dostarcza według tej polityki |

Weryfikuj surową treść, nigdy ponownie zserializowany obiekt. Kolejkowanie dostarczeń należy do aplikacji, która je wysyła. Oba nagłówki są przestarzałe; Tracker nadal wysyła je obok nagłówków Standard Webhooks, już dla nowej treści.

## Wspólny envelope zdarzeń

`@skribly/core` definiuje jeden envelope dla każdego zdarzenia w ekosystemie, w formacie [CloudEvents 1.0](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md). Zawiera dwa zestawy typów: osiem z 0.2.0, nazwanych `<app>.<noun>.<verb>`, oraz [katalog](#katalog-zdarzeń-produktów) z 0.3.0 z krótkimi typami, takimi jak `issue.created`. Nowy kod używa katalogu.

:::note[Status]
Skribly Tracker wysyła cztery typy z katalogu jako webhooki. Skribly Agent nie wysyła jeszcze zdarzeń: gdy włączysz w projekcie **Raportuj sesje agenta do Skribly Trackera**, zgłasza swoje sesje do Trackera przez REST API ([Sesje agentów](/pl/tracker/mission-control/)). agent-skills potrafi wypisać zdarzenie `skills.task.completed` zadania poleceniem `agent-skills tasks event <id>`; samo niczego nie wysyła.
:::

```ts

const event = createEvent({
  type: 'agent.session.finished',
  source: 'https://agent.example.com',
  subject: 'session-42',
  data: { sessionId: 'session-42', outcome: 'completed', durationSeconds: 310, finishedAt: new Date().toISOString() }
})
```

Każde zdarzenie ma pola `specversion`, `id`, `source`, `type`, `time`, opcjonalne `subject` oraz `data`. `createEvent` zna osiem typów z 0.2.0. Uzupełnia identyfikator i czas ISO 8601 z offsetem oraz sprawdza dane:

| Typ | Dane |
| --- | --- |
| `tracker.issue.created`, `tracker.issue.updated` | `{ issue }`, jak w dostarczeniach 0.2.0 |
| `tracker.issue.deleted` | `{ issue: { key, title }, actor }` |
| `tracker.comment.created` | `{ issue, comment }` |
| `agent.session.started` | `sessionId`, `startedAt` oraz opcjonalnie `projectId`, `issueKey`, `model` i `userId` |
| `agent.session.finished` | `sessionId`, `outcome` (`completed`, `failed` lub `cancelled`), `durationSeconds`, `finishedAt` oraz opcjonalnie `projectId`, `issueKey` i `summary` |
| `skills.task.completed` | `taskId`, `skill`, `outcome` (`success`, `failure` lub `skipped`) oraz opcjonalnie `projectId`, `issueKey`, `summary` i `durationSeconds` |
| `time.entry.created` | `{ entry }` z polami `minutes`, `activity`, `date` i kluczem zgłoszenia |

`eventFromWebhookDelivery` zamienia dostarczenie 0.2.0 na envelope, a `CloudEventSchema` czyta każdy envelope, także o typach, których ten pakiet jeszcze nie zna.

### Katalog zdarzeń produktów

Obok ośmiu typów powyżej katalog (`EVENT_CATALOGUE`) zawiera krótkie typy produktów, każdy ze schematem danych i identyfikatorem `$id` w JSON Schema. Typy `agent` i `skills` są w obu zestawach, z tymi samymi danymi:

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

`createCatalogueEvent` ustawia `source` na `/skribly/<product>`, `datacontenttype` na `application/json`, a `dataschema` na `$id` schematu danych. Atrybuty rozszerzeń to `actor`, `actortype` (`user`, `agent` lub `app`), `orgid`, `correlationid` oraz `traceparent` i `tracestate` dla W3C Trace Context. `parseCatalogueEvent` sprawdza typ z katalogu względem jego danych, a typ z 0.2.0 względem danych 0.2.0, i czyta każdy inny typ jako ogólne zdarzenie CloudEvents.

| Produkt | Typy | Stabilność |
| --- | --- | --- |
| `tracker` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created`, `project.*`, `status.*`, `label.*`, `time_entry.*`, `agent_session.started`, `agent_session.activity`, `agent_session.finished`; `work_limit.crossed` w linii rozwojowej po 0.3.0 | Stabilne |
| `agent` | `agent.session.started`, `agent.session.finished` | Stabilne |
| `skills` | `skills.task.completed` | Stabilne |
| `id` | `user.created`, `user.deleted`, `org.created`, `org.member.added`, `org.member.removed`, `installation.created`, `installation.revoked`, `token.revoked` | Eksperymentalne |
| `newsletter` | `subscriber.confirmed`, `subscriber.unsubscribed` | Eksperymentalne |
| `extension` | `audit.report.created` | Eksperymentalne |
| `assistant` | `question.submitted` | Eksperymentalne |
| `hub` | `export.requested`, `export.completed` | Eksperymentalne |
| `community` | `community.member.verified`, `community.thread.escalated` | Eksperymentalne |

Dane zdarzeń zawierają identyfikatory, klucze i wartości z zamkniętych list, nigdy imienia i nazwiska, adresu e-mail, tekstu napisanego przez człowieka ani sekretu; subskrybent czyta resztę przez API z własnymi zakresami. Jedyny dowolny tekst to opcjonalne `summary` w `agent.session.finished` i `skills.task.completed`, więc nadawca nie wpisuje tam danych prywatnych. Pole, którego schemat danych nie wymienia, jest pomijane. Typy eksperymentalne mogą się zmienić w wydaniu minor 0.x. Pola każdego typu: [Katalog zdarzeń](/pl/core/reference/events/).

### Dowolna biblioteka walidacji

`createEventRegistry` przypisuje typom zdarzeń schematy danych z dowolnej biblioteki zgodnej ze [Standard Schema](https://standardschema.dev/) (Zod, Valibot, ArkType albo obiekt napisany ręcznie), więc odbiornik nie jest związany z Zod:

```ts

const registry = createEventRegistry({ 'build.finished': BuildFinishedSchema }, { unknownTypes: 'accept' })
const result = await registry.safeParse(JSON.parse(rawBody))
```

Niezarejestrowany typ jest czytany jako ogólne zdarzenie CloudEvents (`registered: false`), chyba że `unknownTypes` ma wartość `'reject'`.

### Wysyłanie zdarzenia z podpisem 0.2.0

`buildEventRequest` i `parseAnyWebhookBody` znają tylko osiem typów z pierwszej tabeli:

```ts

const { body, headers } = buildEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const event = parseAnyWebhookBody(rawBody, 'https://tracker.example.com')
}
```

Treść jest wysyłana jako `application/cloudevents+json` i podpisywana tym samym `X-Skribly-Signature` co dostarczenia 0.2.0. `parseAnyWebhookBody` czyta taką treść oraz dostarczenie 0.2.0 i zawsze zwraca envelope. Przy każdym innym typie, także `issue.created`, rzuca błąd, więc nie odczyta tego, co Tracker wysyła dziś: do tego służy `parseCatalogueEventJson`. Nowi nadawcy używają `buildStandardEventRequest` (zobacz [Standard Webhooks](#standard-webhooks)).

## Standard Webhooks

Nowi nadawcy podpisują według [Standard Webhooks](https://www.standardwebhooks.com/) v1, z treścią w formacie CloudEvents. Kod działa na Web Crypto, więc działa w Node, w przeglądarkach, w workerach i w React Native; w kodzie przeglądarki importuj go z `@skribly/core/webhooks/standard`:

```ts

const secret = generateWebhookSecret() // whsec_ i 32 losowe bajty, zapisywane dla każdego endpointu
const { body, headers } = await buildStandardEventRequest({ event, secret })
await fetch(hook.url, { method: 'POST', headers, body })

const replayGuard = createMemoryReplayGuard() // jeden na cały proces, nie jeden na żądanie
const result = await verifyStandardWebhook(rawBody, request.headers, secret, { replayGuard })
if (result.ok) {
  // result.id to identyfikator CloudEvents: użyj go jako klucza idempotencji
}
```

- Nagłówki to `webhook-id` (identyfikator `id` z CloudEvents), `webhook-timestamp` (w sekundach) i `webhook-signature`, czyli lista rozdzielona spacjami w postaci `v1,<base64 HMAC-SHA256 z id.timestamp.body>`.
- Sekret to base64 z 24 do 64 bajtów, z prefiksem `whsec_` albo bez niego. Dla każdego innego funkcje rzucają `RangeError`.
- Odrzucone żądanie zwraca `ok: false` z powodem w polu `reason`: `missing_headers`, `invalid_headers`, `timestamp_too_old`, `timestamp_too_new`, `no_matching_signature`, `replayed` albo `invalid_payload`.
- Aby zmienić sekret, podpisz kilkoma sekretami; odbiorca przekazuje wszystkie swoje bieżące sekrety i przyjmuje każde dopasowanie.
- Znacznik czasu przesunięty o więcej niż pięć minut jest odrzucany, a strażnik powtórzeń odrzuca to samo dostarczenie po raz drugi w tym oknie. `createMemoryReplayGuard` obejmuje jeden proces; aplikacja z kilkoma instancjami potrzebuje strażnika na wspólnym magazynie. Ponowienie nadawcy zachowuje swoje `webhook-id` i dostaje nowy znacznik czasu, więc przechodzi: po tym identyfikatorze poznasz, że zdarzenie jest już obsłużone.
- `STANDARD_WEBHOOK_RETRY_POLICY`: dziesięć prób, wykładniczo od 5 sekund, najwyżej 8 godzin przerwy, łącznie około 24 godzin, z losowym rozrzutem 20 procent. `standardWebhookRetryDelay(failedAttempt)` podaje, ile sekund czekać, albo `null` po ostatniej próbie. Ta polityka jest dla nowych nadawców; Tracker trzyma się [3 prób](/pl/tracker/webhooks/#dostarczanie-i-ponawianie-prób).
- `verifyStandardWebhookPayload` po sprawdzeniu podpisu waliduje też treść dowolnym schematem Standard Schema, a przy odrzuconej treści podaje listę błędów `issues`.
- Adresy subskrypcji: `CreateWebhookInputSchema` i `UpdateWebhookInputSchema` z `@skribly/core/contracts` odrzucają `url` wskazujący host lokalny lub prywatny przy zapisie webhooka. Aplikacja z przełącznikiem deweloperskim, który dostarcza do lokalnego odbiornika, bierze `webhookInputSchemas({ allowPrivate: true })`, czyli te same dwa schematy bez tej jednej reguły.
- Na czas przejścia z formatu 0.2.0 `verifyStandardWebhook(..., { acceptLegacy: true })` przyjmuje też treść podpisaną tylko nagłówkiem `X-Skribly-Signature`. Nie ma ona znacznika czasu ani ochrony przed powtórzeniami, więc ta opcja jest domyślnie wyłączona. Nadawca dodaje ten nagłówek opcją `legacySecret`.

## Planowane

- Skribly Agent wysyłający zdarzenia swoich sesji.
- Jeden strumień dla wszystkich aplikacji, który zasila webhooki, skrzynkę odbiorczą, kanały aktywności, dziennik audytu i wyszukiwanie. W samym Skribly Tracker zdarzenia z katalogu zasilają już dwa z nich: webhooki i skrzynkę odbiorczą.

## Czytaj dalej

- [Kontrakty i klient Trackera](/pl/core/contracts/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
- [Jak łączą się aplikacje](/pl/core/connecting/)
