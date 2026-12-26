# Vet a new dependency

> The vet-dependency skill of agent-skills: decides whether a new package should be added, before it is installed.

`vet-dependency` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/vet-dependency`, `$vet-dependency` in Codex |
| Group | Audits |
| Stacks | general |
| Release | agent-skills 0.5.0 |
| Source | [skills/vet-dependency/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/vet-dependency/SKILL.md) |

## What it does

Decides whether a new package should be added, before it is installed. Checks first that the platform, the standard library or a dependency the project has cannot do the job, then looks the name up in the registry (npm, PyPI, Packagist) and OSV.dev - does it exist or is the name invented, age, downloads, malicious or vulnerable versions, look-alike names, install scripts, deprecation, licence - and asks before anything is installed.

## When to use it

Ask for it in your own words, for example:

- “is this package safe to add?”
- “does this library exist?”
- “check the packages the agent added”
- Also: before npm install, pip install or composer require of something new.

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/vet-dependency` |
| Codex CLI | `$vet-dependency`, or pick it from `/skills` |
| Cursor | `/vet-dependency` in Agent chat |
| Gemini CLI | `/vet-dependency` |
| OpenCode | `/vet-dependency` |
| GitHub Copilot | `/vet-dependency` in VS Code chat or Copilot CLI |
| Devin | `/vet-dependency` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `licence.mjs`: `node scripts/licence.mjs`
- `manifests.mjs`: `node scripts/manifests.mjs`
- `sources.mjs`: `node scripts/sources.mjs`
- `vet.mjs`: `node scripts/vet.mjs <name[@version]>... [--ecosystem npm|pypi|packagist] [--public] [--json] [--project <dir>]`

## Where it fits

A general skill: it fits every project, so `agent-skills init` always installs it.
`agent-skills project disable vet-dependency` removes it from a project, `project enable vet-dependency` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 167 | 962 | 1000 | 0 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
