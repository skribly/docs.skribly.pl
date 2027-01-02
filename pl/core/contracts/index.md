# Kontrakty i klient Trackera

> Schematy Zod API Skribly Tracker v1 w @skribly/core, normalizacja i walidacja danych wejściowych oraz typowany klient Trackera z jego typami błędów.

Kontrakty to schematy Zod 4 wszystkiego, co API Trackera v1 wysyła i przyjmuje. Schematy nazywają się `<Thing>Schema` i mają odpowiadający im typ. Każda nazwa pola jest taka, jaką wysyła API, także w snake_case.

## Schematy

Najważniejsze z nich:

| Grupa | Schematy |
| --- | --- |
| Enumy | `IssueTypeSchema`, `PrioritySchema`, `RoleSchema`, `StatusCategorySchema`, `TimeActivitySchema`, `TokenAbilitySchema`, `LocaleSchema`, `IssueSortSchema`, `WebhookEventSchema` |
| Osoby | `PersonSchema`, `UserRefSchema`, `UserSchema`, `MeSchema` |
| Projekty | `ProjectSchema`, `ProjectLabelSchema`, `StatusSchema`, `TransitionSchema`, `CreateMetaSchema`, `WorkspaceRefSchema` |
| Zgłoszenia | `IssueSchema`, `IssueStatusSchema`, `IssueProjectSchema`, `IssueParentSchema`, `SubtaskSchema`, `IssuePageSchema` |
| Praca nad zgłoszeniami | `CommentSchema`, `AttachmentSchema`, `TimeEntrySchema`, `TimeActivityOptionSchema` |
| Webhooki | `WebhookSchema`, `CreatedWebhookSchema`, `WebhookAttemptSchema`, `WebhookTestResultSchema`, `WebhookDeliverySchema` (treść 0.2.0) |
| Stronicowanie | `PaginationMetaSchema`, `PaginationLinksSchema` |
| Dane wejściowe | `CreateIssueInputSchema`, `UpdateIssueInputSchema`, `SetStatusInputSchema`, `AssignInputSchema`, `CommentInputSchema`, `LogTimeInputSchema`, `CreateWebhookInputSchema`, `UpdateWebhookInputSchema`, `IssueListQuerySchema`, `SearchQuerySchema` |

