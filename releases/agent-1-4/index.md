# Agent 1.4: every agent one click away

> Skribly Agent 1.4: install and sign in to an agent with one click, Grok Build and Antigravity CLI, a view of the work of a day, a session archive and warnings about conflicts.

Skribly Agent 1.4 makes it easier to start with an agent and to keep order when many of them work. It also fixes many small faults of the window, most of them on Windows.

| | |
| --- | --- |
| Version | 1.4.1 |
| Released | 2 January 2027 (1.4.0: 1 January 2027) |
| Before | 1.3.1 |
| Systems | macOS 13 or later (Apple silicon and Intel), Windows 10 and 11 (x64 and ARM64), Linux x64 |
| Download | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licence | MIT |

## Added

- **Install and sign in with one click.** Click an agent that is missing. The app installs it, with Node.js or Python first when its installer needs them, and then opens the sign-in of the agent. See [Connect Claude Code, Cursor and Antigravity](/agent/agents/#connect-claude-code-cursor-and-antigravity).
- **Grok Build and Antigravity CLI** are built-in agents now, which makes fifteen. Grok Build is the successor of the Cursor CLI; Cursor Agent stays.
- **Agent work.** A new view shows what the agents did on one day, one session on a timeline, or two sessions side by side. See [Agent work](/agent/agent-work/).
- **Order in many sessions.** An archive with a search, labels, notes, an order of your own, and a reminder about a session you left. See [Session tools](/agent/session-tools/).
- **Warnings.** The app says when two sessions change the same file, and when an agent keeps repeating a command that fails. **Stop every agent** ends the turns of all agents at once. See [Warnings about shared files](/agent/session-tools/#warnings-about-shared-files-and-failing-commands).
- **Worktrees that will conflict** are named before you merge them. See [Worktrees](/agent/worktrees/#worktrees-that-will-conflict).
- **Compare any two points.** The review page compares any two commits or two turns of an agent.
- **More in the chat.** Reply to one earlier answer, bookmark an answer, edit a message that waits in the queue, save the conversation as Markdown and send one message to several models. See [Chat tools](/agent/chat-tools/).
- **Previews** of images and attachments, Mermaid diagrams and LaTeX formulas.
- **Browser.** Find text on a page and pick an element for the chat. See [Browser](/agent/browser/#find-on-the-page).

## Changed

- Claude Code no longer needs Node.js: without npm it is installed with its own installer.
- The Skribly MCP server in every session, an experimental switch that is off at first, now also covers Qwen Code, Amp, OpenCode, Goose and every agent over ACP.

## Fixed in 1.4.1

- **Cursor on Windows.** A message with several lines reaches Cursor Agent now. In 1.4.0 it ended with an error.
- **Rewind and the copy of a chat** are in the **…** menu of a message. See [Session tools](/agent/session-tools/#rewind-to-a-message).
- **Permission modes.** Cursor Agent, Antigravity CLI and Claude Code have **Auto (agent review)**, and the menu lists only the modes an agent has. See [Permission modes](/agent/sessions/#permission-modes).
- **Copy and paste in a terminal**, also with a right click. See [Terminals](/agent/terminals/#copy-and-paste).
- **Developer tools** open beside or below the page, not in a window of their own.
- **New session** opens with **Chat** chosen and remembers the mode you pick after that.

## Upgrading

Skribly Agent 1.1.0 and newer find the latest version by themselves and install it when you restart or quit. From 1.0.x, install it once by hand from [the download page](https://agent.skribly.pl/download/) or with one command.

Every change of the release is listed in the [Changelog](/changelog/).
