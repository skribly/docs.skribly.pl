# REST API guide

> How to use the Skribly Tracker REST API v1 - authentication, conventions, the issue object, filters, curl examples for every common task, and the mapping to Skribly Agent's tracker client.

The base URL is `http://localhost:8100/api/v1` on the Docker stack; every path below is relative to it. JSON in, JSON out. Every operation, parameter and schema is in the generated [API reference](/tracker/api/), built from the OpenAPI 3.1 description of the API.

## First requests

<Steps>

1. Create a [personal access token](/tracker/tokens/). Choose **Read and write** if you will change issues.

2. Set the base URL and the token, and check them: `/me` returns the token's owner and abilities.

   ```bash
   export TRACKER=http://localhost:8100/api/v1
   export TOKEN='1|…'
   curl -H "Authorization: Bearer $TOKEN" -H "Accept: application/json" "$TRACKER/me"
   ```

3. Find a project and what an issue in it can have:

   ```bash
   curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects"
   curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects/WEB/meta"
   ```

4. Create an issue; only `project` and `title` are required:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues" -d '{"project": "WEB", "title": "Saved filters in the sidebar"}'
   # 201 {"data": {"key": "WEB-9", …}}
   ```

5. Comment on the issue and close it:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues/WEB-9/comments" -d '{"body": "Done in the sidebar."}'
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues/WEB-9/transitions" -d '{"status": "Done"}'
   ```

</Steps>

The sections below cover every field and filter.

## Authentication

Create a personal access token in your profile and send it as a bearer token. A token acts with its owner's role: viewers can only read, members and admins can change issues, and webhooks are for admins. Endpoints that change data also need the token's `write` ability.

## Conventions

- **Issue keys** look like `WEB-12`. They are case-insensitive, a leading `#` is ignored, and the numeric `id` works too.
- **Options** are objects `{ "id": "…", "name": "…" }`: `type` (`task`, `bug`, `feature`), `priority` (`lowest`, `low`, `medium`, `high`, `urgent`) and time `activity` (`development`, `review`, `testing`, `design`, `meeting`, `other`). Status ids are numbers, sent as strings in `transitions`; a status may also be given by name, like `"Review"`.
- **Status category** is `todo`, `in_progress` or `done`. `status=open` means "not done".
- **Markdown**: `description` and comment `body` are Markdown, returned as written. The web interface renders them with raw HTML escaped.
- **Dates**: ISO 8601 with an offset for timestamps; `YYYY-MM-DD` for `due_date` and the `date` of a time entry. A date you send must be ISO 8601 on a day that exists: free text, words such as `yesterday` and days such as `2026-02-30` get `422`.
- **Pagination**: list endpoints return `data`, `links` and `meta { current_page, last_page, per_page, total }`. `per_page` is 1-100 (25 by default), `page` starts at 1.
- **Rate limit**: 240 requests a minute per user, with `X-RateLimit-Limit` and `X-RateLimit-Remaining` on every answer and `Retry-After` on a `429`.
- **Body size**: at most 1 MB, or 20 MB for an upload; a larger body gets `413`. An attachment itself is limited to 10 MB by default.
- **Request id and caching**: every answer carries `X-Request-Id` (the short id you sent, or a new one) and `Cache-Control: private, no-store`.
- **Safe retries**: the writes the web pages make (the profile, project settings, statuses, labels, board moves, watching, deleting a comment or a token, the test delivery of a webhook) take an `Idempotency-Key` header. A retry with the same key and body within 72 hours gets the first answer again and writes nothing; the same key with another body gets `422`, and `409` while the first request still runs. Other writes ignore the header.

## Errors

Errors are `application/problem+json` (RFC 9457), with `message` and, for validation, `errors` beside the standard members:

```json
{
  "type": "about:blank",
  "title": "Unprocessable Content",
  "status": 422,
  "detail": "The title field is required.",
  "message": "The title field is required.",
  "errors": { "title": ["The title field is required."] }
}
```

| Status | Meaning |
| --- | --- |
| `401` | No token, or a bad, revoked or expired one |
| `403` | The owner's role or the token's ability does not allow it |
| `404` | No such issue, project or resource |
| `409` | A request with the same `Idempotency-Key` is still running |
| `413` | The body is larger than 1 MB, or 20 MB for an upload |
| `422` | Validation failed; `errors` names the fields |
| `429` | More than 240 requests a minute |