Linia rozwojowa po 0.3.0 dodaje schematy dla [operacji po 0.3.0](#operacje-po-030), nazwane tak samo: sesje agentów, zapisy pracy, skrzynka odbiorcza, graf pracy, wiki, wersje, powiązania zgłoszeń, zapisane zapytania, własne pola, workflow i dostęp do projektu.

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
| `ISSUE_SORTS` | `updated`, `created`, `priority`, `key`, `due`, każda także z `-` na początku dla odwrotnej kolejności |
| `WEBHOOK_EVENTS` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created` |

Wartości domyślne: priorytet `medium`, czynność we wpisie czasu `development`, sortowanie `-updated`, 25 elementów na stronę, najwyżej 100.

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

- `listIssues`, `mine`, `issueHistory` i `listWikiVersions`, które zwracają całą stronę wraz z `links` i `meta`;
- `listInbox`, która zwraca pozycje wraz z `meta.unread_count`;
- `syncIssues`, `syncProjects`, `syncComments` i `syncAgentSessions`, które zwracają stronę zmian: `items`, `deleted`, `syncId` i `more`;
- `getTaskFile`, która zwraca tekst pliku `TASK.md` zgłoszenia;
- `downloadAttachment`, która zwraca surowy obiekt `Response`;
- usuwania, unieważniania, obserwowania i `changePassword`, które niczego nie zwracają.

Każda odpowiedź JSON jest sprawdzana względem schematów, więc klient nigdy nie pracuje z danymi spoza kontraktu.

Większość zapisów przyjmuje `{ idempotencyKey }` jako ostatni argument, a ponowienie z tym samym kluczem niczego nie zmienia drugi raz. Niektóre nie przyjmują klucza, więc zanim wyślesz taki zapis ponownie, sprawdź, co się stało: `createIssue`, `updateIssue`, `deleteIssue`, `setStatus`, `assign`, `comment`, `logTime`, `attach`, `createWebhook` i `deleteWebhook` oraz cztery, które niosą sekret: `changePassword`, `createUser`, `createToken` i `updateWebhook`.

```ts
// startAgentSession i pozostałe metody agentów są w linii rozwojowej po 0.3.0
const session = await tracker.startAgentSession('WEB-3', { agent: 'claude-code' }, { idempotencyKey: crypto.randomUUID() })
await tracker.postAgentActivity(session.id, { kind: 'waiting', text: 'May I change the footer copy?' })
await tracker.finishAgentSession(session.id, { outcome: 'completed' })
```

### Operacje po 0.3.0

Linia rozwojowa po 0.3.0 opisuje to, co Tracker zyskał od tamtej pory: `issueHistory`, `summariseIssue`, `similarIssues` oraz operacje z tej tabeli. Te z tabeli są eksperymentalne i mogą się jeszcze zmienić; plik OpenAPI oznacza je `x-stability: experimental`:

| Obszar | Metody |
| --- | --- |
| [Sesje agentów](/pl/tracker/mission-control/) | `startAgentSession`, `listAgentSessions`, `postAgentActivity`, `updateAgentPlan`, `finishAgentSession`, `delegateIssue`, `getTaskFile` |
| [Zapisy pracy i limity](/pl/tracker/agent-work/) | `getWorkRecord`, `postWorkUsage`, `postWorkApproval`, `postWorkCheck`, `postWorkRules`, `getWorkLimits`; `acceptWork`, `setWorkLimits` i `letWorkPass` wymagają zalogowania się osoby, nigdy tokenu |
| Skrzynka odbiorcza | `listInbox`, `markInboxItemRead`, `markInboxRead` |
| [Graf pracy](/pl/tracker/work-graph/) | `createGraphLink`, `listGraphLinks`, `deleteGraphLink`, `searchGraph`, `getGraphNode` |
| [Planowanie](/pl/tracker/planning/) | Operacje na wersjach, powiązaniach zgłoszeń, zapisanych zapytaniach, własnych polach, workflow i poprawkach zarejestrowanego czasu |
| [Projekty](/pl/tracker/projects/) | Operacje na dostępie do projektu, jego członkach i wiki |
| Zmiany od danego punktu | `syncIssues`, `syncProjects`, `syncComments`, `syncAgentSessions` |

## Błędy

| Sytuacja | Błąd |
| --- | --- |
| Odpowiedź inna niż 2xx z treścią w formacie Trackera lub RFC 9457 | `ProblemError` ze `status`, `message` i `errors` |
| Odpowiedź niezgodna z kontraktem albo niebędąca JSON-em | `TrackerContractError`; sprawdzanie wyłączysz opcją `validateResponses: false` |
| Błąd sieci lub przekroczenie limitu czasu | Błąd zgłaszany przez `fetch`; domyślny limit czasu to 20 sekund, zmienia go `timeoutMs` |
| Identyfikator pusty, `.` lub `..` | `TypeError`, zanim cokolwiek zostanie wysłane; w linii rozwojowej po 0.3.0 |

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
| Paginacja | Kursorem: na wejściu `limit` (25, najwyżej 100) i `cursor`, na wyjściu `{ data, next }` |
| Filtry i sortowanie | `filter[<field>][<operator>]` i `sort=-<field>` |
| `Idempotency-Key` | Powtórzone żądanie przez 72 godziny dostaje pierwszą odpowiedź. 400 przy braku klucza lub błędnym kluczu, 409, gdy pierwsze żądanie jeszcze trwa albo jego odpowiedzi nie zachowano, 422 przy tym samym kluczu z inną treścią |
| Synchronizacja zmian | Na wejściu `since` i `limit`, na wyjściu `{ items, deleted, syncId, more }`; 410, gdy `since` jest za stare i klient pobiera wszystko od nowa. Eksperymentalna, w linii rozwojowej po 0.3.0 |
| Limity zapytań | Nagłówki `RateLimit` i `RateLimit-Policy` oraz `Retry-After` przy 429 |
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

Na serwerze Node `@skribly/core/server/http`, część zestawu serwerowego, stosuje nagłówki, klucze idempotencji, limity zapytań i błędy jako middleware Hono. Opisane wyżej API Trackera v1 zachowuje własną paginację numerami stron.

## Porty

`@skribly/core/ports` zawiera interfejsy zewnętrznych elementów, które każda aplikacja ma od pierwszego dnia, więc funkcja pozostaje zwykłą funkcją `(input, deps) => result`, a adapter wymienia się w jednym miejscu:

| Port | Co robi |
| --- | --- |
| `EventsPort` | Publikuje w transakcji wywołującego; odbiorcy mają unikalną nazwę i każdy obsługuje zdarzenie raz |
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

Prawdziwe adaptery są w zestawie serwerowym. `createQueue` z `@skribly/core/server/events` daje `events` i `jobs` na PostgreSQL przez pg-boss, a `createApp` z `@skribly/core/server/app` buduje `deps` z adapterów, z bazą danych `db` z `@skribly/core/server/db` obok portów. Pozostałe porty (przechowywanie plików, cache) dodaje pierwsza aplikacja, która ich potrzebuje.

## Zgodność z API

`@skribly/core` generuje opis OpenAPI Trackera API v1, `openapi/tracker.v1.json`, z tych schematów, a jego sprawdzenie kończy się błędem, gdy plik jest nieaktualny. Testy Trackera porównują z tym plikiem opis utworzony z jego własnych tras, więc inna ścieżka lub inne pole kończy je błędem. Ta witryna buduje [dokumentację API](/pl/tracker/api/) z kopii opisu Trackera, a jej testy kończą się błędem, gdy kopia się rozjedzie.

## Czytaj dalej

- [Zdarzenia](/pl/core/events/)
- [Jak łączą się aplikacje](/pl/core/connecting/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
