# agent-skills 0.4

> agent-skills 0.4.0: the first public release, 57 skills, an install with no clone and no npm package, updates from the public repository, and plugins for Claude Code, Codex and Gemini CLI.

agent-skills 0.4.0 is the first release from the public repository [skribly/agent-skills](https://github.com/skribly/agent-skills). Anyone can install it, `agent-skills update` moves it to the newest release tag of that repository, and it needs no token, no account and no npm package.

It is release train 0.4. `@skribly/core` and `@skribly/ui` follow a later train, so core 0.3.0 and ui 0.3.0 go with it; see [Compatibility](/reference/compatibility/).

| | |
| --- | --- |
| Version | 0.4.0 (5 December 2026) |
| Before | 0.3.0 |
| Skills | 57 (39 in 0.3.0) |
| Requirements | `git` and Node.js 20 or newer |
| Licence | MIT |

## Install and update

```bash
npx github:skribly/agent-skills install --target all   # or: npx github:skribly/agent-skills init, in a project
agent-skills update                                     # later: the newest release tag, then every install follows
```

The same skills come as plugins: `claude plugin marketplace add skribly/agent-skills && claude plugin install agent-skills@skribly` for Claude Code, `codex plugin marketplace add skribly/agent-skills` for Codex, and `gemini extensions install https://github.com/skribly/agent-skills --auto-update` for Gemini CLI. Cursor and Antigravity read the same folder through `.cursor-plugin/plugin.json` and `.antigravity-plugin/plugin.json`, new in this release. [Install](/skills/install/) has every way.

## Added

- **Eighteen new skills**, among them `plan`, `spec`, `verify`, `e2e-check`, `improve`, `merge`, the guardrails `gate-convention`, `blast-radius` and `deslop`, `train-skills`, `framework-guide` and `upgrade`. See [All skills](/skills/skill/).
- **`agent-skills init`**: one command sets a project up, with the skills that fit its stack.
- **The rule dictionary**: one file per rule with its source and a good and a bad example, written as each agent's own rule files by `agent-skills rules --write`.
- **More agents**: Kiro, Junie, Augment, Cline, Continue, Trae, Zed and Antigravity CLI next to the agents of 0.3.0.
- **Trigger evals** for every skill and `agent-skills eval`, free and deterministic by default.
- **A delete guard** for coding agents and a security scan of skills.

## Changed

- `init` without a detected agent installs for the 8 common agents instead of every target.
- `doctor` explains every problem in plain words with its fix.
- The tree carries nothing private: `design-review` reads the forbidden words from the project, and the schema of the project profile has a public address.

## Upgrading from 0.3.0

A clone made before 0.4.0 updates with `git pull` once, then `agent-skills update`; later releases need only `agent-skills update`. Run `agent-skills agent-files --prune` once in each repository that an older version filled with skill copies.

Every change of the release is listed in the [Changelog](/changelog/).
