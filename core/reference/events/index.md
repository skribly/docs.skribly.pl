# Event catalogue

> Every event type of the public Skribly apps with its payload fields and stability, and the fields of the CloudEvents envelope that carries it.

Generated from the contracts of `@skribly/core` at the tag `v0.3.0` by `scripts/core-reference.mjs`; do not edit by hand.

Every event is a CloudEvents 1.0 envelope whose `type` is short and dot-delimited and whose `source` is `/skribly/<product>`. The guide to sending and reading events is [Events](/core/events/).

## The envelope

`https://core.skribly.pl/schemas/events/envelope.v1.json`

| Field | Type | Required |
| --- | --- | --- |
| `specversion` | `"1.0"` | yes |
| `id` | string | yes |
| `source` | string | yes |
| `time` | string (date-time) | yes |
| `subject` | string | no |
| `datacontenttype` | `"application/json"` | no |
| `dataschema` | string (uri) | no |
| `actor` | string | no |
| `actortype` | one of `user`, `agent`, `app` | no |
| `orgid` | string | no |
| `traceparent` | string | no |
| `tracestate` | string | no |
| `correlationid` | string | no |
| `type` | string | yes |
| `data` | any | yes |

## Types by product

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
