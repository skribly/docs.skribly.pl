# Agent 1.3: several agents at once

> Skribly Agent 1.3: see which agent needs you, open a session in its own window, run agents over ACP, follow your agents from a phone and keep pasted keys out of a chat.

Skribly Agent 1.3 is about working with several agents at once without losing track of them. It also closes security holes, so please update.

| | |
| --- | --- |
| Version | 1.3.0 |
| Released | 27 December 2026 |
| Before | 1.2.0 |
| Systems | macOS 12 or later (Apple silicon and Intel), Windows 10 and 11 (x64 and ARM64), Linux x64 |
| Download | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licence | MIT |

## Added

- **Know who needs you.** The state of Claude Code, Codex, Gemini CLI and Cursor can come from the agent's own hooks instead of the screen; see [Agent state from hooks](/agent/agent-state-hooks/). A finished session can be marked as settled, sessions from different projects can be put in a named group, and `Ctrl+Tab` in the Agents view steps through the sessions used last.
- **A session in its own window**, with its terminal, the files it changed and the diff of each.
- **Agents over ACP.** The **New session** dialog lists the agents of the Agent Client Protocol registry and starts the chosen one in a pane, with its transcript, plan and approvals. See [Agents over ACP](/agent/acp-agents/).
- **A better chat.** Hide the agent's work, find in the chat, open a side chat, start a chat without a project, mention a session, a pull request or a model, attach a snapshot of a window and continue a past session as a chat. A model on this computer, such as a local Ollama, can give your chats short titles. See [Chat tools](/agent/chat-tools/).
- **Pasted keys become chips.** An API key of a known shape that you paste or quote into a chat becomes a chip, and the agent gets it as an environment variable instead of text. The app also asks before text with such a key goes to an agent from the Code view, your review notes or a plan. What you type in a terminal is not checked.
- **Hide private data while the screen is shared.** A switch covers keys, tokens, e-mail addresses, account names and sign-in codes in the window, also in terminals. See [Hide private data](/agent/screen-sharing/).
- **From a session to a pull request.** The rocket button proposes a commit message and then commits, pushes and opens the pull or merge request in one confirmed step. A pull request can start as a draft, and a read-only agent can write a review tour. See [Send a session for review in one step](/agent/changes/#send-a-session-for-review-in-one-step).
- **Follow from your phone.** A view on the local network shows your chats and terminals. It is off by default and off again after every start. A guest link shows one chat thread only, and nothing a guest writes reaches the agent until you send it. See [Remote view and guest share](/agent/remote-view/).
- **Limits.** The subscription limits of Claude Code and Codex are in the title bar, and a session can continue after its limit resets. See [Subscription limits](/agent/settings/#subscription-limits-in-the-title-bar).
- **Skribly Tracker.** The app can report agent sessions, send the work record and take [answers from the issue page](/agent/tasks/#answers-from-the-issue-page). Each has a switch per project and is off at first. [Links from the Tracker](/agent/open-links/) open an issue in the app.
- **Every task file knows the project.** `TASK.md` carries the commands and conventions of [the project profile](/agent/skills/#the-project-profile), and a copy of `AGENTS.md` for an agent that does not read that file itself.
- **Extensions.** Save your plugins as a profile and take them to another computer, or change the Agent itself in a separate development build with [Deeper changes](/agent/extend/fork/).

## Changed

- **Plugins can no longer install npm packages.** A plugin that declares dependencies or has a `node_modules` folder is refused on the review page. Copy the code a plugin needs into its folder. See [Extend the agent](/agent/extend/).
- **Match installed to the project** is gone from the Skills view. The project profile takes its place, and skill files stay as installed.
- Long chats are faster: a streamed answer draws only its own row again.

## Security

- **Plugin code runs in an operating-system sandbox, offline**, on macOS, and on Linux with bubblewrap. Windows has no such sandbox yet, and neither has Linux without bubblewrap: there the app asks first, says so, and an allowed run has your rights. See [The sandbox around test runs](/agent/extend/#the-sandbox-around-test-runs).
- **A cloned repository can no longer lead the app outside the project** through symbolic links.
- **On Windows a prompt can no longer run as a command of cmd.exe.** Arguments of an agent, an editor command or an MCP server that is a batch file were joined without quotes.
- **Text typed in a tracker cannot pass for a section of `TASK.md`**: the description and the comments are quoted line by line.
- **No network calls by the app** now also stops remote images in the app's own window.

## Upgrading

Skribly Agent 1.1.0 and newer find 1.3.0 by themselves and install it when you restart or quit. From 1.0.x, install 1.3.0 once by hand from [the download page](https://agent.skribly.pl/download/) or with one command; every later version arrives by itself.

If one of your plugins declares npm packages, copy their code into the plugin's folder after the update.

Every change of the release is listed in the [Changelog](/changelog/).
