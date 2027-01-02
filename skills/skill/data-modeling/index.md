# Data modeling and schema review

> The data-modeling skill of agent-skills: designs the tables of a new feature or reviews an existing schema - entities and their relations, keys, types, constraints, indexes, history, soft delete, tenants - from the questions the application will ask, and checks the SQL for a missing primary key, an unindexed foreign key, money as float, a status anything fits in.

`data-modeling` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/data-modeling`, `$data-modeling` in Codex |
| Group | Quality and tests |
| Stacks | `database` |
| Release | agent-skills 0.7.0 |
| Source | [skills/data-modeling/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/data-modeling/SKILL.md) |

## What it does

Designs the tables of a new feature or reviews an existing schema - entities and their relations, keys, types, constraints, indexes, history, soft delete, tenants - from the questions the application will ask, and checks the SQL for a missing primary key, an unindexed foreign key, money as float, a status anything fits in. Draws the schema as a Mermaid diagram.

## When to use it

Ask for it in your own words, for example:

- “design the database for”
- “which tables do I need”
- “review this schema”
- “should this be JSON or a table”
- “draw the ER diagram”

Not for running the change (db-migrations).

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/data-modeling` |
| Codex CLI | `$data-modeling`, or pick it from `/skills` |
| Cursor | `/data-modeling` in Agent chat |
| Gemini CLI | `/data-modeling` |
| OpenCode | `/data-modeling` |
| GitHub Copilot | `/data-modeling` in VS Code chat or Copilot CLI |
| Devin | `/data-modeling` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `schema-check.mjs`: `node scripts/schema-check.mjs <schema.sql...> [--mermaid] [--json]`

## Where it fits

It fits projects with the stack tag `database`, and `agent-skills init` installs it only there.
`agent-skills project disable data-modeling` removes it from a project, `project enable data-modeling` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 150 | 857 | 1000 | 2006 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
