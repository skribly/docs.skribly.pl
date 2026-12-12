# Kontrakty i klient Trackera

> Schematy Zod API Skribly Tracker v1 w @skribly/core, normalizacja i walidacja danych wejściowych oraz typowany klient Trackera z jego typami błędów.

Kontrakty to schematy Zod 4 wszystkiego, co API Trackera v1 wysyła i przyjmuje. Schematy nazywają się `<Thing>Schema` i mają odpowiadający im typ. Każda nazwa pola jest taka, jaką wysyła API, także w snake_case.

## Schematy

| Grupa | Schematy |
| --- | --- |
| Enumy | `IssueTypeSchema`, `PrioritySchema`, `RoleSchema`, `StatusCategorySchema`, `TimeActivitySchema`, `TokenAbilitySchema`, `LocaleSchema`, `IssueSortSchema`, `WebhookEventSchema` |
| Osoby | `PersonSchema`, `UserRefSchema`, `UserSchema`, `MeSchema` |
| Projekty | `ProjectSchema`, `ProjectLabelSchema`, `StatusSchema`, `TransitionSchema`, `CreateMetaSchema`, `WorkspaceRefSchema` |
| Zgłoszenia | `IssueSchema`, `IssueStatusSchema`, `IssueProjectSchema`, `IssueParentSchema`, `SubtaskSchema`, `IssuePageSchema` |
| Praca nad zgłoszeniami | `CommentSchema`, `AttachmentSchema`, `TimeEntrySchema`, `TimeActivityOptionSchema` |
| Webhooki | `WebhookSchema`, `CreatedWebhookSchema`, `WebhookDeliverySchema` |
| Stronicowanie | `PaginationMetaSchema`, `PaginationLinksSchema` |
| Dane wejściowe | `CreateIssueInputSchema`, `UpdateIssueInputSchema`, `SetStatusInputSchema`, `AssignInputSchema`, `CommentInputSchema`, `LogTimeInputSchema`, `CreateWebhookInputSchema`, `IssueListQuerySchema`, `SearchQuerySchema` |

Eksportowane są też listy wartości, na których opierają się enumy:

| Stała | Wartości |
| --- | --- |
| `ISSUE_TYPES` | `task`, `bug`, `feature` |
| `PRIORITIES` | `lowest`, `low`, `medium`, `high`, `urgent` |
| `ROLES` | `admin`, `member`, `viewer` |
| `STATUS_CATEGORIES` | `todo`, `in_progress`, `done` |
| `TIME_ACTIVITIES` | `development`, `review`, `testing`, `design`, `meeting`, `other` |
| `TOKEN_ABILITIES` | `read`, `write` |
| `LOCALES` | `en`, `pl` |
| `WEBHOOK_EVENTS` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created` |

Wartości domyślne: priorytet `medium`, czynność we wpisie czasu `development`, sortowanie `-updated`, 25 elementów na stronę.

## Walidacja danych wejściowych na serwerze

```ts

const input = validate(CreateIssueInputSchema, normalizeInput(await request.json()))
```

`normalizeInput` przycina ciągi znaków i zamienia puste ciągi na `null`, tak jak wydany Tracker. `validate` rzuca `ProblemError` ze statusem 422, a jego komunikaty brzmią jak komunikaty samego Trackera. Przekaż `{ translate }`, aby linia taka jak `tracker.errors.bad_date` została przetłumaczona. `toIso8601` formatuje znaczniki czasu z offsetem, tak jak wysyła je API.

## Klient Trackera

```ts

const tracker = createTrackerClient({ baseUrl: 'http://localhost:8100', token })

