# Katalog zdarzeń

> Każdy typ zdarzenia publicznych aplikacji Skribly z polami danych i stabilnością oraz pola koperty CloudEvents, która go niesie.

Wygenerowane z kontraktów `@skribly/core` w tagu `v0.3.0` przez `scripts/core-reference.mjs`; nie edytuj ręcznie. Nazwy pól, tytuły schematów i tabele katalogu są po angielsku, tak jak w kontraktach.

Każde zdarzenie to koperta CloudEvents 1.0, której `type` jest krótki i rozdzielony kropkami, a `source` to `/skribly/<product>`. Przewodnik po wysyłaniu i czytaniu zdarzeń to [Zdarzenia](/pl/core/events/).

## Koperta

`https://core.skribly.pl/schemas/events/envelope.v1.json`

| Pole | Typ | Wymagane |
| --- | --- | --- |
| `specversion` | `"1.0"` | tak |
| `id` | string | tak |
| `source` | string | tak |
| `time` | string (date-time) | tak |
| `subject` | string | nie |
| `datacontenttype` | `"application/json"` | nie |
| `dataschema` | string (uri) | nie |
| `actor` | string | nie |
| `actortype` | jedna z wartości `user`, `agent`, `app` | nie |
| `orgid` | string | nie |
| `traceparent` | string | nie |
| `tracestate` | string | nie |
| `correlationid` | string | nie |
| `type` | string | tak |
| `data` | dowolny | tak |

## Typy według produktu

### tracker

| Type | Payload | Fields | Stability |
| --- | --- | --- | --- |
| `issue.created` | Issue created | `issueId`, `issueKey`, `projectId`, `type`, `statusId`, `statusCategory`, `priority`, `assigneeId`, `reporterId`, `parentKey` | stable |
| `issue.updated` | Issue updated | `issueId`, `issueKey`, `projectId`, `type`, `statusId`, `statusCategory`, `priority`, `assigneeId`, `reporterId`, `parentKey`, `changes`, `updatedFrom` | stable |
| `issue.deleted` | Issue deleted | `issueId`, `issueKey`, `projectId` | stable |
| `comment.created` | Comment created | `issueId`, `issueKey`, `projectId`, `commentId`, `authorId` | stable |
| `project.created` | Project created | `projectId`, `projectKey`, `workspaceId` | stable |
| `project.updated` | Project updated | `projectId`, `projectKey`, `workspaceId`, `changes` | stable |
| `project.archived` | Project archived | `projectId`, `projectKey`, `workspaceId` | stable |
| `project.deleted` | Project deleted | `projectId`, `projectKey`, `workspaceId` | stable |
| `status.created` | Status created | `statusId`, `projectId`, `category`, `position` | stable |
| `status.updated` | Status updated | `statusId`, `projectId`, `category`, `position`, `changes` | stable |
| `status.deleted` | Status deleted | `statusId`, `projectId`, `replacementStatusId` | stable |
| `label.created` | Label created | `labelId`, `projectId` | stable |
| `label.updated` | Label updated | `labelId`, `projectId`, `changes` | stable |
| `label.deleted` | Label deleted | `labelId`, `projectId` | stable |
| `time_entry.created` | Time entry created | `entryId`, `issueKey`, `projectId`, `userId`, `date`, `hours`, `activity` | stable |
| `time_entry.updated` | Time entry updated | `entryId`, `issueKey`, `projectId`, `userId`, `date`, `hours`, `activity`, `changes` | stable |
| `time_entry.deleted` | Time entry deleted | `entryId`, `issueKey`, `projectId` | stable |
| `agent_session.started` | Agent session started on an issue | `sessionId`, `issueKey`, `projectId`, `startedAt` | stable |
| `agent_session.activity` | Agent session activity on an issue | `sessionId`, `issueKey`, `projectId`, `activity`, `at` | stable |
| `agent_session.finished` | Agent session finished on an issue | `sessionId`, `issueKey`, `projectId`, `outcome`, `durationSeconds`, `finishedAt` | stable |

### agent

| Type | Payload | Fields | Stability |
| --- | --- | --- | --- |
| `agent.session.started` | Agent session started | `sessionId`, `projectId?`, `issueKey?`, `model?`, `userId?`, `startedAt` | stable |
| `agent.session.finished` | Agent session finished | `sessionId`, `projectId?`, `issueKey?`, `outcome`, `summary?`, `durationSeconds`, `finishedAt` | stable |
