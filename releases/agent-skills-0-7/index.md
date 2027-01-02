# agent-skills 0.7

> agent-skills 0.7.0: five new skills for API design, data modelling, observability, incidents and prompt tests, fifteen deeper ones, and one task folder shared with Skribly Agent.

agent-skills 0.7.0 covers five stages of the work no skill covered before, from the contract of an API to the hour after an outage, and it goes deeper in fifteen skills you may use every day. The task folder is now the one Skribly Agent uses, and a mistyped option no longer runs a command for real.

It is release train 0.7. `@skribly/core` and `@skribly/ui` follow a later train, so core 0.3.0 and ui 0.3.0 go with it; see [Compatibility](/reference/compatibility/).

| | |
| --- | --- |
| Version | 0.7.0 (30 December 2026) |
| Before | 0.6.0 |
| Skills | 65 (60 in 0.6.0) |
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

## Before you update

- **The `task` skill writes `.skribly/tasks/<key>/`.** A task that already has a folder in `.tasks/` stays there until you close it, and nothing is moved. The old folder is read for one release train. See [Files the skills leave behind](/skills/catalog/#files-the-skills-leave-behind).
- **An option no command knows is refused** with exit code 1, before anything is written. A script of yours that passes one was ignored so far and stops now.

## Added

- **Five new skills**: [`api-design`](/skills/skill/api-design/), [`data-modeling`](/skills/skill/data-modeling/), [`observability`](/skills/skill/observability/), [`incident`](/skills/skill/incident/) and [`prompt-evals`](/skills/skill/prompt-evals/). `init` installs `prompt-evals` only in a project that uses the SDK of a model provider or an agent framework.
- **Fifteen deeper skills**: `debug`, `review`, `refactor`, `blast-radius`, `plan`, `spec`, `api-tests`, `backend-tests`, `e2e-tests`, `perf-backend`, `db-migrations`, `docker`, `ci-setup`, `security-audit` and `framework-guide` have decision tables, worked examples and the cases that go wrong. No token budget was raised; see [Token cost](/skills/token-cost/).
- **`wcag-audit` has rules of its own** beside axe-core: target size, focus order, visible focus and focus hidden under other content. It walks the keyboard focus over the page to check them.
- **`agent-skills eval results`** shows what your live evals measured for each skill and agent: cases passed, and the tokens and cost against a run without the skill. It runs no agent.
- **`agent-skills tasks new <id> <title>`** starts a task that has no issue, and `tasks list --local` lists the tasks begun in Skribly Agent too.

## Changed

- `agent-skills <command> --help` prints the help of that command and runs nothing. Before, `uninstall --target all --help` removed the skills.
- A slip in an option gets the nearest known one: `unknown option --dryrun (did you mean --dry-run?); nothing was done`.
- The errors of every command speak Polish with `--lang pl` or `AGENT_SKILLS_LANG=pl`. With `--json` they stay English.
- What people typed in a tracker stands in `TASK.md` as a quote, so a line of an issue cannot look like a section of the file.

## Fixed

- The guard hook refuses a payload that is JSON but not an object. Such a payload was let through unjudged.
- `agent-skills guard` reads a command written without quotes whole: `guard rm -r --force /` lost `--force`.
- The page audit works on a page with a strict Content Security Policy, which refused the added script before.
- Scripts that read a diff name files the same way on Windows when the folder has a short name.
- Long or damaged inputs are read in one pass in many scripts. Some of them took seconds before, or longer.

Every visible change is listed in the [Changelog](/changelog/), and the full list is in the [release on GitHub](https://github.com/skribly/agent-skills/releases/tag/v0.7.0).
