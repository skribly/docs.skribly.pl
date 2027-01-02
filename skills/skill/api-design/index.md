# API design and breaking changes

> The api-design skill of agent-skills: designs an HTTP or GraphQL API before it is built, or reviews one that exists - resources and names, errors, paging, idempotent writes, versions - writes the contract as an OpenAPI document, and compares two versions of it, naming everything an older client would lose.

`api-design` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/api-design`, `$api-design` in Codex |
| Group | Quality and tests |
| Stacks | `backend` |
| Release | agent-skills 0.7.0 |
| Source | [skills/api-design/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/api-design/SKILL.md) |

## What it does

Designs an HTTP or GraphQL API before it is built, or reviews one that exists - resources and names, errors, paging, idempotent writes, versions - writes the contract as an OpenAPI document, and compares two versions of it, naming everything an older client would lose.

## When to use it

Ask for it in your own words, for example:

- “design the endpoints”
- “review this OpenAPI file”
- “is this a breaking change”
- “how should this API paginate or report errors”
- “deprecate this endpoint”

Not for writing the tests (api-tests).

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/api-design` |
| Codex CLI | `$api-design`, or pick it from `/skills` |
| Cursor | `/api-design` in Agent chat |
| Gemini CLI | `/api-design` |
| OpenCode | `/api-design` |
| GitHub Copilot | `/api-design` in VS Code chat or Copilot CLI |
| Devin | `/api-design` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `openapi-review.mjs`: `node scripts/openapi-review.mjs <spec> [--against <old spec> | --base <ref>] [--json]`

## Where it fits

It fits projects with the stack tag `backend`, and `agent-skills init` installs it only there.
`agent-skills project disable api-design` removes it from a project, `project enable api-design` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 129 | 808 | 950 | 2005 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