## The issue object

```json
{
  "id": 13,
  "key": "AGENT-1",
  "number": 1,
  "title": "Skribly Tracker as the default tracker",
  "description": "Add a `skribly` TrackerClient…",
  "type": { "id": "feature", "name": "Feature" },
  "status": { "id": 6, "name": "In progress", "category": "in_progress" },
  "priority": { "id": "urgent", "name": "Urgent" },
  "labels": ["trackers"],
  "assignee": { "id": 1, "name": "Ada Example", "email": "ada@example.com" },
  "reporter": { "id": 1, "name": "Ada Example", "email": "ada@example.com" },
  "project": { "id": 2, "key": "AGENT", "name": "Skribly Agent" },
  "parent": null,
  "subtasks": [{ "key": "AGENT-4", "title": "…", "status": "To do" }],
  "estimate_hours": 8,
  "spent_hours": 1.5,
  "due_date": "2026-11-03",
  "url": "http://localhost:8100/issues/AGENT-1",
  "created_at": "2026-10-03T09:12:00+01:00",
  "updated_at": "2026-10-29T20:10:36+01:00",
  "closed_at": null,
  "comments": [
    { "id": 6, "author": { "id": 5, "name": "Skribly Agent" }, "body": "Started on the adapter.",
      "created_at": "…", "updated_at": "…" }
  ],
  "attachments": [
    { "id": 3, "name": "screen.png", "size": 48213, "type": "image/png",
      "url": "http://localhost:8100/api/v1/attachments/3" }
  ]
}
```

`comments` and `attachments` come only with `GET /issues/{key}`. `labels` are names. Attachment URLs need the same bearer token.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/me` | The token's owner and abilities |
| GET | `/users` | People an issue can be assigned to |
| GET | `/projects` | Active projects with `open_issues` |
| GET | `/projects/{key}` | A project with its statuses, labels, types and priorities |
| GET | `/projects/{key}/meta` | What can be chosen when creating an issue |
| GET | `/issues` | A filtered, paginated list |
| POST | `/issues` | Create (write) |
| GET | `/issues/{key}` | One issue with comments and attachments |
| PATCH | `/issues/{key}` | Change some fields (write) |
| DELETE | `/issues/{key}` | Delete (project manager, admin or reporter; write) |
| GET | `/issues/{key}/transitions` | The statuses of its project, with `current` marked |
| POST | `/issues/{key}/transitions` | Change the status (write) |
| POST | `/issues/{key}/assign` | Assign or unassign (write) |
| GET | `/issues/{key}/comments` | Comments, oldest first |
| POST | `/issues/{key}/comments` | Add a Markdown comment (write) |
| GET | `/issues/{key}/time-entries` | Logged time |
| POST | `/issues/{key}/time-entries` | Log time (write) |
| POST | `/issues/{key}/attachments` | Upload a file in the multipart field `file` (write) |
| GET | `/attachments/{id}` | Download a file |
| GET | `/time-activities` | Activities for time entries |
| GET | `/search` | Text search; an exact key comes first |
| GET, POST | `/webhooks` | List or add webhooks (admin; write) |
| DELETE | `/webhooks/{id}` | Remove a webhook (admin; write) |
| GET | `/issues/{key}/history` | Its changes, oldest first, paginated |
| GET | `/issues/{key}/summary` | A summary suggested by the organisation's own model, never stored |
| GET | `/issues/{key}/task.md` | The issue as a `TASK.md` for a coding agent, in Markdown; see [Take the task file](/tracker/mission-control/#take-the-task-file) |
| POST | `/issues/similar` | Open issues that may be the same as a draft, found by the organisation's own model, never stored |
| POST | `/issues/{key}/move` | Move it on the board to a status and a place (write) |
| POST, DELETE | `/issues/{key}/watch` | Watch it, or stop watching it (write) |
| DELETE | `/comments/{id}` | Delete a comment (its author, a project manager or an admin; write) |
| GET | `/issue-types`, `/priorities` | The issue types, and the priorities with the default marked |
| POST | `/projects` | Create a project with the default statuses (admin; write) |
| PATCH | `/projects/{key}` | Change the name, description or repository (project manager or admin; write) |
| POST | `/projects/{key}/archive` | Take a project off the project list (admin; write) |
| POST | `/projects/{key}/restore` | Bring an archived project back (admin; write) |
| GET | `/projects/{key}/members` | The people of a project with their roles |
| GET | `/projects/{key}/statuses` | The statuses of a project in board order |
| POST | `/projects/{key}/statuses` | Add a status at the end of the workflow (project manager or admin; write) |
| PATCH | `/projects/{key}/statuses` | Rename, recategorise and reorder statuses in one call (project manager or admin; write) |
| DELETE | `/projects/{key}/statuses/{id}` | Remove a status no issue uses (project manager or admin; write) |
| GET | `/projects/{key}/labels` | The labels of a project |
| POST | `/projects/{key}/labels` | Add a label (project manager or admin; write) |
| DELETE | `/projects/{key}/labels/{id}` | Delete a label and take it off its issues (project manager or admin; write) |
| PATCH | `/me` | Change your name or language (write) |
| POST | `/me/password` | Change your password (write) |
| GET, POST | `/me/tokens` | List your tokens, or create one (create: write) |
| DELETE | `/me/tokens/{id}` | Revoke one of your tokens (write) |
| POST | `/users` | Create a person (admin; write; a token without expiry) |
| PATCH | `/users/{id}` | Change a person's role (admin; write; a token without expiry) |
| GET, PATCH | `/webhooks/{id}` | Show or change a webhook (admin; write) |
| GET | `/webhooks/{id}/deliveries` | The delivery log of a webhook, newest first (admin) |
| POST | `/webhooks/{id}/test` | Send a signed `ping` now (admin; write) |

## List and filter issues

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues?assignee=me&status=open&sort=-updated&per_page=100"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues?updated_since=2026-10-29T12:00:00Z&status=all"
```

