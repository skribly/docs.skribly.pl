# Install agent-skills

> Install agent-skills for one or all 15 agents, at user or project scope, keep it updated and remove it cleanly.

## Requirements

- `git` and **Node.js 20 or newer** (`node --version`). No npm packages are installed: the CLI and every skill script use only Node's standard library.
- At least one supported agent: Claude Code, Codex CLI, Cursor, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot, Devin (Devin Desktop, the former Windsurf, included), Kiro, Junie, Augment, Cline, Continue, Trae or Zed. See [Supported agents](/skills/agents/).

:::tip[No clone needed]
`npx github:skribly/agent-skills install --target all` runs the installer straight from the public repository. The plugins install the same skills: `claude plugin marketplace add skribly/agent-skills && claude plugin install agent-skills@skribly` (Claude Code), `codex plugin marketplace add skribly/agent-skills` (Codex), `gemini extensions install https://github.com/skribly/agent-skills --auto-update` (Gemini CLI). Cursor and Antigravity read the same `skills/` folder through the repository's `.cursor-plugin/plugin.json` and `.antigravity-plugin/plugin.json`: in Antigravity install it with `agy plugin install` and the repository or from its marketplace, in Cursor from its marketplace or a team marketplace. Any other client of the vendor-neutral Agent Plugins 1.0.0 format reads the root `plugin.json`. The plugin's `hooks/hooks.json` lists no hook, so adding the plugin starts nothing you did not install with `agent-skills hooks install`. Pick one way per agent: a plugin next to `agent-skills install` for the same agent shows every skill twice.
:::

## Install in a minute

<Steps>

1. Clone the repository and put the command on your `PATH`:

   ```bash
   git clone https://github.com/skribly/agent-skills.git ~/agent-skills
   cd ~/agent-skills
   npm link
   ```

2. Install every skill for every agent, at user scope:

   ```bash
   agent-skills install --target all
   ```

3. Turn off Claude Code's own attribution and check the result:

   ```bash
   agent-skills config attribution off
   agent-skills doctor
   ```

4. Restart your agent, or open a new chat, so it reads its skills folder again. Then try `/task 123` in Claude Code or `$task 123` in Codex.

</Steps>

On Windows use the same commands in PowerShell with `$HOME\agent-skills`. Folder links are created as junctions, which need no administrator rights. Without `npm link`, run `node cli/agent-skills.mjs …` or `bin\agent-skills.cmd …`.

## User scope or project scope

| | User scope (default) | Project scope |
| --- | --- | --- |
| Command | `agent-skills install --target all` | `agent-skills install --target all --project ~/code/transit-board` |
| Where | `~/.claude/skills`, `~/.agents/skills`, … | `<project>/.claude/skills`, `<project>/.agents/skills`, … |
| How | Symlinks to the repository | Copies |
| Updates | `git pull`, then `agent-skills sync` | `agent-skills sync` after `git pull` |
| Good for | Your own machine, all projects | Fitting the skills to one project's stack with `agent-skills init` |

A project-scope install also detects the project profile, `.skribly/project.json`; pass `--no-detect` to skip it.

Skills are installed once per person, at user scope: a repository holds no copy of them. In a team each person runs the install line once, and the shared conventions go into the project's `AGENTS.md`. A repository that an older version filled with skill copies is cleaned with `agent-skills agent-files --prune`. Choose explicitly with `--scope user|project`, `--link` or `--copy`.

## Choose skills and agents

```bash
agent-skills install --target claude,codex --skills task,commit,handoff,review,test-loop,token-saver
agent-skills list
```

`--target` takes `claude`, `codex`, `cursor`, `antigravity`, `gemini`, `opencode`, `copilot`, `devin`, `kiro`, `junie`, `augment`, `cline`, `continue`, `trae`, `zed` or `all`, several separated by commas; `windsurf` is an alias of `devin` and `amazonq` of `kiro`. `--format rules` writes the classic formats for older agent versions; see [Supported agents](/skills/agents/).

## Recommended setup

```bash
agent-skills config attribution off             # Claude Code: no Co-Authored-By trailer or PR footer
cd ~/code/transit-board && agent-skills hooks install    # per repository: strip AI trailers from any tool
```

Then configure your tracker as in [Trackers](/skills/trackers/).

## Connect a tracker

```bash
agent-skills tasks check
agent-skills tasks list
agent-skills tasks fetch 482
```

Credentials come from environment variables or `~/.config/agent-skills/credentials.env`, never from the repository. The first fetch writes `.skribly/tasks/<key>/TASK.md`, later fetches print only what changed, and `.skribly/tasks/` is excluded locally, so fetched tickets stay out of commits.

## Update and remove

```bash
agent-skills update                                     # the newest release tag, then every install follows
cd ~/agent-skills && git pull && agent-skills sync      # or by hand: refresh everything that was installed
agent-skills uninstall --target all                     # user scope
agent-skills uninstall --target all --project ~/code/transit-board
```

Installs are recorded in `~/.config/agent-skills/installs.json` with a hash of each file. `uninstall` removes only what agent-skills installed, keeps files you edited unless you pass `--force`, and deletes folders it leaves empty. A file agent-skills did not write is never overwritten; with `--force` it is moved to `<path>.bak-agent-skills` first.

## CLI reference

| Command | Purpose |
| --- | --- |
| `agent-skills list [--json]` | The catalogue |
| `agent-skills install --target <agents\|all> [--scope user\|project] [--project <dir>] [--skills a,b] [--link\|--copy] [--format skills\|rules] [--legacy-windsurf] [--no-detect] [--dry-run] [--force]` | Install |
| `agent-skills uninstall --target … [--scope] [--project] [--skills] [--dry-run] [--force]` | Remove only what was installed |
| `agent-skills sync [--dry-run]` | Re-apply every recorded install after `git pull` |
| `agent-skills project [--project <dir>] [--dry-run] [--json]` | Detect the project into `.skribly/project.json`, keeping values set by hand |
| `agent-skills agent-files [--project <dir>] [--check] [--prune] [--force] [--skills a,b\|all] [--agents gemini] [--dry-run] [--json]` | Generate the per-agent files of a repository from its `AGENTS.md`; see [Project instruction files](/skills/agents/#project-instruction-files) |
| `agent-skills doctor [--project <dir>] [--json]` | Agents, installs, trackers, hook, attribution and whether each agent is configured for the repository |
| `agent-skills hooks install\|uninstall\|status [--project <dir>] [--force]` | The `commit-msg` hook |
| `agent-skills config attribution off\|on\|status [--project <dir>]` | Claude Code attribution |
| `agent-skills tasks fetch\|attachments\|list\|comment-draft\|event\|detect\|check` | The tracker client; `event` prints the `skills.task.completed` event of a task |
| `agent-skills manifest [--check\|--write]` | Validate skills, sync shared files, regenerate `skills.json` |

## With Skribly Agent

[Skribly Agent](/agent/skills/) clones agent-skills, shows the catalogue from `skills.json` (a stable v1 contract with a JSON schema), installs the chosen skills per project and per agent through this CLI, and puts the project's commands and conventions into every task file. It runs the CLI with its own runtime, so no separate Node.js is needed there.

## Read next

- [Supported agents](/skills/agents/)
- [Updates](/skills/updates/)
- [Uninstall](/skills/uninstall/)
- [Troubleshooting agent-skills](/skills/troubleshooting/)
