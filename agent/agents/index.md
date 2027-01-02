# Supported agents

> The 15 coding agents Skribly Agent detects and runs, how to install each one, and what each supports in panes, chat, resume, MCP and the shared browser.

Skribly runs the coding agents you already have, with their own logins and API keys. It looks for them in your `PATH` and in common install locations, and installs a missing one with one click, on the Dashboard or in **Settings → Agents**.

## Install commands

| Agent | Command | Install |
| --- | --- | --- |
| Claude Code | `claude` | `npm install -g @anthropic-ai/claude-code` |
| Codex CLI | `codex` | `npm install -g @openai/codex` |
| Cursor Agent | `cursor-agent` | `curl https://cursor.com/install -fsS \| bash` |
| Gemini CLI | `gemini` | `npm install -g @google/gemini-cli` |
| OpenCode | `opencode` | `npm install -g opencode-ai` |
| Copilot CLI | `copilot` | `npm install -g @github/copilot` |
| Aider | `aider` | `python -m pip install aider-install && aider-install` |
| Amp | `amp` | `npm install -g @ampcode/cli` |
| Factory Droid | `droid` | `curl -fsSL https://app.factory.ai/cli \| sh` |
| Qwen Code | `qwen` | `npm install -g @qwen-code/qwen-code` |
| Goose | `goose` | `curl -fsSL https://github.com/block/goose/releases/download/stable/download_cli.sh \| bash` |
| Crush | `crush` | `brew install charmbracelet/tap/crush` |
| Kimi CLI | `kimi` | `npm install -g @moonshot-ai/kimi-code` |
| Grok Build | `grok` | `curl -fsSL https://x.ai/cli/unified/install.sh \| bash` |
| Antigravity CLI | `agy` | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` |

After installing, choose **Settings → Agents → Detect again**; the list is cached for five minutes.

## Open the view

Choose **Settings** in the **Settings** section of the sidebar, then **Agents**. Each agent has a card with its vendor and command, its version and path when it is installed, and what it can do: **terminal · chat · pipelines**, or only **terminal** for an agent without a headless mode.

## How to install an agent and log in

<Steps>

1. Open **Settings → Agents**. On the card of a missing agent press **Install** and the agent's name. The app installs Node.js or Python first when the installer needs it, runs the right command in its own terminal, where you can see the progress and type a password if one is asked, and then opens the agent's sign-in, unless you are signed in already. The raw command is in the details and can be copied.

2. Sign in the way the agent asks, usually in the browser that opens, then click **Done**. The card of an installed agent has a button that opens the sign-in again: for Claude Code, Codex, Cursor Agent, Gemini CLI, Grok Build and Antigravity CLI.

3. Choose the **Default agent**. It is suggested for tasks, audits, skills and fixing commits.

</Steps>

A missing agent chip on the Dashboard starts the same installation. **Detect again** reads your `PATH` and the common install places again.

When a newer version of a CLI installed with npm is on the public npm registry, its card in **Settings → Agents** and the new-session window show a notice with **Update**. After a confirmation it runs the agent's own update command, such as `claude update`, in the install terminal. The check runs at most every few hours and stops with the network switch. **Default model** in the same section sets the model a new session of each agent starts with.

Skribly also finds Claude Code when it is installed only as a VS Code, Cursor, Windsurf or VSCodium extension, in `~/.claude/local`, in `~/.local/bin` or, on macOS, bundled with the Claude app.

## Connect Claude Code, Cursor and Antigravity

Every agent signs in with its own account; the app keeps no password. You can use them side by side in one project.

| Agent | What to click | How it signs in |
| --- | --- | --- |
| Claude Code | **Claude Code** on the Dashboard | The browser opens with the Claude sign-in. Confirm there, then click **Done** |
| Cursor Agent | **Cursor Agent** on the Dashboard | The browser opens with the Cursor sign-in. Confirm there, then click **Done** |
| Antigravity CLI | **Antigravity CLI** on the Dashboard | The browser opens with the Google sign-in (`agy login`), and the window closes by itself when it is done. A version older than 1.5.28 asks on its own screen in the terminal; finish there, then click **Done** |

To check an agent, press **New session**, choose it and send a short message. To do it by hand in a terminal, the commands are `claude auth login`, `cursor-agent login` and `agy login`.

- **Cursor or Grok Build.** Grok Build is the successor of the Cursor CLI and signs in with its own account (`grok login`). To work on a Cursor plan, use Cursor Agent.
- **Antigravity in a chat.** Since Skribly Agent 1.5.0 a chat remembers the conversation and shows the tools it uses. In **Auto (agent review)** it runs the commands it finds safe; for the rest use the **Terminal** mode.
- **Cursor on Windows.** A message with several lines ended with an error in version 1.4.0; newer versions deliver it. Update the app in **Settings → Updates**.
- **Not found after an install.** Choose **Detect again**. On Windows, a program sees a folder newly added to `PATH` only after a restart, so close Skribly Agent and open it again.

## What each agent supports

| Agent | Panes | Chat | Native resume | MCP toggle | Shared browser |
| --- | --- | --- | --- | --- | --- |
| Claude Code | Yes | Yes | Yes | Yes | Yes |
| Codex CLI | Yes | Yes | Yes | Yes | Yes |
| Cursor Agent | Yes | Yes | Yes | Yes | Yes |
| Gemini CLI | Yes | Yes | No | Yes | Yes |
| OpenCode | Yes | Yes | Yes | No | No |
| Copilot CLI | Yes | Yes | Yes | No | No |
| Aider | Yes | Yes | No | No | No |
| Amp | Yes | Yes | No | No | No |
| Factory Droid | Yes | Yes | Yes | No | No |
| Qwen Code | Yes | Yes | Yes | No | No |
| Goose | Yes | Yes | Yes | No | No |
| Crush | Yes | Yes | Yes | No | No |
| Kimi CLI | Yes | No | Yes | No | No |
| Grok Build | Yes | Yes | Yes | No | No |
| Antigravity CLI | Yes | Yes | Yes | No | No |

- **Panes**: runs interactively in a terminal pane with state detection.
- **Chat**: runs headless in chat mode and in [pipelines](/agent/pipelines/).
- **Native resume**: the conversation continues after a restart. See [Resume after restart](/agent/sessions/#resume-after-restart).
- **MCP toggle**: Skribly can switch the agent's MCP servers on and off.
- **Shared browser**: the agent can use the Skribly browser over the Chrome DevTools Protocol.

## Custom agents

Any command-line tool can be an agent, with a pane, a state, notifications and control through the `skribly` command. In **Settings → Agents**, under **Custom agents**, enter a **Name**, a **Command** such as `llm`, **Arguments (optional)**, a resume argument such as `--resume {id}`, where `{id}` stands for the session id, and a colour, then press **Add**. The first message goes in as the last argument. In the CLI a custom agent is `--kind custom:<id>`.

## Skills for each agent

[agent-skills](/skills/agents/) installs skills for Claude Code, Codex CLI, Cursor, Gemini CLI, OpenCode, GitHub Copilot and Devin (Windsurf installs as Devin Desktop), each in its own format.

## Related pages

<CardGrid>
  <LinkCard title="Agents and sessions" href="/agent/sessions/" description="Start a session, read its state and resume it." />
  <LinkCard title="Install" href="/agent/install/" description="Get the app and make your agents visible to it." />
  <LinkCard title="Settings" href="/agent/settings/" description="Every section of Settings." />
</CardGrid>