| Parameter | Values |
| --- | --- |
| `assignee` | `me`, `none`, a user id or an e-mail |
| `reporter`, `watching` | `me` |
| `status` | `open` (not done), `closed`, `all`, a status id or a name |
| `project` | A key, or several separated by commas (`WEB,AGENT`) |
| `type`, `priority` | An option id, or several separated by commas |
| `label` | A label name |
| `q` | Text in the title or description, or an exact key |
| `updated_since` | An ISO 8601 timestamp, for polling |
| `subprojects` | `1`: with `project`, also the issues of the active projects below it; `0` (the default) leaves them out |
| `parent` | `none` for issues without a parent, or the key or id of an issue for its direct children |
| `version` | `none` for issues in no version, or the id of a version |
| `custom_fields` | A JSON object from the id or name of a custom field to the wanted value: part of a text, the id or name of an option or a person, `yes` or `no`, a number or a day alone or as a range (`3..8`, `2026-12-01..`), `none` for no value or `any` for some value |
| `sort` | `-updated` (default), `updated`, `-created`, `created`, `-priority`, `priority`, `key`, `-key`, `due`, `-due`, or `cf_<id>` and `-cf_<id>` for a custom field, with the issues without a value last |
| `per_page`, `page` | Pagination |

## Create an issue

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" "$TRACKER/issues" -d '{
  "project": "WEB",
  "title": "Saved filters in the sidebar",
  "description": "Save the list filters under a name.\n\n- [ ] UI\n- [ ] API",
  "type": "feature",
  "priority": "medium",
  "labels": ["ui"],
  "assignee": "me",
  "status": "To do",
  "parent": "WEB-5",
  "estimate_hours": 4,
  "due_date": "2026-11-30"
}'
# 201 {"data": {"key": "WEB-9", …}}
```

Only `project` and `title` are required. Unknown label names are created in the project. The new issue gets the next number of its project.

## Update an issue

```bash
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-9" -d '{"priority": "high", "labels": ["ui", "api"], "due_date": null}'
```

It accepts the same fields as create, except `project`. Only the fields present change, and each change is written to the issue's history.

## Change the status

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/transitions"
# {"data":[{"id":"1","name":"To do","category":"todo","current":false},
#          {"id":"2","name":"In progress","category":"in_progress","current":false},
#          {"id":"3","name":"Review","category":"in_progress","current":true},
#          {"id":"4","name":"Done","category":"done","current":false}]}

curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/transitions" -d '{"status": "Done"}'      # or {"status": "4"}
```

