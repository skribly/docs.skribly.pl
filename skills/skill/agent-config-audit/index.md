# Agent config audit

> The agent-config-audit skill of agent-skills: audits the agent configuration of a repository, namely the MCP server files (.mcp.json, .cursor/mcp.json, .vscode/mcp.json, .gemini/settings.json), the permission and hook settings of Claude Code, Codex and Gemini CLI, and the size and reach of AGENTS.md, CLAUDE.md and GEMINI.md, for literal secrets, unpinned MCP servers, plain HTTP, allow-everything permissions, hooks that run downloaded code and stale instructions, and reports each finding with severity and a concrete fix.

`agent-config-audit` is a skill of [agent-skills](/skills/). This page is generated from its `SKILL.md`.

| | |
| --- | --- |
| Command | `/agent-config-audit`, `$agent-config-audit` in Codex |
| Group | Audits |
| Stacks | general |
| Release | In development, ships in the next release |
| Source | [skills/agent-config-audit/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/agent-config-audit/SKILL.md) |

## What it does

Audits the agent configuration of a repository, namely the MCP server files (`.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`, `.gemini/settings.json`), the permission and hook settings of Claude Code, Codex and Gemini CLI, and the size and reach of `AGENTS.md`, `CLAUDE.md` and `GEMINI.md`, for literal secrets, unpinned MCP servers, plain HTTP, allow-everything permissions, hooks that run downloaded code and stale instructions, and reports each finding with severity and a concrete fix. Read-only.

## When to use it

Ask for it in your own words, for example:

- “audit the agent config”
- “is our .mcp.json safe?”
- “check the Claude settings”
- Also: before committing agent settings or after cloning a repository with them.

## How to call it

| Agent | Call |
| --- | --- |
| Claude Code | `/agent-config-audit` |
| Codex CLI | `$agent-config-audit`, or pick it from `/skills` |
| Cursor | `/agent-config-audit` in Agent chat |
| Gemini CLI | `/agent-config-audit` |
| OpenCode | `/agent-config-audit` |
| GitHub Copilot | `/agent-config-audit` in VS Code chat or Copilot CLI |
| Devin | `/agent-config-audit` |

Every agent also picks the skill by itself when your request matches its description.

## Scripts

The skill hands the mechanical work to these Node scripts with no dependencies, which print a few lines instead of raw output:

- `config-scan.mjs`: `node scripts/config-scan.mjs [project] [--json]. Exit 0 with no finding at medium or above, 1 with one, 2 on usage.`

## Where it fits

A general skill: it fits every project, so `agent-skills init` always installs it.
`agent-skills project disable agent-config-audit` removes it from a project, `project enable agent-config-audit` brings it back. More: [Train the skills for your project](/skills/train/).

## Token cost

| Listing | Run | Budget | On demand |
| ---: | ---: | ---: | ---: |
| 180 | 1188 | 1400 | 0 |

Estimated as characters / 4. What the columns mean: [Token cost](/skills/token-cost/).
