# Updates

> How to keep agent-skills current - agent-skills update moves a clone to the newest release tag, npx and the plugins of Claude Code, Codex and Gemini CLI update their own way, and sync refreshes every install.

agent-skills is a git repository. Updating it means getting the newer files and letting the CLI apply them to every place it installed skills.

## Update a clone

```bash
agent-skills update                                    # the newest release tag, then sync for every install
agent-skills update --dry-run                          # the plan, without changing anything
cd ~/agent-skills && git pull && agent-skills sync     # by hand: every recorded install, user and project scope
agent-skills sync --dry-run                            # what sync would change, without changing it
agent-skills doctor                                    # what is installed where, each problem with its fix
```

- **User scope** installs are symlinks to the repository, so `git pull` alone updates the skills you have; `sync` re-applies each recorded install.
- **Project scope** installs are copies, so they change only when `sync` runs. A file you edited by hand is kept unless you pass `--force`; with `--force` it is first moved to `<path>.bak-agent-skills`.
- `sync` re-applies the skills each install already has. A new skill comes with `agent-skills install --skills <name>`, or in a project with `agent-skills init` run again, which adds the skills that fit the stack and keeps your `project disable` and `project enable` choices.

Every install is recorded in `~/.config/agent-skills/installs.json`, so `sync` knows every place to refresh. The record also keeps the source repository, the tag or commit and the tree hash of each skill, which `agent-skills audit <path|repo>` compares. Restart the agent (or open a new chat) afterwards so it reads its skills folder again.

`agent-skills update` finds the newest release tag of the repository the clone came from (`git ls-remote`, no token), moves the checkout to it and runs `sync`. `--channel beta` also takes beta tags and `--remote <url>` asks a fork. A checkout with local changes is never touched: commit or stash them first.

## Update an npx install or a plugin

- **npx**: an install made with `npx github:skribly/agent-skills` has no clone to move, so `agent-skills update` prints the command to run, for example `npx -y github:skribly/agent-skills#v0.5.0 sync`.
- **Claude Code**: `claude plugin update agent-skills@skribly`.
- **Codex**: `codex plugin marketplace upgrade skribly`.
- **Gemini CLI**: installed with `--auto-update` it updates itself; otherwise `gemini extensions update agent-skills`.
- **Cursor** and **Antigravity**: their plugin manifests carry the release version too; update the plugin where you installed it, from the marketplace or with `agy plugin`.

The plugin version is the release version, so a plugin moves only when a release is tagged. Releases are git tags `vX.Y.Z` on `main` of [skribly/agent-skills](https://github.com/skribly/agent-skills), each published as a GitHub release with its changelog.

## Read next

- [Install](/skills/install/): user scope or project scope, Windows, removing everything.
- [Uninstall](/skills/uninstall/): the skills, hooks, plugins and the CLI.
- [Train the skills for your project](/skills/train/): `init` and the project switches.
- [Changelog](/changelog/): what changed in each release.
