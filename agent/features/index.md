# All features at a glance

> One short paragraph for every view and area of Skribly Agent, each with a link to the page that explains it.

Skribly Agent has one view per job, reachable from the sidebar on the left, with `⌘1` to `⌘9` (`Ctrl` on Windows and Linux) or from the command palette `⌘K`. This page names each area in a few lines; the linked page has the details.

The sidebar has four sections: **Home** (the Dashboard), **Content** (Agents, Tasks, Pipelines, Skills; Code & git, Worktrees, Browser; Plan, Documents), **Insights** (Audits, Resources, Docker) and **Settings** (Plugins & MCP, Appearance, Help, Settings, Extend the agent). A section opens its panel beside the rail; the pin docks it and `[` folds it. Below 900 px the sidebar becomes a drawer behind the menu button.

## Dashboard

Agents at work, tasks assigned to you, your recent commits and token use in one page, with a Getting started list. See [Dashboard](/agent/dashboard/) and [First run](/agent/first-run/).

## Agents and sessions

Claude Code, Codex, Cursor Agent, Gemini CLI and eleven more run side by side in workspaces, tabs, splits and panes, each in a terminal or a chat. The app reads each agent's state, tells you when one waits and resumes sessions after a restart. Chats have permission modes, a message queue, goals, forks and rewinds. See [Workspaces](/agent/workspaces/), [Agents and sessions](/agent/sessions/), [Supported agents](/agent/agents/), [Terminals](/agent/terminals/), [Session history](/agent/session-history/) and the [attention inbox](/agent/inbox/).

A phone on the same local network can follow the chats and panes, send a message and answer an approval, and one chat thread can be shared with a guest who proposes messages. See [Remote view and guest share](/agent/remote-view/).

An agent of the public ACP registry can run in a pane too, and private data in the window can be covered while you share the screen. See [Agents over ACP](/agent/acp-agents/) and [Hide private data](/agent/screen-sharing/).

## Code and changes

A Monaco editor, search, side-by-side diffs and a terminal; changes, commit messages that follow your history with no AI trailers, branches, push and pull requests, a history graph, a pull requests panel, a review page and review notes you send back to the agent. Worktrees keep agents apart. See [Editor and files](/agent/code/), [Changes and commits](/agent/changes/), [Review notes](/agent/review/), [History](/agent/history/) and [Worktrees](/agent/worktrees/).

## Tasks and trackers

Jira, Redmine, GitHub Issues, GitLab, Linear and Skribly Tracker in one list, plus local tasks. **Start with an agent** writes the task to `.skribly/tasks/<KEY>/TASK.md` and `STATE.md`, creates a branch or worktree and launches the agent with a ready prompt. Status, comments, assignment and time logging work without leaving the app where the tracker supports them. See [Tasks and trackers](/agent/tasks/).

## Plan

The Plan view counts the Markdown checkboxes of your plan files and hands an open item to the Code view or to an agent. See [Plan](/agent/plan/).

## Pipelines

A pipeline is several agents, from different vendors if you like, working toward one goal. Stages run in order and the steps of a stage run in parallel; each step is a headless agent that reads the latest part of a shared `handoff.md`, not the previous agent's whole conversation. See [Pipelines](/agent/pipelines/).

![The Pipelines view: built-in pipelines and recent runs on the left, a running Plan, execution and review pipeline on a graph, and its steps on the right](../../../assets/screens/agent-pipelines.webp)

## Skills

Skills from [agent-skills](/skills/) installed with one click in each agent's own format, the project's commands and conventions in every task file, with a `.docs/` skeleton generated from the repository. See [Skills](/agent/skills/) and [Token saving](/agent/token-saving/).

## Audits

The **Audits** view checks a project and a running site for security, accessibility (WCAG) and SEO, gives each report a score from 0 to 100 and sends selected findings to an agent as a short task list. Its **Visual regression** tab compares screenshots of key pages before and after a release. See [Audits](/agent/audits/) and [Audit rules](/agent/audit-rules/).

![A security audit with a score of 40 out of 100: eleven findings sorted by severity, the first a leaked GitHub token shown masked, with its fix on the right](../../../assets/screens/agent-audits.webp)

## Token use and resources

A board of token use per agent, project and day, computed locally from the agents' session files, the Claude Code and Codex subscription limits in the title bar, and a view of the memory, processor and ports of every pane. See [Token use](/agent/usage/), [Subscription limits](/agent/settings/#subscription-limits-in-the-title-bar) and [Resources](/agent/resources/).

## Extensions, plugins and MCP

Prompts, rules, skills, MCP servers and commands you add per project or team; Claude Code plugins; the MCP servers of Claude, Codex, Cursor and Gemini switched on and off with one toggle; a Claude Design to code bridge; and plugins with their own code, built from a wish by one of your agents or written by hand, run in a sandbox with only the permissions you tick, with their test runs offline in an operating-system sandbox on macOS and on Linux with bubblewrap. See [Extensions](/agent/extensions/), [Extend the agent](/agent/extend/), [Plugins](/agent/plugins/) and [MCP servers](/agent/mcp/).

## Browser, Docker and documents

A preview browser at phone, tablet and laptop sizes with DevTools and a screenshot for the agent, which you can share with agents over the Chrome DevTools Protocol; Docker containers, compose projects and alerts; and the README, changelog and `.docs` folder read safely. See [Browser](/agent/browser/), [Docker](/agent/docker/) and [Documents](/agent/documents/).

## Settings, themes and languages

Themes from your VS Code, Cursor and Windsurf extensions or from Open VSX, separate day and night themes, text size, accessibility settings, interface languages, and import and export of your setup. See [Settings](/agent/settings/), [Themes](/agent/themes/), [Accessibility](/agent/accessibility/), [Languages](/agent/languages/) and [Import and export](/agent/import-export/).

## CLI and MCP

Agents can drive other agents through the `skribly` command and the `skribly mcp` server, over a local control API on `127.0.0.1` with a random token. See [The skribly command](/agent/cli/) and [Skribly MCP](/agent/skribly-mcp/).

## Related pages

<CardGrid>
  <LinkCard title="Overview" href="/agent/" description="What Skribly Agent is and what it needs." />
  <LinkCard title="Install" href="/agent/install/" description="Files for each system." />
  <LinkCard title="Keyboard shortcuts" href="/agent/shortcuts/" description="The Ctrl+B prefix and every global shortcut." />
</CardGrid>
