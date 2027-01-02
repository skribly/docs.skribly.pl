# Agent tooling

> Commands of the agent-skills CLI that make coding agents safer and cheaper - a delete guard, a test guard, a portable guard, a work record, a status line, read-only permission presets, an MCP server over the skills, an MCP smoke test and a coding agent job for CI.

These commands sit next to the skills without being skills. Each is Node with no dependencies, runs on macOS, Linux and Windows, and every one that writes takes `--dry-run`.

| Command | What it does |
| --- | --- |
| `agent-skills hooks install --agent-guard` | a delete guard hook for every agent that has hooks |
| `agent-skills guard "<command>"` | says whether the guard would stop a command |
| `agent-skills hooks install --test-guard` | a test guard hook: an edit that weakens a test asks you first |
| `agent-skills hooks install --portable-guard` | a portable guard: a commit or push straight to `main`, a force push, an AI trailer, a secret, `rm -rf` outside the repository, or an edit of `.git/hooks`, `.agents/hooks` or agent settings is denied |
| `agent-skills hooks install --work-record --paid api\|subscription` | off by default: tokens and check results of a session go to the issue in your Skribly Tracker |
| `agent-skills statusline [install]` | one short status line: agent, model, branch, task, session tokens |
| `agent-skills permissions [--dry-run]` | allow lists of read-only commands per agent, from `.skribly/project.json` |
| `agent-skills mcp` | a local MCP server over the skill catalogue: list, describe, validate |
| `agent-skills mcp-smoke` | starts each configured MCP server, lists its tools, calls one read-only tool |
| `agent-skills audit <path\|repo>` | compares installed skills with a folder or a repository: same, modified, added, missing |
| `agent-skills eval --live --agent claude\|codex\|gemini` | runs trigger and near-miss prompts through the installed agent after you type yes |
| `templates/ci/` | a coding agent in CI on an issue label: plan, code, review, draft pull request |
| `agent-skills init --mcp` | adds the official MCP server of each detected framework to each agent's project MCP file |
| `agent-skills rules [--check]` | the rule dictionary for the files in hand, and its line checks over a project ([Rule dictionary](/skills/rules/)) |
| `templates/nightly/` | a nightly report of a repository: checks, audit, outdated packages, agent branches |
| `deps-update/scripts/dependabot.mjs` | one Dependabot preset for the detected stack |
| `/upgrade` | a major version of a framework or runtime by its migration guide, one area at a time |

## Delete guard

```bash
agent-skills hooks install --agent-guard                 # Claude Code, Codex, Gemini CLI, OpenCode
agent-skills hooks install --agent-guard --agents all    # also Cursor and GitHub Copilot
agent-skills hooks status --agent-guard
agent-skills hooks uninstall --agent-guard
```

The guard reads each shell command an agent is about to run. These make the agent **ask you** instead of running it:

- a recursive or forced delete of the file system root, the home folder or a folder above it, a `.git` folder, anything outside the project or the whole project;
- a delete of 20 or more tracked files at once;
- `git clean --force`, and `rsync --delete` into those places;
- a delete hidden in inline code (`node -e`, `python -c`, `sh -c`, `eval`, PowerShell `-Command`).

Deleting a few files inside the project, or ignored folders such as `node_modules` and `dist`, passes. The guard fails closed: an option it does not know counts as recursive and forced, wrappers such as `sudo`, `env` and `xargs` are looked through, and a path it cannot resolve asks. Install and uninstall touch only the guard's own entries; your own hooks stay.

| Agent | File | Answer |
| --- | --- | --- |
| Claude Code | `.claude/settings.json` | asks you |
| Codex | `.codex/hooks.json` | refuses with the reason, so the agent asks you |
| Gemini CLI | `.gemini/settings.json` | refuses with the reason, so the agent asks you |
| OpenCode | `.opencode/plugins/agent-skills-delete-guard.js` | refuses with the reason |
| Cursor | `.cursor/hooks.json` | asks you |
| GitHub Copilot | `.github/hooks/agent-skills-delete-guard.json` | refuses with the reason |

The guard itself lives in `.agents/hooks/delete-guard.mjs`: commit that folder with the hook files, or run the install once per person. Codex runs hooks only with `codex_hooks = true` under `[features]` in `~/.codex/config.toml`.

