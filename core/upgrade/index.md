# Upgrade to Core 1.0

> What an app changes when it moves from @skribly/core 0.3.0, or from a development build after it, to 1.0. The version is in development and not released yet.

`@skribly/core` 1.0 is planned and not released. This page lists what changes for an app that already uses the package, as the development line stood on 28 December 2026. It gets one more check before the release.

No name that 0.3.0 exports is gone. What changes is how strict a few of them are, so most apps update the version and run their tests.

## Find your starting point

The last release is 0.3.0, of 14 November 2026. An app that keeps a packed tarball of the package in its `vendor/` folder can have a newer development build, which is also named 0.3.0, so the version number does not tell them apart.

- An app that installs the released 0.3.0 reads the first list.
- An app on a development build, or one that is not sure, reads both lists.

## From 0.3.0

- **`ToolDefinition` of `server/mcp` requires `scope` and `output`.** Affects a server with MCP tools. Add `scope`, for example `notes.items:read`, and `output`, a Zod schema of the result. A tool in the old shape still compiles and runs as `LegacyToolDefinition`, and is listed without a scope and an output schema.
- **`buildWebhookRequest` sends only the `X-Skribly-Event` and `X-Skribly-Signature` headers.** Affects a receiver that reads the older `X-Skryba-*` headers. Read the `X-Skribly-*` headers, or better the [Standard Webhooks](/core/events/#standard-webhooks) ones. `verifyWebhookRequest` still accepts the older headers.
- **The Tracker client refuses an id that is empty, `.` or `..`.** Affects a caller that passes an unchecked id. Pass a real id. The promise rejects with a `TypeError` and nothing is sent.
- **`apiPath` and `versionedApiPath` refuse a segment that is empty, `.` or `..`.** Affects a caller that builds a path from input. Check the input first. The functions throw an `Error`.
- **A transaction kept after `db.tx` or `db.system` returned throws.** Affects code that stores `tx` and uses it later. Run every statement inside the callback.
- **`databaseSetupSql` also creates the role `app_public`.** Affects an app that opens a public write on a database that already exists. Run the setup SQL again before the first migration that names the role. It is safe to run again.
- **The address of the project profile schema is `https://core.skribly.pl/schemas/project.schema.json`.** Affects a `.skribly/project.json` that names the old address in `$schema`. Replace the address.

## From a development build

- **`createJwtVerifier` of `server/bearer` requires an audience.** Affects a server that made a verifier without one. Pass `audience`, or `resource` with the address of your server. With `resource`, only a token meant for that one server passes.
- **`defineTool` refuses `confirmation: 'dry-run'` on a destructive tool.** Affects a write tool that asks with a dry run. Keep it only on a tool that says `destructive: false`. Without it, the tool asks the person to confirm.
- **The scope of the agent session routes is `tracker.agent-sessions:write`.** Affects an app that lists `tracker.agent_sessions:write`. Use the new name, with a hyphen.
- **`startAgentSession` can answer 409.** Affects an app that starts agent sessions. Show the reason and start nothing: the project has used up its [monthly limit](/tracker/agent-work/#set-a-monthly-limit).

## Changes you may see in output

- In a development build, `toCsv` and `guardCsvCell` put a quote before more characters that a spreadsheet would run as a formula, also inside a cell after a comma, a semicolon, a tab or a line break. `a;-5` becomes `a;'-5`.
- The schemas of issues, projects, versions and agent sessions have new optional fields. Older data still parses.
- `migrate()` applies two new platform migrations, which only add tables.
- `jose` is a new optional peer dependency. Install it only if you use `server/bearer`.

## After 1.0

The 0.2.0 webhook headers `X-Skribly-Event` and `X-Skribly-Signature` are deprecated in favour of Standard Webhooks. They still work, and go away on 15 December 2027 at the earliest.

From 1.0 on, a name marked stable is removed only after it has been deprecated for at least 12 months and two release trains. A name marked experimental can change in any minor version; among them are agent sessions and the work graph.

## Read next

- [Core packages](/core/): how to install the package and its entry points.
- [Events](/core/events/): the webhook headers and how to verify them.
- [Contracts](/core/contracts/): the schemas and the Tracker client.
