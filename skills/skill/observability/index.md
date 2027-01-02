# Logs, metrics, traces and alerts

> The observability skill of agent-skills: makes a running system answer "is it broken, for whom, and why" - structured logs with a request id and without personal data, the few metrics that matter, traces across services, service level objectives with an error budget, and alerts a person can act on.

`observability` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/observability`, `$observability` in Codex |
| Group | Quality and tests |
| Stacks | `backend` |
| Release | agent-skills 0.7.0 |
| Source | [skills/observability/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/observability/SKILL.md) |

## What it does

Makes a running system answer "is it broken, for whom, and why" - structured logs with a request id and without personal data, the few metrics that matter, traces across services, service level objectives with an error budget, and alerts a person can act on. Finds secrets in logs and swallowed errors in the code.

## When to use it

Ask for it in your own words, for example:

- “add logging to this”
- “what should we monitor”
- “set up alerts”
- “define an SLO”
- “we did not notice it was down”
- “our logs are useless”

Not for finding one bug (debug) or a slow query (perf-backend).

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/observability` |
| Codex CLI | `$observability`, or pick it from `/skills` |
| Cursor | `/observability` in Agent chat |
| Gemini CLI | `/observability` |
| OpenCode | `/observability` |
| GitHub Copilot | `/observability` in VS Code chat or Copilot CLI |
| Devin | `/observability` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `log-audit.mjs`: `node scripts/log-audit.mjs [files or folders...] [--all] [--base <ref>] [--json]`
- `slo.mjs`: `node scripts/slo.mjs <target percent> [--days 30] [--requests <n>] [--failed <n>] [--elapsed <days>] [--json]`

## Where it fits

It fits projects with the stack tag `backend`, and `agent-skills init` installs it only there.
`agent-skills project disable observability` removes it from a project, `project enable observability` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 144 | 847 | 1000 | 1977 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