## Test guard

```bash
agent-skills hooks install --test-guard                  # Claude Code, Codex, Gemini CLI
agent-skills hooks install --test-guard --agents all     # also GitHub Copilot
agent-skills hooks status --test-guard
agent-skills hooks uninstall --test-guard
```

The test guard is a second hook next to the delete guard. A failing test is fixed in the code, not by changing the test (the rule of the `test-loop` skill), and the guard makes that rule hold. It reads each file edit and shell command an agent is about to run, and an edit of an **existing test** makes the agent **ask you** when it:

- removes an assertion (`expect`, `assert`, `should` and their like), also by commenting it out;
- swaps a strict matcher such as `toBe` or `assert.strictEqual` for a loose one such as `toBeTruthy`, `expect.any` or `assert.ok`;
- adds `.skip`, `.skipIf`, `.only`, `.todo`, `xit`, `fit`, `skip: true`, `@pytest.mark.skip` or `#[ignore]`;
- raises a timeout, or sets it to 0, which turns it off;
- changes a stored snapshot other than by adding to it, or deletes the test.

A shell command asks when it updates snapshots (`--updateSnapshot`, `-u` for jest, vitest or Playwright, `--update-snapshots`, `UPDATE_SNAPSHOTS=1`), or deletes, moves, copies over, overwrites or rewrites a test or a folder that holds tests (`rm`, `mv`, `cp`, `>`, `tee`, `sed -i`, `truncate`), also inside `bash -c`, behind `xargs` and after a `cd`. A `find` with an action such as `-delete` or `-exec` asks whenever one of its folders holds tests, whatever its filters say. `git checkout` and `git restore` of tests and `git clean` over a folder with tests ask too. When the guard cannot tell (a glob, a path with `$`, an option of `find`, `env`, `sudo` or `xargs` it does not know), it asks. New test files, new tests, new assertions and edits of files that are not tests pass. A test is a `*.test.*` or `*.spec.*` file, a code file under a `test`, `tests`, `spec`, `__tests__` or `e2e` folder, `test_*.py`, `*_test.go` and their like, a snapshot or a test runner config. Unreadable hook input asks, and a crashed guard blocks in Claude Code.

| Agent | File | Watches | Answer |
| --- | --- | --- | --- |
| Claude Code | `.claude/settings.json` | Edit, MultiEdit, Write, shell | asks you |
| Codex | `.codex/hooks.json` | shell, `apply_patch` | refuses with the reason, so the agent asks you |
| Gemini CLI | `.gemini/settings.json` | `replace`, `write_file`, shell | refuses with the reason, so the agent asks you |
| GitHub Copilot | `.github/hooks/agent-skills-test-guard.json` | `edit`, `create`, shell | asks you |

The guard lives in `.agents/hooks/test-guard.mjs`. Cursor, Antigravity CLI, OpenCode, Devin, Kiro, Augment and Cline are not wired, because the input their hooks get for a file edit is not documented well enough to check; there the rule stays written in `test-loop`. `agent-skills hooks status` and `agent-skills doctor` show both guards, the agents each one is wired for and the agents the test guard cannot run for.

## Portable guard

```bash
agent-skills hooks install --portable-guard              # Claude Code, Codex, Gemini CLI, Cursor
agent-skills hooks status --portable-guard
agent-skills hooks uninstall --portable-guard
```

The portable guard is one hook for Claude Code, Codex, Gemini CLI and Cursor. It denies, with a reason, a commit or push straight to `main` that is not a merge from `develop`, a force push, an AI trailer in a commit message, a secret in a tracked file, `rm -rf` outside the repository, and edits to `.git/hooks`, `.agents/hooks/`, `.agents/hooks.json` or agent settings files, by an edit or by a shell command that writes there. A push to `develop` passes. The guard lives in `.agents/hooks/guard.mjs`. The plugin's `hooks/hooks.json` lists no hook, so adding the plugin starts nothing you did not install with `agent-skills hooks install`.

| Agent | File | Watches |
| --- | --- | --- |
| Claude Code | `.claude/settings.json` | Edit, MultiEdit, Write, shell |
| Codex | `.codex/hooks.json` | shell, `apply_patch` |
| Gemini CLI | `.gemini/settings.json` | `replace`, `write_file`, shell |
| Cursor | `.cursor/hooks.json` | `preToolUse` |