const me = await tracker.whoami()
const page = await tracker.mine()
await tracker.setStatus('WEB-3', 'Done')
```

Nazwy metod pochodzą od wartości `operationId` z opisu OpenAPI Trackera, a dodatkowo dostępna jest metoda `mine()`. Są to operacje wymienione w [dokumentacji API](/pl/tracker/api/), na przykład `getIssue`, `createIssue`, `updateIssue`, `comment`, `assign`, `logTime` i `search`. Zwracają zawartość `data`, z wyjątkiem:

- `listIssues` i `mine`, które zwracają całą stronę wraz z `links` i `meta`;
- `downloadAttachment`, która zwraca surowy obiekt `Response`.

Każda odpowiedź jest sprawdzana względem schematów, więc klient nigdy nie pracuje z danymi spoza kontraktu.

## Błędy

| Sytuacja | Błąd |
| --- | --- |
| Odpowiedź inna niż 2xx z treścią w formacie Trackera lub RFC 9457 | `ProblemError` ze `status`, `message` i `errors` |
| Odpowiedź niezgodna z kontraktem albo niebędąca JSON-em | `TrackerContractError`; sprawdzanie wyłączysz opcją `validateResponses: false` |
| Błąd sieci lub przekroczenie limitu czasu | Błąd zgłaszany przez `fetch`; domyślny limit czasu to 20 sekund |

```ts
try {
  await tracker.getIssue('WEB-404')
} catch (error) {
  if (error instanceof ProblemError && error.status === 404) console.log('No such issue')
  else throw error
}
```

## Konwencje API wszystkich API Skribly

`@skribly/core/api` zawiera to, na co zgadza się każde API HTTP Skribly, w postaci schematów, stałych nagłówków i czystych funkcji pomocniczych na `Headers` i `URLSearchParams`, bez Hono i bez modułów Node:

| Konwencja | Na czym polega |
| --- | --- |
| Wersja | W ścieżce: `/api/v1/<module>/` |
| Paginacja | Kursorem: na wejściu `limit` i `cursor`, na wyjściu `{ data, next }` |
| Filtry i sortowanie | `filter[<field>][<operator>]` i `sort=-<field>` |
| `Idempotency-Key` | 400, 409 i 422 przy błędnym użyciu; powtórzone żądanie przez 72 godziny dostaje pierwszą odpowiedź |
| Limity zapytań | Nagłówki `RateLimit` i `RateLimit-Policy` |
| Cache | Znaczniki encji z żądaniami warunkowymi oraz polityki `privateNoStore` i `publicCached` |
| Błędy | Identyfikatory URI typów problem+json dla tych błędów |

```ts

const params = new URL(request.url).searchParams
const page = readCursorPageQuery(params)
const filter = parseFilters(params, { status: ['eq', 'in'], priority: ['gte', 'lte'] })
const sort = parseSort(params.get('sort'), ['priority', 'createdAt'])
const rows = await listIssues({ ...page, filter, sort })
const last = rows.at(-1)
const body = cursorPageOf(rows, rows.length === page.limit && last ? encodeCursor({ id: last.id }) : null)
return Response.json(body, { headers: { 'Cache-Control': CACHE_POLICIES.privateNoStore } })
```

Middleware, które je stosuje, przychodzi z zestawem serwerowym. Opisane wyżej API Trackera v1 zachowuje własną paginację numerami stron.

## Porty

`@skribly/core/ports` zawiera interfejsy zewnętrznych elementów, które każda aplikacja ma od pierwszego dnia, więc funkcja pozostaje zwykłą funkcją `(input, deps) => result`, a adapter wymienia się w jednym miejscu:

| Port | Co robi |
| --- | --- |
| `EventsPort` | Publikuje w transakcji wywołującego; odbiorcy mają unikalną nazwę |
| `JobsPort` | Zadania w tle; każde zadanie wskazuje swoją organizację |
| `ClockPort`, `IdsPort` | Czas oraz identyfikatory UUIDv7 |
| `LoggerPort` | Logowanie w kształcie wywołań pino |
| `AuthPort` | Zalogowany aktor oraz `require(scope, { orgId, projectId })`, które rzuca błąd problem+json 401 lub 403 |
| `DataSubject` | Rejestracja `export(orgId, userId)` i `erase(orgId, userId)` dla danych osobowych |
| `MailPort` | Jeden nazwany szablon na jeden adres po `pl` lub `en`; powtórzony klucz niczego nie wysyła. Nie należy do `CorePorts`: dodaje go aplikacja, która wysyła pocztę |
| `ai` | `deps.ai`, czyli `AiClient` z `@skribly/core/server/ai` dla modelu, który aplikacja uruchamia sama albo w swojej sieci prywatnej, w linii rozwojowej po 0.3.0 ([modele lokalne](/pl/core/local-models/)). Istnieje tylko wtedy, gdy aplikacja ustawia `AI_BASE_URL`, więc funkcja korzystająca z modelu ukrywa się bez niego |

`@skribly/core/ports/fakes` zawiera atrapy w pamięci dla każdego portu, do testów:

```ts

const deps = createFakePorts({ now: '2026-11-11T08:00:00Z', auth: { scopes: ['tracker.issues:write'] } })
await createIssue({ title: 'Export fails' }, deps)
expect(deps.events.published.map((entry) => entry.event.type)).toEqual(['issue.created'])
```

Pozostałe porty (przechowywanie plików, cache) dodaje pierwsza aplikacja, która ich potrzebuje.

## Zgodność z API

`@skribly/core` przechowuje kopię opisu OpenAPI Trackera i plików językowych w swoich testach. Testy sprawdzają klienta i schematy względem pliku OpenAPI, a parser plików językowych i podpisy webhooków względem wyników wydanego Trackera. Ta witryna buduje [dokumentację API](/pl/tracker/api/) z tego samego pliku, a jej build kończy się błędem, gdy kopia się rozjedzie.

## Czytaj dalej

- [Zdarzenia](/pl/core/events/)
- [Jak łączą się aplikacje](/pl/core/connecting/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
