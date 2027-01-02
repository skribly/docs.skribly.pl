# Agent 1.2: build an extension by describing it

> Skribly Agent 1.2: describe a plugin in your own words and one of your coding agents builds it under the app's guard, within a time limit and a budget, then it waits for your review.

Skribly Agent 1.2 lets you build a plugin by describing it. You write what you need in your own words, one of your installed coding agents builds the plugin in its folder under the app's guard, and the result waits on the review page. Nothing is enabled automatically. The app never calls a model itself and pays for nothing: your own agent does the work, with its own login.

| | |
| --- | --- |
| Version | 1.2.0 |
| Released | 5 December 2026 |
| Before | 1.1.0 |
| Systems | macOS 12 or later (Apple silicon and Intel), Windows 10 and 11 (x64 and ARM64), Linux x64 |
| Download | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licence | MIT |

## Added

- **Describe a new extension** in Extend the agent: write a wish, keep or change the suggested plugin name, pick the coding agent that builds it, check **Time limit (minutes)** (30 by default, 5 to 120) and **Budget (USD)** (2 by default, 0.25 to 10), allow package installs only if the plugin needs them, and press **Build**. See [Build from a wish](/agent/extend/#build-from-a-wish).
- **The brief**: the app writes `BRIEF.md` into the plugin's folder from a versioned template, with your wish, the `@skribly/agent-plugin` types and the plugin guide (both now ship with the app), the manifest rules and allowed permissions, and what to deliver: `PLAN.md`, the code, tests run by `node --test` and a README. The agent starts in a pane in that folder with the brief as its first prompt.
- **The build guard**: Claude Code builds with a settings file of its own and the project's settings switched off. Its hook allows edits only inside the plugin's folder, reading commands with their own safe options, and `mkdir -p`, `touch` and `cd` inside the folder; running the plugin's own code, such as its tests, and package installs (when you allowed them) wait until you say yes in the agent's own prompt. It refuses writes elsewhere, deleting, git, redirects and command substitution, node options that load other code, downloaders and tools that run downloaded code, and agent or package-manager configuration inside the plugin, judging each path by where it really is. Codex builds in its `workspace-write` sandbox with approvals on request, no network unless allowed and no `AGENTS.md` read from the folder. Never a full-access mode. Other agents are listed but cannot build until they have a guard. The guard checks what the agent asks to do; it is not an operating-system sandbox, so read what the agent wrote before you allow a test run, which runs on your computer with your rights. An operating-system sandbox around test runs is planned.
- **The build pane** beside the terminal: time left, the session cost against the budget and the saved steps. The app stops the agent at the time limit or the budget. The cost comes from Claude Code's own session when you allow the app to read its history; otherwise only the time limit applies and the pane says so.
- **Every finished step is saved** in the plugin's history, and when the agent exits or you press **Stop and review**, the review page opens: permissions in plain words, the diff, the tests on click. A plugin that carries agent or package-manager configuration is refused.
- **Change this extension** on the review page: a follow-up wish runs the same flow and lands as a new reviewed commit.
- **Plugins survive app updates**: a manifest may leave out `apiVersion` to target the current plugin API; a plugin built for another API version is switched off and listed as **Needs an update** with the reason, and **Update for this version** opens Change this extension for it. A built-in item with the same id wins over a plugin's, the app moves its own files forward with a backup beside each and never touches a plugin folder, and a broken plugin never stops the app from starting. See [After an app update](/agent/extend/#after-an-app-update).
- **Install with one command**, with Homebrew or with Scoop, with no first-run warning. See [Install](/agent/install/#one-command).

## Upgrading

Skribly Agent 1.1.0 finds 1.2.0 by itself and installs it when you restart or quit. From 1.0.x, install 1.2.0 once by hand from [the download page](https://agent.skribly.pl/download/) or with one command; every later version arrives by itself.

Every change of the release is listed in the [Changelog](/changelog/).
