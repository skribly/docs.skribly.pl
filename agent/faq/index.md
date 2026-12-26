# Frequently asked questions

> Short answers about Skribly Agent - accounts, telemetry, offline use, keys, the 13 agents, agent-skills, licence and authors, each with a page to read more.

Short answers, each with the page that explains the topic. If you do not find your question, try [Troubleshooting](/agent/troubleshooting/) or [All features at a glance](/agent/features/).

## The app

### What is Skribly Agent?

A desktop app that runs coding agents such as Claude Code, Codex, Cursor Agent and Gemini side by side in terminal panes, with your tracker tasks, git, pipelines, skills and audits in the same window. See [Overview](/agent/) and [All features at a glance](/agent/features/).

### Which systems does it run on?

macOS, Windows and Linux. The download page offers installers for each. See [Install](/agent/install/).

### Why does my system warn me when I open it?

The builds are not signed or notarised yet, so macOS and Windows show a warning the first time. [Install](/agent/install/) shows how to open the app on each system.

### Does it need an account? Does it send telemetry?

No and no. The app works on your computer, needs no sign-in and has no server of its own. It sends no telemetry, no crash reports and no identifiers. See [Data and network](/agent/data-and-network/).

### Does it work offline?

Yes. The app itself needs no network: installed languages, saved translations, your projects, git and the terminals work offline. **No network calls by the app** stops every connection it makes, and updates, trackers and translation then say they are switched off instead of failing. The agents you run talk to their providers, so they need the network themselves. See [Data and network](/agent/data-and-network/).

### Who makes it, and under which licence?

Skribly is a private, non-commercial project of five co-authors, now open source. Skribly Agent is released under the MIT licence; **Settings → About and authors** names the co-authors and the licence of every library the app ships. See [Authors](/authors/).

### Can I add my own features?

Yes, with a plugin: a folder with a manifest and code that adds a command, a status item, a view or a settings section. A plugin runs in a hidden, sandboxed window with only the permissions you tick, and nothing runs until you review and enable it on the [Extend the agent](/agent/extend/) page.

### Why does the app not come to the front when it asks something?

So it never jumps over what you are doing. A question opens only on the app window you are using. While the app is in the background, a change asked for through the MCP server shows a notification, and the question opens when you come back. See [Troubleshooting](/agent/troubleshooting/#an-mcp-change-waits-and-nothing-happens).

## Agents

### Which agents does it run?

Thirteen: Claude Code, Codex, Cursor Agent, Gemini CLI, OpenCode, Copilot CLI, Aider, Amp, Droid, Qwen Code, Goose, Crush and Kimi CLI, and any command-line tool you add as a custom agent. See [Supported agents](/agent/agents/).

### What are the agent-skills?

[agent-skills](/skills/) is a separate open-source library of skills: short, portable instructions that teach a coding agent a workflow, such as taking a task from a tracker, planning, reviewing or committing. One installer puts them in place for fifteen agents. The **Skills** view of Skribly Agent downloads them from `github.com/skribly/agent-skills`, or from your own fork set in **Settings → Skills repository**. See [Skills](/agent/skills/).

### Does it include the agents?

No. Skribly starts the agents installed on your computer, finds them in your `PATH` and can offer their install commands. Signing in and the terms of use stay with each agent's provider.

### Can several agents work on one repository at once?

Yes. Give each its own worktree, a separate folder with its own branch, so they do not overwrite each other's files. See [Worktrees](/agent/worktrees/) and [The skribly command](/agent/cli/#parallel-worktrees).

### Can an agent start another agent?

Yes, through [the `skribly` command](/agent/cli/) or [the Skribly MCP server](/agent/skribly-mcp/). The MCP server is read-only by default, and every change it can make asks you in the app first.

### Will an agent run dangerous commands without asking?

That depends on the agent's own permission settings. The optional [command guard](/agent/settings/#command-guard) makes Claude Code, Codex and OpenCode ask before the dangerous ones. It is off by default and is a safety net, not a sandbox.

## Your data

### Does my code leave my computer?

Skribly itself does not upload it. The agents you run talk to their providers as they always do. The list of every connection the app makes is in **Settings → Privacy and network**. See [Data and network](/agent/data-and-network/).

### Can I turn the network off?

Yes. **Settings → Privacy and network → No network calls by the app** stops every connection the app itself makes, including update checks. See [Data and network](/agent/data-and-network/#how-to-turn-the-network-off).

### Where do my keys live?

Tracker and Git tokens stay on your computer, encrypted by the system password store: the Keychain on macOS, the data protection API on Windows, and GNOME Keyring or KWallet on Linux. They are never written to disk as plain text and never put into an export. The keys of the agents themselves stay with each agent. Settings are in the data directory, which **Settings → Updates → Data directory → Show** opens. See [Tokens and the keychain](/agent/data-and-network/#tokens-and-the-keychain).

### How do I move to another computer?

Export your data and import it there. See [Import and export](/agent/import-export/).

## Tasks, cost and quality

### Which trackers can I connect?

Skribly Tracker, Jira Cloud and Server, Redmine, GitHub, GitLab and Linear. See [Tasks and trackers](/agent/tasks/).

### Is the cost the same as my bill?

No, it is an estimate worked out on your computer from the session files of the agents and a dated price table. A subscription is shown as an API equivalent. Some things that change a bill are not visible in the files. See [Settings → Cost](/agent/settings/#cost).

### Does a budget stop an agent?

No. A budget draws a bar and can send a notification at 80% and at 100%. Nothing is blocked.

### Can I see my subscription limits?

In the next release, for Claude Code and Codex; Skribly Agent 1.2.0 does not show them yet. The title bar will show the most used limit window of each, such as `Claude 81%`, with every window and its reset time in the tooltip. Codex limits are read from its session files; Claude Code will need a small recorder you install yourself in **Settings → Cost**. See [Subscription limits in the title bar](/agent/settings/#subscription-limits-in-the-title-bar).

### Which audits are there?

Three: **Security**, **Accessibility (WCAG)** and **SEO**, run from the Audits view. Its fourth tab, **Visual regression**, compares screenshots of key pages before and after a release. See [Audits](/agent/audits/).

## Interface

### Can I use it in Polish?

Yes. Twelve languages are built in, and **Follow the system** picks one of them. Other languages are translated from the internet and saved for offline use, and **Settings → Language and translation → Translate the Agent** lets you fix any text or add a language. See [Languages](/agent/languages/).

### Is it accessible?

Skribly Agent is built to WCAG 2.2 AA as a target. It has a high-contrast theme, text size, reduced motion, underlined links and a strong focus indicator. See [Accessibility](/agent/accessibility/).

### How do I update it?

Updates download in the background and install when you quit the app. **Settings → Updates** checks on demand. See [Updates](/agent/updates/).

## Related pages

<CardGrid>
  <LinkCard title="Troubleshooting" href="/agent/troubleshooting/" description="Fixes for the common problems." />
  <LinkCard title="Settings" href="/agent/settings/" description="Every option and its default." />
  <LinkCard title="Keyboard shortcuts" href="/agent/shortcuts/" description="Pane, app and editor keys." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="What is stored and which connections are made." />
</CardGrid>
