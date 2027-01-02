# Agent 1.5: several agents share the work

> Skribly Agent 1.5: review by a second agent, the chats of Claude Code in the agent panel, a pause when Claude's limit runs low, one tidy row under the message field and settings in tabs.

Skribly Agent 1.5 makes chats calmer to use and lets several agents share the work, so that the limit of one agent lasts longer.

| | |
| --- | --- |
| Version | 1.5.0 |
| Released | 2 January 2027 |
| Before | 1.4.1 |
| Systems | macOS 13 or later (Apple silicon and Intel), Windows 10 and 11 (x64 and ARM64), Linux x64 |
| Download | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licence | MIT |

## Added

- **Review by a second agent.** Another agent reads the changes of a chat and answers with at most five remarks. **Fix** sends the ones you keep back to the author. See [Let a second agent review](/agent/session-tools/#let-a-second-agent-review).
- **The chats of Claude Code in the agent panel.** Open a chat that Claude Code, Codex or Copilot CLI keeps on this computer and go on in the same session. A chat of Claude Code on the web can be added by its link; its answers are read on claude.ai. See [Chats of Claude Code and other agents](/agent/sessions/#chats-of-claude-code-and-other-agents).
- **A pause when Claude's limit runs low.** Automatic work for Claude waits and says why and until when. See [Pause automatic work at a low limit](/agent/settings/#pause-automatic-work-at-a-low-limit).

## Changed

- **One tidy row under the message field.** Attach, the model, the permission mode and send stay in sight. Everything else is in one menu with names.
- **Models have readable names**, and the effort is a scale of five bars.
- **Settings in tabs.** Six long sections are split into tabs. See [Settings](/agent/settings/#open-the-view).

## Fixed

- **Antigravity CLI** remembers the conversation in a chat and shows the tools it uses. The app knows whether you are signed in, and a commit message it writes no longer runs in your project folder. See [Supported agents](/agent/agents/#connect-claude-code-cursor-and-antigravity).
- **One task for several agents** starts by clicking their cards, and a chat that ended out of sight is listed in the inbox. See [Chat tools](/agent/chat-tools/#send-one-message-to-several-models).
- **A branch with unsaved work** is no longer called merged in the **Worktrees** view.

## Upgrading

Skribly Agent 1.1.0 and newer find 1.5.0 by themselves and install it when you restart or quit. From 1.0.x, install it once by hand from [the download page](https://agent.skribly.pl/download/) or with one command.

Every change of the release is listed in the [Changelog](/changelog/).