## Work record

```bash
agent-skills hooks install --work-record --paid subscription  # or api: how your agents are paid for
agent-skills hooks status --work-record                       # wired where, on for you or not, the last try
agent-skills hooks install --work-record --paid off           # off for you, the hook files stay for the others
agent-skills hooks uninstall --work-record
```

Since 0.6.0. The hook tells your Skribly Tracker, 0.6.0 or newer, what a session of Claude Code or Codex used, so the issue shows it in its [work record](/tracker/agent-work/). It is off until you choose it: the hook files belong to the repository, the choice is yours and is kept in your home folder.

| Sent | From |
| --- | --- |
| Tokens by model | Claude Code and Codex, from the agent's own counts |
| A check and its result | Claude Code only: tests, lint, type check and build |
| The rules in force | The name and the SHA-256 of `AGENTS.md`, once per session |

No prompt, answer, command output or file is sent. The address and the token are the ones the `task` skill uses, `SKRIBLY_TRACKER_URL` and `SKRIBLY_TRACKER_TOKEN`, and the address must be `https`, or `http` on your own computer. The hook reports to the one task in `.skribly/tasks/` (or the older `.tasks/`) whose `STATE.md` names the current branch; with none or several it sends nothing. What does not arrive waits for the next event, for 30 days at most. Inside Skribly Agent the hook is silent.

## Status line

```bash
agent-skills statusline install            # Claude Code: statusLine in ~/.claude/settings.json
agent-skills statusline --agent codex      # in tmux or a shell prompt
```

One line such as `claude · Model X · feat/favorites · task 482 · 42k tok (21%)`: the agent, the model, the git branch, the task of `.skribly/tasks/` whose `STATE.md` names that branch, and the tokens of the session. Codex and Gemini CLI have no status line of their own, so for them the line goes into tmux (`status-right "#(agent-skills statusline --agent codex --no-stdin)"`) or a prompt. A `statusLine` that is not ours is kept unless you pass `--force`.

## Permission presets

```bash
agent-skills permissions --dry-run
agent-skills permissions --agents claude,codex
```

Writes allow lists of read-only commands so agents ask less: `git status`, `git diff`, `git log`, `grep`, plus the `test`, `lint` and `typecheck` commands of the profile when each is a plain command. A command with shell operators, quotes or variables, or with a word that writes, pushes, deletes, installs or reaches the network (`--fix`, `--write`, `push`, `rm`, `curl`, `npx`), is listed as `skipped` and never allowed.

| Agent | File |
| --- | --- |
| Claude Code | `.claude/settings.json`, `permissions.allow` |
| Codex | `.codex/rules/agent-skills.rules` |
| Gemini CLI | `.gemini/settings.json`, `tools.allowed` |
| OpenCode | `opencode.json`, `permission.bash` |

Entries are added; your own allow and deny entries stay. Codex, Gemini CLI and OpenCode match by prefix, so keep write flags out of the profile's commands. Cursor, Copilot and Devin keep their allow lists in their own settings, which this command does not write.

## The catalogue over MCP

`agent-skills mcp` starts a local MCP server on standard input and output, so an agent can look skills up without installing them. It has three read-only tools: `list_skills`, `describe_skill` and `validate_skill`, which checks a skill of the library by name or a skill folder of the project by path.

## MCP smoke test

```bash
agent-skills mcp-smoke --dry-run          # what would be started
agent-skills mcp-smoke --timeout 15
agent-skills mcp-smoke --server notes --no-call
```

Reads the MCP servers of `.mcp.json`, `.cursor/mcp.json`, `.gemini/settings.json`, `.vscode/mcp.json`, `opencode.json` and `.codex/config.toml`. Each local server is started without a shell, asked for its tools, and when a tool says it is read-only and needs no arguments, that tool is called; then the server is stopped. Remote servers are listed as skipped and never contacted. One line per server (`ok`, `fail`, `skip`), and exit code 1 when one fails. In a repository you did not write, run `--dry-run` first: the command starts the programs the project configures.

## A coding agent in CI

