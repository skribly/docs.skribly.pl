# Prove the tests can fail

> The prove-tests skill of agent-skills: proves that the tests of a change can fail, by running them in a temporary copy with the change (must pass) and without it (must fail), and names every changed hunk that no test notices.

`prove-tests` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/prove-tests`, `$prove-tests` in Codex |
| Group | Quality and tests |
| Stacks | general |
| Release | agent-skills 0.5.0 |
| Source | [skills/prove-tests/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/prove-tests/SKILL.md) |

## What it does

Proves that the tests of a change can fail, by running them in a temporary copy with the change (must pass) and without it (must fail), and names every changed hunk that no test notices. Catches tests that agents write to match the code, tests that mock away what they check and bug fixes without a regression test.

## When to use it

Ask for it in your own words, for example:

- “do these tests really test the change?”
- “would the new tests go red if the change was taken out?”
- “which of my changes does no test notice”
- Also: after writing tests and before a review or merge. Never changes the working tree.

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/prove-tests` |
| Codex CLI | `$prove-tests`, or pick it from `/skills` |
| Cursor | `/prove-tests` in Agent chat |
| Gemini CLI | `/prove-tests` |
| OpenCode | `/prove-tests` |
| GitHub Copilot | `/prove-tests` in VS Code chat or Copilot CLI |
| Devin | `/prove-tests` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `prove.mjs`: `node scripts/prove.mjs [--base <ref>] [--each] [--max <n>] [--with <path>] [--json] -- <test command>`

## Where it fits

A general skill: it fits every project, so `agent-skills init` always installs it.
`agent-skills project disable prove-tests` removes it from a project, `project enable prove-tests` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 149 | 864 | 950 | 0 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