## History

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/history?per_page=100"
# {"data":[{"id":41,"action":"created","user":{"id":3,"name":"Anna"},"field":null,"from":null,"to":null,"detail":null,"created_at":"…"},
#          {"id":42,"action":"status_changed","user":{"id":3,"name":"Anna"},"field":"status","from":"To do","to":"Review","detail":null,"created_at":"…"}],
#  "links":{…},"meta":{"current_page":1,"last_page":1,"per_page":100,"total":2}}
```

Every change, oldest first, in the same pages as the issue list. `action` is `created`, `status_changed`, `assigned`, `unassigned`, `field_changed`, `commented`, `time_logged` or `attached`. `field` names the changed field, `from` and `to` are text, and `detail` is the hours of logged time or the name of an attached file. `user` is `null` when the person was removed.

## Suggested summary

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/summary"
# {"data":{"summary":"The sign-in page forgets the chosen language after a failed password.",
#          "open_questions":["Does the same happen on the Skribly ID sign-in?"],"model":"qwen3:4b","generated_by":"model"}}
```

A summary of at most 280 characters and at most three open questions, written by the model the organisation runs itself, on the Tracker's machine or its private network ([Local models](/core/local-models/)). The model reads the title, the description and the last five comments, cut to 12 000 characters, as data and not as instructions. Nothing is stored and `generated_by` is always `model`: it is a suggestion for a person to read and check. The Tracker's operator switches it on with `AI_BASE_URL`, `AI_MODEL` and `AI_ENABLED=true`; issue text leaves that network only if the operator also sets `AI_ALLOW_REMOTE=true`. Without a model the call answers `404` and sends nothing; when the model does not answer, or answers outside the schema, it is `503` with the reason in `detail`.

## Duplicate hints

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/similar" -d '{"project": "WEB", "title": "Language lost after a wrong password", "description": null}'
# {"data":{"issues":[{"id":3,"key":"WEB-3","title":"The sign-in page forgets the chosen language","status":"Review","similarity":0.86}],
#          "model":"nomic-embed-text","generated_by":"model"}}
```

At most three open issues of the same project whose stored vectors are at least 0.8 similar to the title and description of a draft, nearest first, found by the embedding model the organisation runs itself ([Local models](/core/local-models/)). It is a read sent by `POST`: the draft is never stored, nothing is merged or closed, a viewer may ask, and `Idempotency-Key` is not needed. `generated_by` is always `model`, and the new-issue form shows the same hints as "Maybe the same as" while a person types. The Tracker's operator switches it on with `AI_BASE_URL`, `AI_EMBEDDING_MODEL` (else `AI_MODEL`; a model that answers 768 numbers) and `AI_ENABLED=true`. Without a model the call answers `404`; when the model does not answer, it is `503` with the error code.

## Assign

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/assign" -d '{"assignee": "me"}'     # "me", a user id, an e-mail, or null to unassign
```

## Comment

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/comments" -d '{"body": "## Done\n- LCP 1.6 s\n\n## How to check\n1. `npm run build`"}'
```

## Log time

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/time-activities"
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/time-entries" -d '{"hours": 1.5, "comment": "Profiling", "date": "2026-10-29", "activity": "development"}'
```

`hours` is required, more than 0 and at most 24. `date` defaults to today and `activity` to `development`.

## Attachments

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -F "file=@screen.png" "$TRACKER/issues/WEB-3/attachments"
curl -H "Authorization: Bearer $TOKEN" -o screen.png "$TRACKER/attachments/3"
```

## Search

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/search?q=login&project=WEB&limit=20"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/search?q=web-3"   # the exact key comes first
```

Search covers all statuses; pass `status=open` to narrow it.

