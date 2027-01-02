# Supported agents

> Where agent-skills installs skills for each of its 15 agents, from Claude Code, Codex CLI and Cursor to Kiro, Cline and Zed, and how you call them. Also the files that `agent-skills agent-files` generates from `AGENTS.md`.

Every supported agent reads native **Agent Skills** folders: `<name>/SKILL.md` with `name` and `description` front matter, and optional `reference/`, `scripts/` and `templates/`. In a project most of them read the same shared folder, `.agents/skills`, so one copy serves Codex, Cursor, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot, Devin (the Devin CLI and Devin Desktop, the former Windsurf), Junie, Augment and Zed. Claude Code reads only `.claude/skills`; Kiro, Cline, Continue and Trae read folders of their own. Locations were checked against each vendor's documentation on 29 October 2026, those for Devin, Devin Desktop and the project instruction files on 11 November 2026, and those of the agents added in 0.4.0 on 19 November 2026. This page describes agent-skills 0.7.0.

## Default format: `--format skills`

| Agent | Target | Project scope (copy) | User scope (symlink) | Invoke |
| --- | --- | --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/<name>/` | `~/.claude/skills/<name>` (`$CLAUDE_CONFIG_DIR` is respected) | `/task 123` |
| Codex CLI | `codex` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `$task 123`, or pick from `/skills` |
| Cursor | `cursor` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `/task 123` in Agent chat, or automatic |
| Antigravity CLI | `antigravity` | `.agents/skills/<name>/` | `~/.gemini/antigravity-cli/skills/<name>` (it reads no `~/.agents/skills`) | `/task 123` |
| Gemini CLI | `gemini` | `.agents/skills/<name>/` + `.gemini/commands/<name>.toml` | `~/.agents/skills/<name>` + `~/.gemini/commands/<name>.toml` | `/task 123` |
| OpenCode | `opencode` | `.agents/skills/<name>/` + `.opencode/commands/<name>.md` | `~/.agents/skills/<name>` + `~/.config/opencode/commands/<name>.md` | `/task 123` |
| GitHub Copilot | `copilot` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `/task 123` in VS Code chat or Copilot CLI |
| Devin | `devin` | `.agents/skills/<name>/` | `~/.agents/skills/<name>`; the Devin CLI also reads `~/.config/devin/skills` (on Windows `%APPDATA%\devin\skills`) | `/task 123` |

Gemini CLI and OpenCode load skills through a tool rather than a slash command, so the installer also writes a thin command of a few lines: "use the `<name>` skill with these arguments". It never duplicates the skill text, so `git pull` and `agent-skills sync` are enough to update.

## More agents

| Agent | Target | Project scope (copy) | User scope (symlink) | Notes |
| --- | --- | --- | --- | --- |
| Kiro | `kiro` | `.kiro/skills/<name>/` | `~/.kiro/skills/<name>` | Kiro reads only its own folders, and always `AGENTS.md`. `--target amazonq` is an alias, since the Amazon Q Developer CLI is now Kiro CLI |
| Junie | `junie` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | Junie reads the project folder in a trusted project |
| Augment | `augment` | `.agents/skills/<name>/`, or the project's `.claude/skills` when present | `~/.agents/skills/<name>` | |
| Cline | `cline` | `.cline/skills/<name>/`, or the project's `.claude/skills` when Claude Code is installed there | `~/.cline/skills/<name>` | Cline reads no `.agents/skills` |
| Continue | `continue` | `.continue/skills/<name>/`, or the project's `.claude/skills` | `~/.continue/skills/<name>` | `agent-files --agents continue` writes a rule that points to `AGENTS.md` |
| Trae | `trae` | `.trae/skills/<name>/` | `~/.trae/skills/<name>` | `agent-files --agents trae` writes a rule that points to `AGENTS.md` |
| Zed | `zed` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | Zed reads only these two folders, and `AGENTS.md` |

`--target all` installs for all 15 agents. `agent-skills init` without a detected agent keeps to the eight common ones: Claude Code, Codex CLI, Cursor, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot and Devin. Roo Code was archived on 15 May 2026, so `--target roo` works only by name and is not part of `all`. Aider has no skills folder: `agent-files --agents aider` writes `.aider.conf.yml` with `read: AGENTS.md`.

## Windsurf is Devin Desktop

Windsurf is now **Devin Desktop**, which reads `.agents/skills` and `AGENTS.md`; its workflows are specific to Cascade, and the vendor asks to move them to skills. So `--target windsurf` is an alias of `devin`: it writes exactly what `--target devin` writes and prints one notice; nothing goes to `.windsurf/workflows` or `~/.codeium/windsurf/global_workflows` any more.

- `--legacy-windsurf` keeps the old target for one minor release: thin workflows in `--format skills`, `.windsurf/rules` in `--format rules`. `agent-skills sync` keeps it for an install that recorded it.
- `agent-skills uninstall --target windsurf` (or `all`) also removes what older versions wrote under `.windsurf`; `agent-skills doctor` lists those files under Notes until then.

## Classic format: `--format rules`

For older agent versions:

| Target | Written | Notes |
| --- | --- | --- |
| `cursor` | `.cursor/rules/<name>.mdc` ("Agent Requested") | Project scope only |
| `windsurf` (legacy) | `.windsurf/rules/<name>.md` (`trigger: model_decision`), only with `--legacy-windsurf` | Project scope only; the 12,000-character limit per file is checked |
| `copilot` | `.github/instructions/<name>.instructions.md`; user scope `~/.copilot/instructions/` | No `applyTo`, so it is not attached to every request |
| `gemini` | `.gemini/commands/<name>.toml` with the whole skill inlined | `@{` and `!{` are neutralised so Gemini never injects files or runs commands from skill text |
| `opencode` | `.opencode/commands/<name>.md` with the whole skill inlined | |
| `claude`, `codex`, `devin` | Same as `skills` (so is `windsurf` without `--legacy-windsurf`) | They have no other format |

In this format a support copy of each skill folder (for example `.cursor/agent-skills/<name>/`) holds `reference/`, `scripts/` and `templates/`, and the generated text links to it.

## One copy per agent

Skills are installed once per person, in user scope; a repository holds no copy. When an agent already reads a skill folder written for another selected agent, the installer uses that folder instead of writing a second copy: `--target claude,cursor` writes only `~/.claude/skills`, because Cursor reads it too.

- **Cursor** and **Copilot in VS Code** read both `~/.claude/skills` and `~/.agents/skills`. Next to Claude Code and Codex they see two identical copies of each skill, and `agent-skills doctor` says so.
- The largest set with one copy for each agent is `--target claude,codex,gemini,opencode,devin`. Without Claude Code, the six readers of `.agents` share one copy.
- Codex no longer names `~/.codex/skills`. agent-skills never writes there, and `agent-skills doctor` warns when old copies there duplicate `~/.agents/skills`.

## Not fully verified

- **Devin Desktop** prefers `.devin/{rules,workflows,skills}` and reads `.windsurf/*` as a fallback. agent-skills writes only the shared `.agents/skills` for it; `--legacy-windsurf` still writes `.windsurf/*`.
- **Gemini CLI** restricts file tools to workspace folders. Skills linked at user scope are activated through `activate_skill`, which grants access to the skill folder.

## Project instruction files

A repository keeps its instructions for coding agents in one file, `AGENTS.md`. Codex, Cursor, Antigravity CLI, OpenCode and Devin read it themselves, and so do Kiro, Junie, Augment, Cline and Zed. The others need a small pointer file, and `agent-skills agent-files` generates it from `AGENTS.md`, so you never write it by hand:

```bash
cd ~/code/transit-board                      # a repository with an AGENTS.md
agent-skills agent-files            # write what is missing or out of date
agent-skills agent-files --check    # write nothing, exit 1 when a generated file is missing, differs or is extra
agent-skills agent-files --prune    # remove what an older version generated and nothing wants any more
agent-skills doctor                 # each agent: configured or not for this repository
```

The pointer files contain no instructions, so editing `AGENTS.md` itself never needs a re-run. By default the command writes two files at most; `--agents` adds the pointer of an agent that needs one, comma separated:

| File | For | Contents | When |
| --- | --- | --- | --- |
| `CLAUDE.md` | Claude Code | Exactly the one line `@AGENTS.md`, no marker | Always |
| `.github/copilot-instructions.md` | GitHub Copilot | A marker comment and a link to `../AGENTS.md` | Always |
| `GEMINI.md` | Gemini CLI | A marker comment, then `@./AGENTS.md` | Only with `--agents gemini` |
| `.amazonq/rules/agents.md` | The Amazon Q IDE plugin | A marker comment and a link to `../../AGENTS.md` | Only with `--agents amazonq` |
| `.continue/rules/agents.md` | Continue | A rule with `alwaysApply: true`, a marker comment and a link to `../../AGENTS.md` | Only with `--agents continue` |
| `.aider.conf.yml` | Aider | A marker comment, then `read: AGENTS.md`, which Aider loads read-only on every start | Only with `--agents aider` |
| `.trae/rules/agents.md` | Trae | A marker comment and a link to `../../AGENTS.md` | Only with `--agents trae` |
| `.claude/skills/<name>/` | Claude Code | The skills, copied | Only with `--skills` |
| `.agents/skills/<name>/` | The other six | The same skills, once for all | Only with `--skills` |
| `.skribly/agent-files.json` | The command | What was chosen and generated | Only when something needs a record |

The Cursor rule `.cursor/rules/agents.mdc` and an empty `.mcp.json` are not written any more: Cursor reads `AGENTS.md` itself, and an empty server list configures nothing. Copilot keeps its pointer, because its documentation says agent instructions are not yet supported by all Copilot features.

The command is safe to run again and again:

- **Twice is the same.** A second run changes nothing and prints `0 change(s)`; line endings do not matter.
- **Hand-written files are kept.** A pointer file without the marker, a `CLAUDE.md` with other content or a skill folder the lock does not record is reported and left alone, and the command exits 1. Move its content into `AGENTS.md` and delete it, or pass `--force`: the old file is saved as `<path>.bak-agent-skills` first. A `CLAUDE.md` that already holds exactly `@AGENTS.md` is taken over without `--force`.
- **Older output is pruned on request.** Files that an older version generated (skill folders, `GEMINI.md`, the Cursor rule, the empty `.mcp.json`) are reported as extra; `--check` fails on them, and `--prune` removes exactly those, never a hand-written file.
- **Your own skills are never touched.** Only folders named like an agent-skills skill are managed.
- **Everything stays inside the repository.** A link that points outside it is refused, reported and skipped; the command exits 1.
- **`--check` and `--dry-run` write nothing.** `--check` is the gate to use in CI. `--json` prints a machine-readable report.

`agent-skills doctor` lists each agent as `configured` or `not configured` for the current repository, with the reason, for example `CLAUDE.md missing`. It reports; it does not change anything.

The generated files do not yet include the guard hook of each agent or the subagent roles of `.claude/agents/`.

## Agents in Skribly Agent

Skribly Agent runs 15 agents. Seven of them also have a skill target: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Copilot and Antigravity CLI. Aider, Amp, Factory Droid, Qwen Code, Goose, Crush, Kimi CLI and Grok Build run in Skribly but have no skill target. See [Supported agents in Skribly Agent](/agent/agents/).

## Read next

- [Install agent-skills](/skills/install/)
- [How it works](/skills/how-it-works/)
- [Troubleshooting agent-skills](/skills/troubleshooting/)
