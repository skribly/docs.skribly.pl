# Skribly Tracker API

> Issue tracker of the Skribly ecosystem.

REST API v1 of Skribly Tracker. Authenticate with a personal access token (`Authorization: Bearer <token>`). Tokens carry the `read` ability and, for changing data, `write`. Every answer carries `X-Request-Id` and `Cache-Control: private, no-store`; a person may send 240 requests a minute (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `Retry-After` with 429). The guide at https://docs.skribly.pl/tracker/rest-api/ has curl examples.

Version 1.0.0. Base URL: `/api/v1`, Relative to the host of the Tracker.

## Account

- [Who the token belongs to](https://docs.skribly.pl/tracker/api/operations/whoami/index.md): `GET /me`
- [Change your name or language](https://docs.skribly.pl/tracker/api/operations/updateprofile/index.md): `PATCH /me`
- [People an issue can be assigned to](https://docs.skribly.pl/tracker/api/operations/listusers/index.md): `GET /users`
- [Create a user account (admin)](https://docs.skribly.pl/tracker/api/operations/createuser/index.md): `POST /users`
- [Change your password](https://docs.skribly.pl/tracker/api/operations/changepassword/index.md): `POST /me/password`
- [Your API tokens, never with the token itself](https://docs.skribly.pl/tracker/api/operations/listtokens/index.md): `GET /me/tokens`
- [Create an API token; the token is returned once](https://docs.skribly.pl/tracker/api/operations/createtoken/index.md): `POST /me/tokens`
- [Revoke one of your API tokens](https://docs.skribly.pl/tracker/api/operations/revoketoken/index.md): `DELETE /me/tokens/{id}`
- [Change a user's role (admin)](https://docs.skribly.pl/tracker/api/operations/updateuser/index.md): `PATCH /users/{id}`

## Projects

- [Active projects](https://docs.skribly.pl/tracker/api/operations/listprojects/index.md): `GET /projects`
- [Create a project with the default board columns (admin)](https://docs.skribly.pl/tracker/api/operations/createproject/index.md): `POST /projects`
- [One project with its statuses, labels, types and priorities](https://docs.skribly.pl/tracker/api/operations/getproject/index.md): `GET /projects/{project}`
- [Change the name, description or repository (admin)](https://docs.skribly.pl/tracker/api/operations/updateproject/index.md): `PATCH /projects/{project}`
- [The choices a new issue of the project offers](https://docs.skribly.pl/tracker/api/operations/createmeta/index.md): `GET /projects/{project}/meta`
- [Take a project off the project list; it still opens by key (admin)](https://docs.skribly.pl/tracker/api/operations/archiveproject/index.md): `POST /projects/{project}/archive`
- [Bring an archived project back (admin)](https://docs.skribly.pl/tracker/api/operations/restoreproject/index.md): `POST /projects/{project}/restore`
- [People of a project with their roles](https://docs.skribly.pl/tracker/api/operations/listmembers/index.md): `GET /projects/{project}/members`
- [Statuses of a project in board order](https://docs.skribly.pl/tracker/api/operations/liststatuses/index.md): `GET /projects/{project}/statuses`
- [Add a status at the end of the workflow (admin)](https://docs.skribly.pl/tracker/api/operations/createstatus/index.md): `POST /projects/{project}/statuses`
- [Rename, recategorise and reorder statuses in one go (admin)](https://docs.skribly.pl/tracker/api/operations/updatestatuses/index.md): `PATCH /projects/{project}/statuses`
- [Remove an empty status (admin)](https://docs.skribly.pl/tracker/api/operations/deletestatus/index.md): `DELETE /projects/{project}/statuses/{id}`
- [Labels of a project by name](https://docs.skribly.pl/tracker/api/operations/listlabels/index.md): `GET /projects/{project}/labels`
- [Add a label (admin)](https://docs.skribly.pl/tracker/api/operations/createlabel/index.md): `POST /projects/{project}/labels`
- [Delete a label and take it off its issues (admin)](https://docs.skribly.pl/tracker/api/operations/deletelabel/index.md): `DELETE /projects/{project}/labels/{id}`
- [Issue types](https://docs.skribly.pl/tracker/api/operations/listissuetypes/index.md): `GET /issue-types`
- [Priorities; default marks the one a new issue gets](https://docs.skribly.pl/tracker/api/operations/listpriorities/index.md): `GET /priorities`
- [The projects changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)](https://docs.skribly.pl/tracker/api/operations/syncprojects/index.md): `GET /sync/projects`

## Issues

- [Filtered, paginated issues (mine is assignee=me and status=open)](https://docs.skribly.pl/tracker/api/operations/listissues/index.md): `GET /issues`
- [Create an issue](https://docs.skribly.pl/tracker/api/operations/createissue/index.md): `POST /issues`
- [One issue with comments and attachments](https://docs.skribly.pl/tracker/api/operations/getissue/index.md): `GET /issues/{issue}`
- [Delete an issue (admin or reporter)](https://docs.skribly.pl/tracker/api/operations/deleteissue/index.md): `DELETE /issues/{issue}`
- [Change the fields sent](https://docs.skribly.pl/tracker/api/operations/updateissue/index.md): `PATCH /issues/{issue}`
- [Upload an attachment](https://docs.skribly.pl/tracker/api/operations/attach/index.md): `POST /issues/{issue}/attachments`
- [Download an attachment](https://docs.skribly.pl/tracker/api/operations/downloadattachment/index.md): `GET /attachments/{id}`
- [Text search across all statuses; an exact key comes first](https://docs.skribly.pl/tracker/api/operations/search/index.md): `GET /search`
- [The changes made to an issue, oldest first, paginated like the issue list](https://docs.skribly.pl/tracker/api/operations/issuehistory/index.md): `GET /issues/{issue}/history`
- [A short summary of an issue suggested by the local model, never stored](https://docs.skribly.pl/tracker/api/operations/summariseissue/index.md): `GET /issues/{issue}/summary`
- [Open issues that may be the same as a new one, found by the local model, never acted on](https://docs.skribly.pl/tracker/api/operations/similarissues/index.md): `POST /issues/similar`
- [The issues changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)](https://docs.skribly.pl/tracker/api/operations/syncissues/index.md): `GET /sync/issues`

## Workflow

- [Statuses the issue can move to; current marks the present one](https://docs.skribly.pl/tracker/api/operations/statuses/index.md): `GET /issues/{issue}/transitions`
- [Change the status](https://docs.skribly.pl/tracker/api/operations/setstatus/index.md): `POST /issues/{issue}/transitions`
- [Assign to me, a user (id or e-mail), or nobody (null)](https://docs.skribly.pl/tracker/api/operations/assign/index.md): `POST /issues/{issue}/assign`
- [Move an issue on the board to a status and a position](https://docs.skribly.pl/tracker/api/operations/moveissue/index.md): `POST /issues/{issue}/move`
- [Watch an issue; watching it already changes nothing](https://docs.skribly.pl/tracker/api/operations/watchissue/index.md): `POST /issues/{issue}/watch`
- [Stop watching an issue; not watching it changes nothing](https://docs.skribly.pl/tracker/api/operations/unwatchissue/index.md): `DELETE /issues/{issue}/watch`

## Comments

- [Comments, oldest first](https://docs.skribly.pl/tracker/api/operations/listcomments/index.md): `GET /issues/{issue}/comments`
- [Add a Markdown comment](https://docs.skribly.pl/tracker/api/operations/comment/index.md): `POST /issues/{issue}/comments`
- [Delete a comment (its author or an admin)](https://docs.skribly.pl/tracker/api/operations/deletecomment/index.md): `DELETE /comments/{id}`
- [The comments of an issue changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)](https://docs.skribly.pl/tracker/api/operations/synccomments/index.md): `GET /sync/issues/{issue}/comments`

## Time

- [Logged time](https://docs.skribly.pl/tracker/api/operations/listtimeentries/index.md): `GET /issues/{issue}/time-entries`
- [Log time](https://docs.skribly.pl/tracker/api/operations/logtime/index.md): `POST /issues/{issue}/time-entries`
- [Activities for time entries](https://docs.skribly.pl/tracker/api/operations/activities/index.md): `GET /time-activities`

## Webhooks

- [List webhooks (admin)](https://docs.skribly.pl/tracker/api/operations/listwebhooks/index.md): `GET /webhooks`
- [Add a webhook (admin); the secret is returned once](https://docs.skribly.pl/tracker/api/operations/createwebhook/index.md): `POST /webhooks`
- [One webhook (admin)](https://docs.skribly.pl/tracker/api/operations/getwebhook/index.md): `GET /webhooks/{id}`
- [Remove a webhook (admin)](https://docs.skribly.pl/tracker/api/operations/deletewebhook/index.md): `DELETE /webhooks/{id}`
- [Change the fields sent (admin); the secret is never returned again](https://docs.skribly.pl/tracker/api/operations/updatewebhook/index.md): `PATCH /webhooks/{id}`
- [The delivery log of a webhook, newest first (admin)](https://docs.skribly.pl/tracker/api/operations/listwebhookdeliveries/index.md): `GET /webhooks/{id}/deliveries`
- [Send a signed ping now and answer with its result (admin)](https://docs.skribly.pl/tracker/api/operations/testwebhook/index.md): `POST /webhooks/{id}/test`

## Agents

- [The agent sessions of an issue, newest first, each with its plan and its last activity](https://docs.skribly.pl/tracker/api/operations/listagentsessions/index.md): `GET /issues/{issue}/agent-sessions`
- [Start an agent session on an issue; the person assigned stays the assignee](https://docs.skribly.pl/tracker/api/operations/startagentsession/index.md): `POST /issues/{issue}/agent-sessions`
- [Add an activity entry; `waiting` moves the session to waiting, any other kind to working](https://docs.skribly.pl/tracker/api/operations/postagentactivity/index.md): `POST /agent-sessions/{session}/activity`
- [Replace the plan of an agent session](https://docs.skribly.pl/tracker/api/operations/updateagentplan/index.md): `PUT /agent-sessions/{session}/plan`
- [End an agent session with its outcome](https://docs.skribly.pl/tracker/api/operations/finishagentsession/index.md): `POST /agent-sessions/{session}/finish`
- [Delegate an issue to an installed agent, or take the delegate away with null](https://docs.skribly.pl/tracker/api/operations/delegateissue/index.md): `POST /issues/{issue}/delegate`