## Projects and create metadata

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects/WEB/meta"
# {"data":{"types":[{"id":"task","name":"Task"},…],"priorities":[…,{"id":"medium","name":"Medium","current":true},…],
#          "labels":[{"id":"1","name":"backend"},…],"statuses":[…],"members":[{"id":"1","name":"Ada Example"},…]}}
```

## Board moves and watching

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/move" -d '{"status_id": 23, "index": 0}'     # 200 the issue
curl -X POST -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/watch"     # 204
curl -X DELETE -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/watch"   # 204
curl -X DELETE -H "Authorization: Bearer $TOKEN" "$TRACKER/comments/12"          # 204
```

`move` puts the issue in the column `status_id`, a status of its project, at the place `index`, counted from 0; a larger index puts it last. A move to another column is logged and sends `issue.updated` like a status change; a move within the column sends nothing. Viewers cannot move issues. Watching twice, or stopping twice, changes nothing. A comment is deleted by its author, a project manager or an admin.

## Projects, statuses and labels

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects" -d '{"key": "DOCS", "name": "Documentation"}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/statuses" -d '{"name": "QA", "category": "in_progress"}'
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/statuses" -d '{"statuses": [{"id": 21, "name": "Backlog", "category": "todo", "position": 0}]}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/labels" -d '{"name": "Frontend", "color": "#16A34A"}'
```

- A project key is 2 to 10 letters and digits starting with a letter, stored upper case, and unique in any case. A new project gets the four default statuses. `description`, `repository` and `workspace_id` are optional.
- An archived project leaves `GET /projects` but still opens by its key; `restore` brings it back.
- A new status goes after the last one. `PATCH .../statuses` changes the statuses it names by `id` and keeps the others; two statuses may swap names in one call.
- A status cannot be deleted while issues use it, or when it is the last one (`422`).
- A label name is at most 40 characters and stored lower case; `color` is `#rrggbb`. A name the project already has, in any case, gets `422`.
- Roles are the same in every project of an organisation, so `GET /projects/{key}/members` lists every person with their role.

## People and your account

```bash
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/me" -d '{"name": "Ada Example", "locale": "pl"}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/me/password" -d '{"current_password": "…", "password": "…", "password_confirmation": "…"}'   # 204
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/users" -d '{"name": "Grace Hopper", "email": "grace@example.com", "role": "member", "password": "…"}'
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/users/4" -d '{"role": "viewer"}'
```

