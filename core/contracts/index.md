# Contracts and the Tracker client

> The Zod schemas of the Skribly Tracker API v1 in @skribly/core, input normalisation and validation, and the typed Tracker client with its error types.

The contracts are Zod 4 schemas of everything the Tracker API v1 sends and accepts. Schemas are named `<Thing>Schema`, with a matching type. Every field name is the one the API sends, snake case included.

## Schemas

| Group | Schemas |
| --- | --- |
| Enumerations | `IssueTypeSchema`, `PrioritySchema`, `RoleSchema`, `StatusCategorySchema`, `TimeActivitySchema`, `TokenAbilitySchema`, `LocaleSchema`, `IssueSortSchema`, `WebhookEventSchema` |
| People | `PersonSchema`, `UserRefSchema`, `UserSchema`, `MeSchema` |
| Projects | `ProjectSchema`, `ProjectLabelSchema`, `StatusSchema`, `TransitionSchema`, `CreateMetaSchema`, `WorkspaceRefSchema` |
| Issues | `IssueSchema`, `IssueStatusSchema`, `IssueProjectSchema`, `IssueParentSchema`, `SubtaskSchema`, `IssuePageSchema` |
| Work on issues | `CommentSchema`, `AttachmentSchema`, `TimeEntrySchema`, `TimeActivityOptionSchema` |
| Webhooks | `WebhookSchema`, `CreatedWebhookSchema`, `WebhookDeliverySchema` |
| Pagination | `PaginationMetaSchema`, `PaginationLinksSchema` |
| Inputs | `CreateIssueInputSchema`, `UpdateIssueInputSchema`, `SetStatusInputSchema`, `AssignInputSchema`, `CommentInputSchema`, `LogTimeInputSchema`, `CreateWebhookInputSchema`, `IssueListQuerySchema`, `SearchQuerySchema` |

The value lists behind the enumerations are exported too:

| Constant | Values |
| --- | --- |
| `ISSUE_TYPES` | `task`, `bug`, `feature` |
| `PRIORITIES` | `lowest`, `low`, `medium`, `high`, `urgent` |
| `ROLES` | `admin`, `member`, `viewer` |
| `STATUS_CATEGORIES` | `todo`, `in_progress`, `done` |
| `TIME_ACTIVITIES` | `development`, `review`, `testing`, `design`, `meeting`, `other` |
| `TOKEN_ABILITIES` | `read`, `write` |
| `LOCALES` | `en`, `pl` |
| `WEBHOOK_EVENTS` | `issue.created`, `issue.updated`, `issue.deleted`, `comment.created` |

Defaults: priority `medium`, time activity `development`, sort `-updated`, 25 items per page.

## Validating input on a server

```ts

const input = validate(CreateIssueInputSchema, normalizeInput(await request.json()))
```

`normalizeInput` trims strings and turns empty strings into `null`, as the released Tracker does. `validate` throws a `ProblemError` with status 422 whose messages read like the Tracker's own. Pass `{ translate }` so a line such as `tracker.errors.bad_date` is translated. `toIso8601` formats timestamps with an offset, the way the API sends them.

## The Tracker client

```ts

const tracker = createTrackerClient({ baseUrl: 'http://localhost:8100', token })

const me = await tracker.whoami()
const page = await tracker.mine()
await tracker.setStatus('WEB-3', 'Done')
```

Methods are named after the `operationId`s of the Tracker's OpenAPI description, plus `mine()`. They are the operations listed in the [API reference](/tracker/api/), for example `getIssue`, `createIssue`, `updateIssue`, `comment`, `assign`, `logTime` and `search`. They return the content of `data`, except:

- `listIssues` and `mine`, which return the whole page with `links` and `meta`;
- `downloadAttachment`, which returns the raw `Response`.

Every answer is checked against the schemas, so a client never works with data outside the contract.

## Errors

| Failure | Error |
| --- | --- |
| A non-2xx answer with a Tracker or RFC 9457 body | `ProblemError` with `status`, `message` and `errors` |
| An answer outside the contract, or not JSON | `TrackerContractError`; turn the check off with `validateResponses: false` |
| A network failure or timeout | The error `fetch` raises; the default timeout is 20 seconds |

```ts
try {
  await tracker.getIssue('WEB-404')
} catch (error) {
  if (error instanceof ProblemError && error.status === 404) console.log('No such issue')
  else throw error
}
```

## API conventions of every Skribly API

`@skribly/core/api` holds what every Skribly HTTP API agrees on, as schemas, header constants and pure helpers on `Headers` and `URLSearchParams`, with no Hono and no Node module:

| Convention | What it is |
| --- | --- |
| Version | In the path: `/api/v1/<module>/` |
| Pagination | By cursor: `limit` and `cursor` in, `{ data, next }` out |
| Filters and sort | `filter[<field>][<operator>]` and `sort=-<field>` |
| `Idempotency-Key` | 400, 409 and 422 for misuse; a repeated request gets the first answer for 72 hours |
| Rate limits | The `RateLimit` and `RateLimit-Policy` headers |
| Caching | Entity tags with conditional requests, and the policies `privateNoStore` and `publicCached` |
| Errors | The problem type URIs of these failures |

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

The middleware that applies them comes with the server kit. The Tracker API v1 described above keeps its own page-numbered pagination.

## Ports

`@skribly/core/ports` holds the interfaces of the outside things every app has from its first day, so a feature stays a plain `(input, deps) => result` function and an adapter is swapped in one place:

| Port | What it does |
| --- | --- |
| `EventsPort` | Publishes inside the caller's transaction; consumers have a unique name |
| `JobsPort` | Background jobs; every job names its organisation |
| `ClockPort`, `IdsPort` | The time, and UUIDv7 ids |
| `LoggerPort` | Logging in the pino call shape |
| `AuthPort` | The signed-in actor, and `require(scope, { orgId, projectId })`, which throws a 401 or 403 problem |
| `DataSubject` | Registration of `export(orgId, userId)` and `erase(orgId, userId)` for personal data |
| `MailPort` | One named template to one address in `pl` or `en`; a repeated key sends nothing. Not part of `CorePorts`: an app that sends mail adds it |
| `ai` | `deps.ai`, an `AiClient` of `@skribly/core/server/ai` for a model the app runs itself or on its private network, in the development line after 0.3.0 ([local models](/core/local-models/)). It exists only when the app sets `AI_BASE_URL`, so a model feature hides itself without it |

`@skribly/core/ports/fakes` has in-memory fakes of every port for tests:

```ts

const deps = createFakePorts({ now: '2026-11-11T08:00:00Z', auth: { scopes: ['tracker.issues:write'] } })
await createIssue({ title: 'Export fails' }, deps)
expect(deps.events.published.map((entry) => entry.event.type)).toEqual(['issue.created'])
```

Other ports (storage, cache) are added by the first app that needs them.

## Kept in step with the API

`@skribly/core` keeps a copy of the Tracker's OpenAPI description and language files in its tests. The tests check the client and the schemas against the OpenAPI file, and the language parser and webhook signatures against output from the released Tracker. This site builds its [API reference](/tracker/api/) from the same file, and its build fails when the copy drifts.

## Read next

- [Events](/core/events/)
- [How apps connect](/core/connecting/)
- [REST API guide](/tracker/rest-api/)
