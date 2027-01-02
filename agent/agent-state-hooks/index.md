# Agent state from hooks

> Let Claude Code, Gemini CLI, Codex and Cursor tell Skribly Agent when they work, wait for you or end a turn, instead of the app reading it from the screen.

By default, Skribly Agent reads the state of a session from the agent's screen and its output. **Agent state from hooks** lets the agent report its own state instead: when you turn it on for an agent, the app adds a few hook entries to that agent's settings file. Each hook runs a small script that tells the app which pane it is in and what just happened.

It is off until you turn it on, and it is available for Claude Code, Gemini CLI, Codex and Cursor.

## Turn it on or off

1. Open **Settings → Sessions & control** and find **Agent state from hooks**.
2. For the agent you want, press **Turn on hooks**. The app first shows the file it will change and asks you to confirm.
3. To undo it, press **Remove hooks** and confirm. The app removes only its own entries from the file. When no agent has the hooks any more, it deletes the script and stops the local endpoint.

Your own hooks in the same file stay as they are. Turning the hooks on twice changes nothing.

<Aside type="note" title="Codex">
Codex runs new hooks only after you trust them in its `/hooks` view. Until then, the pane keeps reading the state from the screen.
</Aside>

## What each event means

| Agent | Working | Waiting for you | Turn done |
| --- | --- | --- | --- |
| Claude Code | `UserPromptSubmit`, `PostToolUse` | `Notification` | `Stop` |
| Gemini CLI | `BeforeAgent`, `AfterTool` | `Notification` | `AfterAgent` |
| Codex | `UserPromptSubmit`, `PostToolUse` | `PermissionRequest` | `Stop`, `Interrupt` |
| Cursor | `UserPromptSubmit`, `PostToolUse` | `PermissionRequest` | `Stop` |

With the hooks on, the pane shows **Waiting for you** when the agent asks for permission or sends a notification, and ends the turn when the agent stops, as the agent itself reports it. The screen still decides when no hook has spoken, after you type, after 30 minutes, and whenever an approval prompt is on screen.

## Files and the local endpoint

| Agent | File |
| --- | --- |
| Claude Code | `~/.claude/settings.json`, or the folder from `CLAUDE_CONFIG_DIR` |
| Gemini CLI | `~/.gemini/settings.json`, or the folder from `GEMINI_CLI_HOME` |
| Codex | `~/.codex/hooks.json`, or the folder from `CODEX_HOME` |
| Cursor | `~/.cursor/hooks.json`, or the folder from `CURSOR_HOME` |

- Before the first change, the app keeps a copy of the file in `backups/agent-hooks` in its data folder, readable by its owner only.
- The file is edited in place, so comments and your own entries stay.
- The hook script and `agent-hooks/endpoint.json` live in the app's data folder. The endpoint listens on `127.0.0.1` on a random port and takes only the pane id and the event name. A request without this installation's secret is refused.
- The hooks need the `node` command on `PATH`. If it is missing, the settings show **The node command is not on PATH, and the hooks need it.**
- If some of the app's entries were changed or removed by hand, the settings say so. Remove the hooks and turn them on again.

This setting is not stored in `settings.json`: it is on for an agent while the app's entries are in that agent's file.