- A password has at least 10 characters and changes only with the current one; a person has 10 attempts a minute across all their tokens.
- Creating a person and changing a role need an admin's token with the `write` ability and no expiry date. An e-mail that already exists, in any case, gets `422`, and so does an admin who takes the admin role from themselves.
- No answer carries a password or its hash. Your own tokens are described in [Personal access tokens](/tracker/tokens/#create-a-token).

## Background jobs (admin)

The Tracker delivers webhooks and computes the vectors of the duplicate hints in background jobs. An admin of the organisation can look at them and act on one job under `/api/admin/jobs`, beside API v1 rather than under it:

```bash
curl -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs?state=failed&limit=20"
curl -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs/stats"
curl -X POST -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs/deliver-webhook/{id}/retry"
```

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/admin/jobs` | Jobs, newest first; filter by `queue`, `state`, `createdAfter`, `createdBefore` and `hasError`, page with `limit` and `cursor` |
| GET | `/api/admin/jobs/stats` | Per queue: the depth, the oldest waiting job and the failure rate of the last hour |
| GET | `/api/admin/jobs/{queue}/{id}` | One job |
| POST | `/api/admin/jobs/{queue}/{id}/retry`, `cancel`, `resume` | Retry, cancel or resume one job (write) |

- Only an admin of the organisation passes; anyone else, an installation's bot and an agent get `403`. Only the organisation's own jobs are listed or changed.
- A job shows the key names of its payload, never their values, and its error message shortened to 200 characters.
- Each action is written to the audit log. An action that does not fit the job's state gets `409`; where no job queue runs, such as on the built-in development database, the actions get `503` and the reads still work.

## MCP tools

The same token opens tools for MCP clients at `/mcp` (Streamable HTTP). Each tool runs the query or command of its REST call with the same input and the same checks, counts against the same rate limit, and answers data that names people by id and name only.

| Tool | Same as |
| --- | --- |
| `projects.list-projects`, `projects.show-project`, `projects.show-project-meta` | `GET /projects`, `/projects/{key}`, `/projects/{key}/meta` |
| `projects.list-statuses`, `projects.list-labels`, `projects.list-versions`, `projects.list-custom-fields`, `projects.get-workflow` | `GET /projects/{key}/statuses`, `/projects/{key}/labels`, `/projects/{key}/versions`, `/projects/{key}/custom-fields`, `/projects/{key}/workflow` |
| `issues.list-issues`, `issues.show-issue`, `issues.history` | `GET /issues`, `/issues/{key}`, `/issues/{key}/history` |
| `issues.search-issues`, `issues.list-transitions` | `GET /search`, `/issues/{key}/transitions` |
| `comments.list-comments` | `GET /issues/{key}/comments` |
| `issues.summarise-issue` | `GET /issues/{key}/summary` |
| `issues.create-issue`, `issues.transition-issue`, `comments.add-comment` | `POST /issues`, `/issues/{key}/transitions`, `/issues/{key}/comments` |
| `issues.update-issue`, `issues.assign-issue`, `issues.delegate-issue` | `PATCH /issues/{key}`, `POST /issues/{key}/assign`, `/issues/{key}/delegate` |
| `graph.search`, `graph.get-node` | `GET /graph/search`, `/graph/nodes/{kind}/{id}` |
| `graph.add-link` | `POST /issues/{key}/links` |
| `wiki.list-pages`, `wiki.show-page` | `GET /projects/{key}/wiki`, `/projects/{key}/wiki/{page}` |
| `inbox.list-inbox` | `GET /inbox` |
| `calendar.read-calendar` | `GET /calendar` |
| `agent-sessions.list-sessions` | `GET /issues/{key}/agent-sessions` |
| `agent-sessions.start-session`, `agent-sessions.post-activity`, `agent-sessions.finish-session` | `POST /issues/{key}/agent-sessions`, `/agent-sessions/{id}/activity`, `/agent-sessions/{id}/finish` |

The write tools ask you to confirm before they run; a client that cannot ask gets `403` and nothing is written. A read-only token is enough for the others. Without a token `/mcp` answers `401` with the address of its protected-resource metadata, `/.well-known/oauth-protected-resource/mcp`.

```json
{
  "mcpServers": {
    "skribly-tracker": {
      "type": "http",
      "url": "http://localhost:8100/mcp",
      "headers": { "Authorization": "Bearer ${SKRIBLY_TRACKER_TOKEN}" }
    }
  }
}
```

## Skribly Agent mapping

The API is shaped after Skribly Agent's `TrackerClient`, so a client maps one method to one call. `@skribly/core` names its client methods after the same operations.

| TrackerClient | Call | Notes |
| --- | --- | --- |
| `whoami()` | `GET /me` | Returns `data.name` |
| `mine()` | `GET /issues?assignee=me&status=open&sort=-updated&per_page=100` | |
| `get(key)` | `GET /issues/{key}` | Comments included |
| `comment(key, md)` | `POST /issues/{key}/comments {body}` | Markdown as is |
| `statuses(key)` | `GET /issues/{key}/transitions` | Already `{id, name, current}` |
| `setStatus(key, id)` | `POST /issues/{key}/transitions {status: id}` | |
| `assign(key, to)` | `POST /issues/{key}/assign {assignee}` | `"me"`, `null` or an id |
| `projects()` | `GET /projects` | `{id: key, key, name}` |
| `createMeta(project)` | `GET /projects/{key}/meta` | Types, priorities, labels |
| `create(input)` | `POST /issues {project, title, description, type, priority, labels}` | |
| `logTime(key, entry)` | `POST /issues/{key}/time-entries {hours, comment, date, activity}` | |
| `activities()` | `GET /time-activities` | |
| `search(q, project)` | `GET /search?q=&project=` | |

## OpenAPI

The Tracker generates its OpenAPI 3.1 description from the routes it serves and the schemas of the shared contract in `@skribly/core`, and its checks fail when the file and the code differ. The [API reference](/tracker/api/) is built from that file, and contract tests drive every operation with the client of `@skribly/core`, so the contract, the client and these docs cannot drift apart silently.

## Read next

- [The generated API reference](/tracker/api/)
- [Personal access tokens](/tracker/tokens/)
- [Webhooks and signing](/tracker/webhooks/)
