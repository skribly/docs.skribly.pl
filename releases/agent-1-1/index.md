# Skribly Agent 1.1

> Skribly Agent 1.1: the first public release, with its source on GitHub, downloads and self-updates from the public repository, and what 1.0.x installs do once.

Skribly Agent 1.1 is the first release from the public repository [skribly/agent](https://github.com/skribly/agent). The source is open under the MIT licence, the installers are on its [GitHub Releases](https://github.com/skribly/agent/releases), and the app updates itself from there with no token and no account.

| | |
| --- | --- |
| Version | 1.1.0 |
| Released | 5 December 2026 |
| Before | 1.0.37 |
| Systems | macOS 12 or later (Apple silicon and Intel), Windows 10 and 11 (x64 and ARM64), Linux x64 |
| Download | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licence | MIT |

## Added

- **Extend the agent**: plugins with their own code, each reviewed before it runs, with permissions you tick one by one, a history with restore and a sandbox. See [Extend the agent](/agent/extend/).
- **Settings for everything that was fixed in the code**, each with a default and a reset button, carried by the settings section of an exported archive.
- **Prompt suggestions** while you type to an agent; after `/` the list shows the agent-skills skills installed in the project.
- **Skills in this project**: the skills of the open workspace with their stacks, token cost and a switch per project.
- **Attention inbox**: one "Waiting for you" list for agents and tasks.
- **Labels** in the look of the kit on tasks, plan items and pipelines.
- **Test releases (beta)** in Settings → Updates, off by default.
- **About and authors**: the five co-authors, and the licences of every library the app ships.
- Tasks: edit a custom task after it started, archive and restore finished tasks, and a task that finishes by itself when its branch is merged.

## Changed

- The app reads its updates from the GitHub Releases of `skribly/agent`, the repository of its own code, on every system.
- The vendored `@skribly/core` is the 0.3.0 release, and the interface is built on the shared `@skribly/ui` kit.
- Community files for contributors: how a change goes in, the supported versions and the code of conduct.

## Upgrading from 1.0.x

Skribly Agent 1.0.x reads its updates from its former place and does not find 1.1 by itself. Install 1.1 once by hand from [the download page](https://agent.skribly.pl/download/); it keeps your data, and every later version arrives by itself. A GitHub token saved by 1.0.x for updates is deleted from the app's secret store at the first start.

The installers are not signed. macOS asks once on the first launch and Windows may show SmartScreen; [Install](/agent/install/) says what to click.

Every change of the release is listed in the [Changelog](/changelog/).
