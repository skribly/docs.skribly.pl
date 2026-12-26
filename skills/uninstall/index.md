# Uninstall agent-skills

> How to remove agent-skills - the skills from one agent, one project or everywhere, the hooks and guards, the plugins of Claude Code and Gemini CLI, and the CLI with its clone and record.

agent-skills removes only what it installed. Every install is recorded in `~/.config/agent-skills/installs.json` with a hash of each file, so `uninstall` knows what is its own and what you changed.

## Remove the skills

```bash
agent-skills uninstall --target all --dry-run                               # what would go, without removing it
agent-skills uninstall --target all                                         # user scope, every agent
agent-skills uninstall --target claude,codex                                # user scope, only these agents
agent-skills uninstall --target all --project ~/code/transit-board          # one project
agent-skills uninstall --target all --skills wcag-audit,seo-audit           # only these skills
agent-skills uninstall --gone                                               # forget projects whose folder is gone
```

- A file you edited is kept and listed; `--force` removes it too.
- Folders left empty are deleted.
- In a project, the removed skills also leave its `skills-lock.json`.
- `--gone` only forgets the record of project folders that no longer exist; nothing on disk is touched.
- `windsurf` and `all` also remove what older versions wrote to `.windsurf/`.

To drop one skill from a project and keep the rest, `agent-skills project disable <skill> --project <dir>` is gentler: `init` then leaves it out from then on.

## Remove the hooks and guards

If you installed them, remove them before the CLI, while the command still exists:

```bash
agent-skills hooks uninstall                          # the commit-msg hook; your own earlier hook comes back
agent-skills hooks uninstall --agent-guard            # the delete guard of your agents
agent-skills hooks uninstall --test-guard             # the test guard of your agents
agent-skills hooks uninstall --portable-guard         # the portable guard of your agents
agent-skills config attribution on                    # Claude Code's own attribution, as before
```

Add `--project <dir>` for a project's hooks.

## Remove a plugin

A plugin is removed by the agent that installed it:

- **Claude Code**: `claude plugin uninstall agent-skills@skribly`, then `claude plugin marketplace remove skribly` if you added the marketplace only for it.
- **Gemini CLI**: `gemini extensions uninstall agent-skills`.
- **Codex**, **Cursor** and **Antigravity**: remove the plugin where you installed it, from the plugin list or the marketplace.

An install made with `npx github:skribly/agent-skills install` is removed with `npx github:skribly/agent-skills uninstall --target all`, which reads the same record.

## Remove the CLI and the clone

```bash
cd ~/agent-skills && npm unlink -g agent-skills      # the agent-skills command, if you ran npm link
rm -rf ~/agent-skills                                # the clone
rm -rf ~/.config/agent-skills                        # the install record and settings
```

Remove the skills first: without the record, `uninstall` no longer knows what it installed. On Windows, delete `$HOME\agent-skills` and `$HOME\.config\agent-skills` in the same way.

## What stays in your projects

`agent-skills init` and `project` write files that belong to the project, so `uninstall` leaves them: `.skribly/project.json`, the READMEs of `.tasks/plans` and `.tasks/specs`, and the docs index block in `AGENTS.md`. Delete them in git if you no longer want them.

## With Skribly Agent

[Skribly Agent](/agent/skills/) installs skills through this same CLI, so those installs are in the same record and `agent-skills uninstall` removes them. A skill it had to copy without the CLI is not recorded: remove that folder by hand. To remove Skribly Agent itself, see [Uninstall Skribly Agent](/agent/uninstall/).

## Read next

- [Install](/skills/install/): user scope or project scope.
- [Updates](/skills/updates/): keep agent-skills current.
- [Troubleshooting agent-skills](/skills/troubleshooting/).
