# agent-skills 0.6

> agent-skills 0.6.0: an optional work record of Claude Code and Codex on the issue in Skribly Tracker, a local MCP server over the skill catalogue, and a portable guard hook that watches more.

agent-skills 0.6.0 can show on an issue what the work of a coding agent used and which checks passed, when you ask for it. It also lets an agent look skills up over MCP, and it makes the guard hooks harder to pass by. There is no new skill: the 60 skills of 0.5.0 stay.

It is release train 0.6. `@skribly/core` and `@skribly/ui` follow a later train, so core 0.3.0 and ui 0.3.0 go with it; see [Compatibility](/reference/compatibility/).

| | |
| --- | --- |
| Version | 0.6.0 (26 December 2026) |
| Before | 0.5.0 |
| Skills | 60 (60 in 0.5.0) |
| Requirements | `git` and Node.js 20 or newer |
| Licence | MIT |

## Install and update

```bash
# A first install
npx github:skribly/agent-skills install --target all

# From a clone: the newest release tag, then every install follows
agent-skills update
```

[Updates](/skills/updates/) covers npx and the plugins.

## Added

- **The work record hook**: `agent-skills hooks install --work-record --paid api|subscription` tells your Skribly Tracker the tokens of a session by model and, for Claude Code, whether its tests, lint, type check and build passed, on the issue of the current branch. It is off for everyone who did not choose it, silent inside Skribly Agent, and sends no prompt, answer or file. It needs Skribly Tracker 0.6.0 or newer. See [Agent tooling](/skills/tooling/#work-record).
- **`agent-skills mcp`**: a local MCP server over the skill catalogue with three read-only tools, `list_skills`, `describe_skill` and `validate_skill`. See [Agent tooling](/skills/tooling/#the-catalogue-over-mcp).
- **The portable guard** installs with `agent-skills hooks install --portable-guard` for Claude Code, Codex, Gemini CLI and Cursor. It denies a push straight to `main`, a force push, an AI trailer, a secret in a tracked file and `rm -rf` outside the repository.

## Fixed

- The guards and the work record of Codex run from a subfolder too. A guard that is missing, breaks or has no `node` blocks with a message instead of letting the command through.
- The portable guard also protects `.agents/hooks/` and `.agents/hooks.json`, and reads shell commands that write to a protected path, not only file edits.
- The rules check orders a prerelease version before its release, and `agent-skills update` accepts an installed version such as `1.0`.
- Long tracker texts, web pages and review reports are read in one pass. Some of them took seconds before, or longer.

Every visible change is listed in the [Changelog](/changelog/), and the full list is in the [release on GitHub](https://github.com/skribly/agent-skills/releases/tag/v0.6.0).