`templates/ci/` in the repository holds a GitHub Actions workflow, a GitLab CI file and `run-agent.mjs`. Adding a label to an issue runs the agent in three phases, plan, code and review, with a budget of turns, minutes and changed files, and ends with a draft pull or merge request. Nothing merges. Secrets come only from the CI secret store, and the issue text never reaches a shell line. The same runner works from a timer on your own server.

## Framework MCP servers

```bash
agent-skills init                 # names the official MCP servers it found
agent-skills init --mcp --dry-run # what would be added
agent-skills init --mcp
```

`init` offers the MCP server that the vendor of each detected framework publishes: Next.js (`next-devtools-mcp`), the Angular CLI, Svelte, Nuxt (remote), Laravel Boost once `laravel/boost` is installed, Dart and Flutter, Go's `gopls` and Terraform. Each command is the one on the vendor's MCP page. `--mcp` adds them to the project MCP file of each chosen agent, in the shape that agent reads: `.mcp.json` (Claude Code), `.cursor/mcp.json`, `.vscode/mcp.json` (Copilot), `.gemini/settings.json` (Gemini CLI and Antigravity) and `.codex/config.toml`. A server you already configured under the same name is never changed, a JSON file keeps a `.bak-agent-skills` copy, and a second run changes nothing. Check the result with `agent-skills mcp-smoke`.

## Nightly report

`templates/nightly/` holds `nightly-report.mjs` (Node with no dependencies) with a systemd user service and timer, and a README with a cron line instead. Each night it runs the checks of `.skribly/nightly.json`, or the plain `test`, `lint`, `typecheck` and `build` commands of `.skribly/project.json`, then `npm audit` or `composer audit` and `npm outdated`, and counts the agent branches and CI agent reports of the last day. It writes `.skribly/reports/nightly-<date>.md` with one line per item: its state, its time and the first error line. Every program starts without a shell and with a timeout; nothing in the repository is installed, fixed, committed or pushed, and nothing is sent anywhere. `--strict` exits 1 on a failure, for a notifier of your own.

## Dependabot preset

```bash
node skills/deps-update/scripts/dependabot.mjs            # print it
node skills/deps-update/scripts/dependabot.mjs --write    # write .github/dependabot.yml
```

The script reads the stack of the repository and writes one entry per ecosystem and folder (npm, bun, composer, pip, uv, bundler, gomod, cargo, maven, gradle, nuget, docker, docker-compose, terraform and GitHub Actions; test fixtures left out). All entries run weekly on the same day and time (`--day`, `--time`, `--timezone`); minor and patch updates are grouped into one pull request per ecosystem, a major comes alone, and security updates are grouped apart so they arrive at once. An existing different file is kept unless you pass `--force`. The `deps-update` skill offers it and writes it only after your OK.

## Provenance and audit

Each skill folder in `installs.json` records the source repository, the tag or commit and the tree hash. `agent-skills audit <path|repo>` compares the installed set with a local folder or a cloned repository and lists each skill as same, modified (both hashes and the files that differ), added or missing. Exit 1 on a modified or missing skill.

## Live evals

Every skill has trigger and near-miss prompts. `agent-skills eval` checks their shape offline. `agent-skills eval --live --agent claude|codex|gemini --runs 3` runs them through the installed agent, also without the skill, and writes `evals/results/<date>-<agent>.json` with the pass rate and the token and cost delta. The live run prints an estimate and waits for a typed yes. An agent's shell is refused.

## Major upgrades

`/upgrade` (or `$upgrade` in Codex) moves a project to a new major version of its framework or runtime, such as Next.js 16, Laravel 12 or Django 5. It reads the installed version from the lock file and the migration guide of the target version, and runs the vendor's own tool (`next upgrade`, `ng update`, a codemod, `rector`, `django-upgrade`, `rails app:update`) only after it shows you that tool's plan. The guide is split into areas of one commit each. Every area gets a failing or pinning test first, a bump through the package manager, only the changes the guide names and the checks, and waits for your OK before the next one. An area that stays red is reverted alone. Routine minor and patch bumps stay with `deps-update`.

## Read next

- [Rule dictionary](/skills/rules/): `agent-skills rules` and `rules --check`.
- [How it works](/skills/how-it-works/): the pipeline and its guardrails.
- [Commits without AI trailers](/skills/commits/): the commit-msg hook and the attribution setting.
- [Troubleshooting](/skills/troubleshooting/): `agent-skills doctor`.
