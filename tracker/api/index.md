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
- [The signed-in person's inbox, agent_waiting first, then by reason and newest first](https://docs.skribly.pl/tracker/api/operations/listinbox/index.md): `GET /inbox`
- [Mark one inbox item read; an item already read keeps its first read time](https://docs.skribly.pl/tracker/api/operations/markinboxitemread/index.md): `POST /inbox/{item}/read`
- [Mark every unread item of the person's inbox read](https://docs.skribly.pl/tracker/api/operations/markinboxread/index.md): `POST /inbox/read`

## Projects

- [Active projects](https://docs.skribly.pl/tracker/api/operations/listprojects/index.md): `GET /projects`
- [Create a project with the default board columns (admin)](https://docs.skribly.pl/tracker/api/operations/createproject/index.md): `POST /projects`
- [One project with its statuses, labels, types and priorities](https://docs.skribly.pl/tracker/api/operations/getproject/index.md): `GET /projects/{project}`
- [Change the name, description, repository or parent (admin)](https://docs.skribly.pl/tracker/api/operations/updateproject/index.md): `PATCH /projects/{project}`
- [The choices a new issue of the project offers](https://docs.skribly.pl/tracker/api/operations/createmeta/index.md): `GET /projects/{project}/meta`
- [Take a project off the project list; it still opens by key (admin)](https://docs.skribly.pl/tracker/api/operations/archiveproject/index.md): `POST /projects/{project}/archive`
- [Bring an archived project back (admin)](https://docs.skribly.pl/tracker/api/operations/restoreproject/index.md): `POST /projects/{project}/restore`
- [People who see a project, with their roles in the organisation](https://docs.skribly.pl/tracker/api/operations/listmembers/index.md): `GET /projects/{project}/members`
- [Statuses of a project in board order](https://docs.skribly.pl/tracker/api/operations/liststatuses/index.md): `GET /projects/{project}/statuses`
- [Add a status at the end of the workflow (admin)](https://docs.skribly.pl/tracker/api/operations/createstatus/index.md): `POST /projects/{project}/statuses`
- [Rename, recategorise and reorder statuses in one go (admin)](https://docs.skribly.pl/tracker/api/operations/updatestatuses/index.md): `PATCH /projects/{project}/statuses`
- [Remove an empty status (admin)](https://docs.skribly.pl/tracker/api/operations/deletestatus/index.md): `DELETE /projects/{project}/statuses/{id}`
- [Labels of a project by name](https://docs.skribly.pl/tracker/api/operations/listlabels/index.md): `GET /projects/{project}/labels`
- [Add a label (admin)](https://docs.skribly.pl/tracker/api/operations/createlabel/index.md): `POST /projects/{project}/labels`
- [Delete a label and take it off its issues (admin)](https://docs.skribly.pl/tracker/api/operations/deletelabel/index.md): `DELETE /projects/{project}/labels/{id}`
- [Versions of a project with their progress, by due date](https://docs.skribly.pl/tracker/api/operations/listversions/index.md): `GET /projects/{project}/versions`
- [Add a version (admin)](https://docs.skribly.pl/tracker/api/operations/createversion/index.md): `POST /projects/{project}/versions`
- [Delete a version that has no issues (admin)](https://docs.skribly.pl/tracker/api/operations/deleteversion/index.md): `DELETE /projects/{project}/versions/{id}`
- [Change, lock, close or reopen a version (admin)](https://docs.skribly.pl/tracker/api/operations/updateversion/index.md): `PATCH /projects/{project}/versions/{id}`
- [Custom fields of a project, in their order](https://docs.skribly.pl/tracker/api/operations/listcustomfields/index.md): `GET /projects/{project}/custom-fields`
- [Add a custom field (admin)](https://docs.skribly.pl/tracker/api/operations/createcustomfield/index.md): `POST /projects/{project}/custom-fields`
- [Delete a custom field and its values on every issue (admin)](https://docs.skribly.pl/tracker/api/operations/deletecustomfield/index.md): `DELETE /projects/{project}/custom-fields/{id}`
- [Rename, change or move a custom field (admin)](https://docs.skribly.pl/tracker/api/operations/updatecustomfield/index.md): `PATCH /projects/{project}/custom-fields/{id}`
- [Which status may follow which, for each issue type](https://docs.skribly.pl/tracker/api/operations/getworkflow/index.md): `GET /projects/{project}/workflow`
- [Replace the workflow of a project (admin)](https://docs.skribly.pl/tracker/api/operations/setworkflow/index.md): `PUT /projects/{project}/workflow`
- [Who sees a project and with which role in it](https://docs.skribly.pl/tracker/api/operations/getprojectaccess/index.md): `GET /projects/{project}/access`
- [Open a project to the organisation or to its members only (admin)](https://docs.skribly.pl/tracker/api/operations/setprojectaccess/index.md): `PUT /projects/{project}/access`
- [Add a person of the organisation to a project or change their role in it (admin)](https://docs.skribly.pl/tracker/api/operations/setprojectmember/index.md): `PUT /projects/{project}/access/members/{id}`
- [Take a person off a project (admin)](https://docs.skribly.pl/tracker/api/operations/removeprojectmember/index.md): `DELETE /projects/{project}/access/members/{id}`
- [Issue types](https://docs.skribly.pl/tracker/api/operations/listissuetypes/index.md): `GET /issue-types`
- [Priorities; default marks the one a new issue gets](https://docs.skribly.pl/tracker/api/operations/listpriorities/index.md): `GET /priorities`
- [The projects changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)](https://docs.skribly.pl/tracker/api/operations/syncprojects/index.md): `GET /sync/projects`

## Issues

- [Filtered, paginated issues (mine is assignee=me and status=open)](https://docs.skribly.pl/tracker/api/operations/listissues/index.md): `GET /issues`
- [Create an issue](https://docs.skribly.pl/tracker/api/operations/createissue/index.md): `POST /issues`
- [One issue with comments and attachments](https://docs.skribly.pl/tracker/api/operations/getissue/index.md): `GET /issues/{issue}`
- [Delete an issue (admin or reporter)](https://docs.skribly.pl/tracker/api/operations/deleteissue/index.md): `DELETE /issues/{issue}`
- [Change the fields sent](https://docs.skribly.pl/tracker/api/operations/updateissue/index.md): `PATCH /issues/{issue}`
- [The relations of an issue to other issues, as seen from it](https://docs.skribly.pl/tracker/api/operations/listissuerelations/index.md): `GET /issues/{issue}/relations`
- [Relate an issue to another issue (Redmine relation kinds)](https://docs.skribly.pl/tracker/api/operations/createissuerelation/index.md): `POST /issues/{issue}/relations`
- [Remove a relation of an issue](https://docs.skribly.pl/tracker/api/operations/deleteissuerelation/index.md): `DELETE /issues/{issue}/relations/{relation}`
- [Upload an attachment](https://docs.skribly.pl/tracker/api/operations/attach/index.md): `POST /issues/{issue}/attachments`
- [Download an attachment](https://docs.skribly.pl/tracker/api/operations/downloadattachment/index.md): `GET /attachments/{id}`
- [Text search across all statuses; an exact key comes first](https://docs.skribly.pl/tracker/api/operations/search/index.md): `GET /search`
- [Saved queries of the issue list: your own and the shared ones, by name](https://docs.skribly.pl/tracker/api/operations/listissuequeries/index.md): `GET /queries`
- [Save a query of the issue list](https://docs.skribly.pl/tracker/api/operations/createissuequery/index.md): `POST /queries`
- [Delete a saved query (its owner, or an administrator for a shared one)](https://docs.skribly.pl/tracker/api/operations/deleteissuequery/index.md): `DELETE /queries/{id}`
- [Rename, share or change a saved query (its owner, or an administrator for a shared one)](https://docs.skribly.pl/tracker/api/operations/updateissuequery/index.md): `PATCH /queries/{id}`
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
- [Delete a time entry (the person who logged it, or an administrator)](https://docs.skribly.pl/tracker/api/operations/deletetimeentry/index.md): `DELETE /issues/{issue}/time-entries/{id}`
- [Correct a time entry (the person who logged it, or an administrator)](https://docs.skribly.pl/tracker/api/operations/updatetimeentry/index.md): `PATCH /issues/{issue}/time-entries/{id}`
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

- [The issue as the TASK.md a coding agent works from](https://docs.skribly.pl/tracker/api/operations/gettaskfile/index.md): `GET /issues/{issue}/task.md`
- [The agent sessions of an issue, newest first, each with its plan and its last activity](https://docs.skribly.pl/tracker/api/operations/listagentsessions/index.md): `GET /issues/{issue}/agent-sessions`
- [Start an agent session on an issue; the person assigned stays the assignee](https://docs.skribly.pl/tracker/api/operations/startagentsession/index.md): `POST /issues/{issue}/agent-sessions`
- [Add an activity entry; `waiting` moves the session to waiting, any other kind to working](https://docs.skribly.pl/tracker/api/operations/postagentactivity/index.md): `POST /agent-sessions/{session}/activity`
- [Replace the plan of an agent session](https://docs.skribly.pl/tracker/api/operations/updateagentplan/index.md): `PUT /agent-sessions/{session}/plan`
- [End an agent session with its outcome](https://docs.skribly.pl/tracker/api/operations/finishagentsession/index.md): `POST /agent-sessions/{session}/finish`
- [Record the tokens a model used in a stretch of the session](https://docs.skribly.pl/tracker/api/operations/postworkusage/index.md): `POST /agent-sessions/{session}/usage`
- [Record a question the agent asked before an action, and the answer](https://docs.skribly.pl/tracker/api/operations/postworkapproval/index.md): `POST /agent-sessions/{session}/approvals`
- [Record a command that was run on the result and whether it passed](https://docs.skribly.pl/tracker/api/operations/postworkcheck/index.md): `POST /agent-sessions/{session}/checks`
- [Record a set of rules that was in force, by name, version and SHA-256](https://docs.skribly.pl/tracker/api/operations/postworkrules/index.md): `POST /agent-sessions/{session}/rules`
- [The work of AI agents on an issue: usage, approvals, checks, rules and who accepted the result](https://docs.skribly.pl/tracker/api/operations/getworkrecord/index.md): `GET /issues/{issue}/work-record`
- [Accept, return or discard the result of an agent session, as a person](https://docs.skribly.pl/tracker/api/operations/acceptwork/index.md): `POST /issues/{issue}/acceptances`
- [What the AI agents of a project may use in a month, and what they have used](https://docs.skribly.pl/tracker/api/operations/getworklimits/index.md): `GET /projects/{project}/work-limits`
- [Set or lift the monthly limits of agent work in a project, as a person](https://docs.skribly.pl/tracker/api/operations/setworklimits/index.md): `PUT /projects/{project}/work-limits`
- [Let one run of an agent start although the limit of the month is reached, as a person](https://docs.skribly.pl/tracker/api/operations/letworkpass/index.md): `POST /projects/{project}/work-limits/passes`
- [Delegate an issue to an installed agent, or take the delegate away with null](https://docs.skribly.pl/tracker/api/operations/delegateissue/index.md): `POST /issues/{issue}/delegate`
- [The agent sessions of an issue changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)](https://docs.skribly.pl/tracker/api/operations/syncagentsessions/index.md): `GET /sync/issues/{issue}/agent-sessions`

## Graph

- [List all work graph links attached to an issue](https://docs.skribly.pl/tracker/api/operations/listgraphlinks/index.md): `GET /issues/{issue}/links`
- [Attach a work graph link (branch, commit, pull_request, agent_session, person, or issue) to an issue](https://docs.skribly.pl/tracker/api/operations/creategraphlink/index.md): `POST /issues/{issue}/links`
- [Remove a work graph link from an issue](https://docs.skribly.pl/tracker/api/operations/deletegraphlink/index.md): `DELETE /issues/{issue}/links/{link}`
- [Discover work graph nodes matching a query, returning compact references](https://docs.skribly.pl/tracker/api/operations/searchgraph/index.md): `GET /graph/search`
- [Fetch one work graph node and its attached links](https://docs.skribly.pl/tracker/api/operations/getgraphnode/index.md): `GET /graph/nodes/{kind}/{node}`

## Wiki

- [The pages of the wiki of a project](https://docs.skribly.pl/tracker/api/operations/listwikipages/index.md): `GET /projects/{project}/wiki`
- [Add a page to the wiki](https://docs.skribly.pl/tracker/api/operations/createwikipage/index.md): `POST /projects/{project}/wiki`
- [One page with its Markdown body and the pages right below it](https://docs.skribly.pl/tracker/api/operations/getwikipage/index.md): `GET /projects/{project}/wiki/{page}`
- [Delete a page and its versions (its creator or an admin)](https://docs.skribly.pl/tracker/api/operations/deletewikipage/index.md): `DELETE /projects/{project}/wiki/{page}`
- [Change the text, the title, the address or the place of a page](https://docs.skribly.pl/tracker/api/operations/updatewikipage/index.md): `PATCH /projects/{project}/wiki/{page}`
- [The versions of a page, the latest first](https://docs.skribly.pl/tracker/api/operations/listwikiversions/index.md): `GET /projects/{project}/wiki/{page}/versions`
- [One version of a page with its body](https://docs.skribly.pl/tracker/api/operations/getwikiversion/index.md): `GET /projects/{project}/wiki/{page}/versions/{version}`
- [Bring an old version back as a new one](https://docs.skribly.pl/tracker/api/operations/restorewikiversion/index.md): `POST /projects/{project}/wiki/{page}/versions/{version}/restore`
- [What changed between two versions of a page](https://docs.skribly.pl/tracker/api/operations/comparewikiversions/index.md): `GET /projects/{project}/wiki/{page}/compare`

## Calendar

- [The issues due and the events of the person's connected calendars between two days](https://docs.skribly.pl/tracker/api/operations/getcalendar/index.md): `GET /calendar`
- [Turn an event of a connected calendar into an issue; an event that has one answers it](https://docs.skribly.pl/tracker/api/operations/createcalendareventissue/index.md): `POST /calendar/events/{id}/issue`
- [The calendars the signed-in person connected, without their addresses](https://docs.skribly.pl/tracker/api/operations/listcalendars/index.md): `GET /me/calendars`
- [Connect a calendar by its secret iCal address; the address is never answered again](https://docs.skribly.pl/tracker/api/operations/connectcalendar/index.md): `POST /me/calendars`
- [Disconnect a calendar and delete its events; issues made from them stay](https://docs.skribly.pl/tracker/api/operations/disconnectcalendar/index.md): `DELETE /me/calendars/{id}`
- [Change the name, the address or the rule of a connected calendar](https://docs.skribly.pl/tracker/api/operations/updatecalendar/index.md): `PATCH /me/calendars/{id}`
- [Ask for the calendar to be read now; it is read in the background](https://docs.skribly.pl/tracker/api/operations/refreshcalendar/index.md): `POST /me/calendars/{id}/refresh`
- [What the person's own iCalendar feed holds and when it was read last](https://docs.skribly.pl/tracker/api/operations/getcalendarfeed/index.md): `GET /me/calendar-feed`
- [Make the private address of the feed, or a new one in place of it; the address is returned once](https://docs.skribly.pl/tracker/api/operations/createcalendarfeed/index.md): `POST /me/calendar-feed`
- [Switch the feed off; its address stops answering at once](https://docs.skribly.pl/tracker/api/operations/deletecalendarfeed/index.md): `DELETE /me/calendar-feed`
- [Choose what the feed holds; its address stays](https://docs.skribly.pl/tracker/api/operations/updatecalendarfeed/index.md): `PATCH /me/calendar-feed`
- [For an administrator: the people who have a feed address, without the addresses and what they hold](https://docs.skribly.pl/tracker/api/operations/listpeoplecalendarfeeds/index.md): `GET /calendar/feeds`
- [For an administrator: end a person's feed; its address stops answering at once](https://docs.skribly.pl/tracker/api/operations/endpersoncalendarfeed/index.md): `DELETE /calendar/feeds/{id}`
