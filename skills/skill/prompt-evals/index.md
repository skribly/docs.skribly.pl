# Evals for prompts and agents

> The prompt-evals skill of agent-skills: tests a prompt, a model choice or an agent like code - collects cases from real failures, grades the answers with checks that need no model, says whether a difference between two versions is more than luck, and keeps the set as a regression test.

`prompt-evals` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/prompt-evals`, `$prompt-evals` in Codex |
| Group | Quality and tests |
| Stacks | `llm` |
| Release | agent-skills 0.7.0 |
| Source | [skills/prompt-evals/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/prompt-evals/SKILL.md) |

## What it does

Tests a prompt, a model choice or an agent like code - collects cases from real failures, grades the answers with checks that need no model, says whether a difference between two versions is more than luck, and keeps the set as a regression test.

## When to use it

Ask for it in your own words, for example:

- “is the new prompt better”
- “evaluate this agent”
- “write evals for our LLM feature”
- “can we switch to a cheaper model”
- “the assistant answers differently every time”

Not for the skills of this library or ordinary unit tests.

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/prompt-evals` |
| Codex CLI | `$prompt-evals`, or pick it from `/skills` |
| Cursor | `/prompt-evals` in Agent chat |
| Gemini CLI | `/prompt-evals` |
| OpenCode | `/prompt-evals` |
| GitHub Copilot | `/prompt-evals` in VS Code chat or Copilot CLI |
| Devin | `/prompt-evals` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `grade.mjs`: `node scripts/grade.mjs <cases.jsonl> <answers.jsonl> [--against <old answers.jsonl>] [--json]`

## Where it fits

It fits projects with the stack tag `llm`, and `agent-skills init` installs it only there.
`agent-skills project disable prompt-evals` removes it from a project, `project enable prompt-evals` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 133 | 888 | 1050 | 1535 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
