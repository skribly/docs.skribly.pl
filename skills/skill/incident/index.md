# Incident response and postmortem

> The incident skill of agent-skills: leads through an outage or a bad release - how bad it is, stop the damage first (roll back, switch off, add capacity), one written timeline, updates people understand, and afterwards a blameless postmortem with causes and tasks that get done.

`incident` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/incident`, `$incident` in Codex |
| Group | Workflow |
| Stacks | general |
| Release | agent-skills 0.7.0 |
| Source | [skills/incident/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/incident/SKILL.md) |

## What it does

Leads through an outage or a bad release - how bad it is, stop the damage first (roll back, switch off, add capacity), one written timeline, updates people understand, and afterwards a blameless postmortem with causes and tasks that get done. Lists what was released before it began. Never touches production without a yes.

## When to use it

Ask for it in your own words, for example:

- “production is down”
- “the site is broken after the deploy”
- “should we roll back”
- “write the postmortem”
- “users report errors right now”

Not for a bug with nobody waiting (debug).

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/incident` |
| Codex CLI | `$incident`, or pick it from `/skills` |
| Cursor | `/incident` in Agent chat |
| Gemini CLI | `/incident` |
| OpenCode | `/incident` |
| GitHub Copilot | `/incident` in VS Code chat or Copilot CLI |
| Devin | `/incident` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `timeline.mjs`: `node scripts/timeline.mjs <notes.md...> --date <YYYY-MM-DD> [--offset +02:00] [--hours 24] [--json]`

## Where it fits

A general skill: it fits every project, so `agent-skills init` always installs it.
`agent-skills project disable incident` removes it from a project, `project enable incident` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 138 | 876 | 1050 | 1550 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
