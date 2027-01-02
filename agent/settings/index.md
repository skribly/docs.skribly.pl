# Settings

> Every section of Settings in Skribly Agent, option by option with its default, from appearance and trackers to sessions, cost, the command guard, Docker and updates.

**Settings** holds everything you can change in Skribly Agent. It has twenty-one sections in a list on the left, and a search field above them that finds any setting by its title, its section or its key. A choice with a default has a reset button next to it. Settings are saved on this device in the data directory; tokens are encrypted with the system keychain. Nothing is sent anywhere when you change a setting.

![Settings, Appearance and tour, in the night theme: the list of sections on the left, and on the right the theme mode, the text size at 13 px, the interface language, the day and night themes and the app tour](../../../assets/screens/agent-settings.webp)

## Open the view

- Choose **Settings** in the **Settings** section of the sidebar on the left (the gear), or
- open the command palette (`⌘K`) and choose **Settings**.

Six long sections are split into tabs, and the view remembers the section and the tab you used last:

- **Agents**: Agents, Models, Prompts, Limits
- **Sessions & control**: Sessions, Machines, API and MCP
- **Editor & notifications**: General, Notifications, Formats
- **Layout and shortcuts**: Sidebar, Panels and chat, Shortcuts
- **Privacy and network**: Protection, Connections, Files
- **Projects**, in the form of a project: General, Git and worktrees, Tracker, Agents

The search opens the right tab, and edits you have not saved stay when you change the tab. Some buttons elsewhere in the app open a section directly. `⌘` is `Ctrl` on Windows and Linux.

## The sections

| Section | What it controls | Details |
| --- | --- | --- |
| **Appearance and tour** | Theme mode, text size, accent colour, density, typeface, interface language, themes, the app tour | [Below](#appearance-and-tour) |
| **Layout and shortcuts** | The view at start, the sidebar, the panels of a tab, the agent panel, the main shortcuts | [Below](#layout-and-shortcuts) |
| **Accessibility** | Text size, display and reading switches | [Accessibility](/agent/accessibility/) |
| **Task trackers** | Accounts of Skribly Tracker, Jira, Redmine, GitHub, GitLab and Linear, and watching for changes | [Below](#task-trackers) |
| **Git accounts** | Sign-ins for commit activity and private repositories, repository folders, commit identities | [Below](#git-accounts) |
| **Agents** | Detection of installed agents, the default agent and model, prompt suggestions, models for task stages, compaction, custom agents | [Below](#agents) |
| **ACP Agent Registry** | The agents of the public ACP registry and their install after a confirmation | [Agents over ACP](/agent/acp-agents/) |
| **Cost** | Currency, subscriptions, subscription limits in the title bar, budgets, model prices | [Below](#cost) |
| **Projects** | Per project: base branch, patterns, checks, dev URL, tracker, permission mode, repositories, worktrees, automation | [Below](#projects) |
| **Sessions & control** | Restoring sessions, keeping agents running in tmux, the worktree folder, SSH machines, the control API, the `skribly` command | [Below](#sessions-and-control) |
| **Editor & notifications** | Code editor, notifications, muted agents and projects, the tray icon, date, time and number formats, interface language | [Below](#editor-and-notifications) |
| **Language and translation** | The interface language and **Translate the Agent**, where you fix a text or add a language | [Below](#language-and-translation) |
| **Skills repository** | Where skills are downloaded from | [Below](#skills-repository) |
| **Browser for agents** | Sharing the Skribly browser over the Chrome DevTools Protocol | [Below](#browser-for-agents) |
| **Docker** | Container monitoring, alerts, the Docker context | [Docker](/agent/docker/#settings--docker) |
| **Command guard** | Asking before dangerous commands of agents, and the permission policy of the machine | [Below](#command-guard) |
| **Privacy and network** | Every connection, folder and port of the app, and the switch that turns the network off | [Below](#privacy-and-network) |
| **Updates** | The version, update checks, test releases, the data directory | [Below](#updates) |
| **Experimental** | Switches for features that pass their tests but were not tried against the real tool | [Below](#experimental) |
| **Import and export** | Data archive, import from Herdr, agent files | [Below](#import-and-export) |
| **Extensions** | Plugins with their own code: the way to their review page, where you also build one by describing it | [Below](#extensions) |
| **About and authors** | Version, update channel, authors, licence, library licences and links | [Below](#about-and-authors) |

## How to change a setting

<Steps>

1. Open **Settings** and choose the section in the list on the left.

2. Change the option. Switches, lists and buttons take effect at once; a toast confirms it.

3. For text fields (the worktree folder, the repository address, project fields) leave the field or press **Save**. A project form has its own **Save**.

</Steps>

## Appearance and tour

| Option | What it does | Default |
| --- | --- | --- |
| **Theme mode** | **Day**, **Night**, **High contrast** or **Follow the system**. The sun and moon icon on the top bar changes it too | Follow the system |
| **Text size** | The text of the interface, the editor and the terminals, from 12 to 16 px | 13 px |
| **Accent colour** | Buttons, selection and focus: **Like the theme**, or blue, green, violet, teal or magenta. The high contrast theme keeps its own | Like the theme |
| **Interface density** | **Compact** or **Comfortable**: the height of buttons, fields and text | Compact |
| **Typeface** | **Inter** from the Skribly kit or the **System** font | Inter |
| **Interface language** | One of the twelve installed languages, **Follow the system**, or a machine translated one; see [Languages](/agent/languages/) | Polish |
| **Day and night themes** | Opens the Appearance view to choose themes from VS Code, Cursor, Windsurf or Open VSX; see [Themes](/agent/themes/) | Skribly day and Skribly night |
| **App tour** | **Run now** starts the animated tour | Shown once on first launch |
| **Show the tour on next launch** | **Reset tour** shows it again at the next start | |
| **Getting started on the Dashboard** | **Show again** brings back the starter checklist on the Dashboard | |
| **Shortcuts and documentation** | Opens the shortcut list and the Help view | |

## Layout and shortcuts

| Option | What it does | Default |
| --- | --- | --- |
| **View at start** | The view shown after the app starts, or **Last open view** | Dashboard |
| **Side panel pinned at start** | The section panel of the sidebar stands beside the content instead of opening over it | Off |
| **Labels under rail icons** | The names of the sections under the icons of the sidebar | On |
| **Side panel width** | Narrow, normal or wide | Normal |
| **Panels in one tab** | How many agent and terminal panels a tab holds before the next one opens in a new tab, 1 to 6 | 3 |
| **A new panel goes** | Beside the other panels or below them | Beside |
| **Agent panel at start** | As it was at quit, always open or always closed | As at quit |
| **Agent panel width** | 320 to 760 px; dragging the edge of the panel saves it too | 400 px |
| **Chat width** | How much of a wide panel the messages take: standard, wide or full | Standard |
| **Command palette**, **Agent panel**, **Attention inbox** | The shortcut of each | `⌘K`, `⌘⇧A`, `⌘⇧U` |
| **Fold or unfold the sidebar** | One key without a modifier | `[` |
| **Views under digits** | `⌘1` to `⌘9` open the views in the order of the sidebar | On |

A shortcut needs `⌘` or `Ctrl`, or is an F key. The app refuses one that the system keeps, such as `⌘C` or `⌘Q`, or that another action already has. `⌘⇧P` always opens the palette too.

## Task trackers

The accounts themselves are described in [Tasks and trackers](/agent/tasks/#how-to-connect-a-tracker). The section also has one switch:

| Option | What it does | Default |
| --- | --- | --- |
| **Watch trackers for changes** | While the window is open, asks the tracker only for tasks changed since the last check, less often when the window has no focus and not at all when it is hidden. A changed task gets a marker and a notification, and an agent gets only the new comments at start | On |

## Git accounts

Accounts for GitHub, GitLab, Bitbucket, Gitea and Azure DevOps are used for the commit activity card of the Dashboard and for cloning private repositories. The section also keeps the **Repository folders** that are scanned for activity and **Your commit identities**, the e-mail addresses your commits are counted under. See [Dashboard](/agent/dashboard/) and [First workspace](/agent/first-workspace/).

## Agents

Skribly looks for agents in the `PATH` of your login shell and in the usual install folders.

| Option | What it does | Default |
| --- | --- | --- |
| **Detect again** | Runs the detection again; the result is cached for five minutes | |
| **Default agent** | The agent suggested for tasks, audits, skills and commit fixes | Claude Code |
| **Default model** | Per agent, the model a new session starts with. A resumed session keeps its own | Empty: the agent's own default |
| **Prompt suggestions** | While you type to an agent, `/` lists the project's skills next to the agent's commands, other text matches your **Saved prompts**, and an empty field offers starters such as resuming the task or reviewing the diff | On |
| **Models by task size** | Per agent, the model and effort the stages of a task suggest: **By size**, **Always the same** or **No suggestion** | No suggestion |
| **Started at once in the background** | How many sessions of the start queue, such as estimates of several tasks, start together, 1 to 6 | 2 |
| **Offer to compact from** | From this context size, or at 80% of a known context window, the bar of an idle Claude Code session shows **Compact**, which types `/compact`. **Never** turns it off | 150,000 tokens |
| **Compact automatically** | When a Claude Code turn ends above that threshold, the app types `/compact` itself, once until the context falls below it again | Off |
| **Concurrency pools** | Named limits on how many pipeline steps or runs of that name work at once; the rest wait in order | None |
| Agent cards | The version and path of an installed agent, an install button for the others, and a link to its documentation. A badge says whether the agent has a headless mode, which chat and pipelines use, or only a terminal. When a newer version of a CLI installed with npm is out, the card offers **Update** | |
| **Custom agents** | Any command-line tool as an agent: a name, a command, optional arguments, an optional resume command in which `{id}` stands for the session id, and a colour. The first message is passed as the last argument | None |

Custom agents appear in **New session** and can be controlled with the [`skribly` command](/agent/cli/) as `custom:<id>`. See also [Supported agents](/agent/agents/).

## Cost

Cost shows what the tokens of your agents would cost next to the token counts. It is an estimate made on this computer from the session files the agents leave and a dated price table. Skribly never blocks anything because of a budget. See [Token use](/agent/usage/).

| Option | What it does | Default |
| --- | --- | --- |
| **Show cost** | One switch for the whole app | On |
| Places | One switch each for the usage board, the token chart, the Dashboard, the session toolbar and the tray menu | On |
| **Currency** | USD, EUR, PLN and other common codes, or any ISO 4217 code | USD |
| **Rate typed by hand** | How much of your currency one USD costs | 1 |
| **Daily ECB rate** | Downloads the reference rates of the European Central Bank, at most every 12 hours; the only network call of Cost | Off |
| **Decimal places** | 0 to 4 digits after the decimal point | 2 |
| **Tiny amounts as "< 0.01"** | Shows that a cost exists instead of a zero | On |
| Subscription per agent | Labels the cost as an API equivalent and shows the plan and its monthly price next to it. Agents: Claude Code, Codex, Copilot CLI | Off |
| **Copilot CLI: premium request price** | Empty means in the plan; a price makes the cost premium requests times that price | Empty |
| Budgets | Daily and monthly limits in total and per agent, shown as a quiet bar on the usage board | None |
| **Notify at 80%**, **Notify at 100%** | One system notification per budget and period | On |
| **Model prices** | The table in force. You can change a price, add a model with the names it has in your session files, and reset one model or all | The shipped table |
| **Subscription limits in the title bar** | One button per agent with the most used limit window of a Claude Code or Codex subscription; see below | On |
| **Pause automatic work when Claude's limit is low** | Automatic starts for Claude wait from 80% of the 5-hour limit or 90% of the weekly limit; see below | On |
| **Claude Code limits recorder** | **Install the recorder** and **Remove the recorder**; see below | Not installed |

### Pause automatic work at a low limit

When Claude's limit runs low, background starts from the queue, schedules and scheduled pipelines wait until it resets. Each waiting item says why and until when, and **Start anyway** runs it at once. Work you start by hand does not wait, except the later Claude steps of a pipeline. Other agents keep starting. The pause needs the **Claude Code limits recorder**, and a record older than six hours holds nothing.

### Subscription limits in the title bar

With a Claude or Codex subscription, the title bar shows how much of each limit window is used: one button per agent with its most used window, for example `Claude 81%`. The tooltip lists every window with the time it resets. From 80% the number turns to the warning colour, at 100% to the error colour. The button opens **Settings → Cost**. Below 1100 px of window width the buttons hide, so the narrow title bar keeps its search and actions.

- **Claude Code** reports its 5-hour and weekly limits only to a status-line command. **Install the recorder** asks first and names the file, then sets `statusLine` in Claude Code's `settings.json` to a small script in the app's data directory. The file is copied to `backups/plan-limits` first and edited in place, so your other keys stay. If you already had a status line, the script runs it with the same input, so it keeps showing. The script saves only the percentages and reset times of the two windows, never a prompt, folder or session id. The numbers appear after the next Claude Code answer. The script needs `node` on the `PATH`.
- **Remove the recorder** puts your previous status line back and deletes the script and the saved numbers. If the status line was changed by hand since the install, Skribly does not overwrite it and says so.
- **Codex** writes its limits into every session file. Once you allow reading its history (**Settings → Privacy and network**), the app reads the end of the newest session file. Nothing is installed or written for Codex.

The numbers are read when the window opens, when it comes back to the front and every 3 minutes while it is visible; nothing runs while the window is hidden. A window whose reset time has passed is not shown, and numbers older than six hours are marked in the tooltip. Turn off **Subscription limits in the title bar** to stop the whole feature.

## Projects

Open a project in the list and press **Configure**. **Detect** reads the conventions of the repository again.

| Option | What it does | Default |
| --- | --- | --- |
| **Name and colour** | How the project appears in the app | The folder name |
| **Base branch** | The branch worktrees and task branches start from | Detected |
| **Branch pattern** | `{key}` is the task key, `{slug}` the lower-case title with hyphens | `feature/{key}-{slug}` |
| **Commit template** | `{type}`, `{scope}`, `{subject}`, `{key}`, for example `{type}({scope}): {subject}` | Empty: taken from the history |
| **Commit language** | **Automatic**, **Polish** or **English** | Automatic |
| **Dev-mode app URL** | Opened by the browser preview and the WCAG and SEO audits | Detected |
| **Project tracker** | The account tasks come from, and the project, repository or team in it | None: all trackers |
| **Checks** | Commands separated by commas that agents run before handing work back | Detected |
| **Default permission mode** | The mode a new chat of the project starts in: **Supervised**, **Accept edits** or **Full access**; see [Permission modes](/agent/sessions/#permission-modes) | Accept edits |
| **Project repositories** | More repository folders in one project. The Code view groups their changes and has a repository picker | The project folder only |
| **Worktree** | When the main folder is busy with another task: ask whether to work in parallel, or always do it. Also a setup command and local files, such as `.env`, for a new worktree, and **Remove free worktrees** | Ask |
| **Agent automation** | **Commit**, **Push** and **Merge**, each **Ask first**, **Do it without asking** or **Never**. Every agent of the project gets the levels, and with the command guard on, the Claude Code hook enforces them | Ask first |
| **WSL (Windows)** | Runs the panes of the project in a WSL distribution. Shown after **Settings → Experimental → Panes in WSL (Windows)** is on | Off |

Detection works like this:

| Setting | How it is detected |
| --- | --- |
| Base branch | The first existing one of `develop`, `main`, `master`, falling back to the first local branch |
| Checks | `npm run lint`, `typecheck` and `test` when present in `package.json`, `composer test`, `python manage.py test`, and `pytest` when there is only a `pyproject.toml` |
| Dev URL | The port from `--port` in the `dev` or `start` script, otherwise `5173` for Vite and `3000` for everything else |

Skribly never adds a `Co-Authored-By` trailer to a commit. **Remove from list** takes the project out of Skribly and leaves its files alone.

## Sessions and control

| Option | What it does | Default |
| --- | --- | --- |
| **Restore sessions after restart** | Tabs, splits and panes return. An agent with a native session id resumes its conversation; other panes start a fresh shell in the same folder | On |
| **Agents keep running through a restart** | macOS and Linux, needs `tmux`: local panes run in tmux sessions on a separate server, so quitting or updating the app only detaches them and the next start attaches again | Off |
| **Worktree directory** | Where worktrees for agents are created. Removing a worktree never deletes its branch | Empty: `~/.skribly/worktrees/<repo>/<branch>` |
| **SSH machines** | A name and `user@host` or an alias from `~/.ssh/config`. Skribly opens `ssh -t` and runs the agent there; it stores no passwords | None |
| **Local control API** | Lets agents and scripts control panes. Listens on `127.0.0.1` only; the badge shows the port | On |
| **Remote view** | Shows the chat threads and terminal panes in a phone or a browser on the same local network, with **Copy link** for each address; see [Remote view and guest share](/agent/remote-view/) | Off at every start |
| **Control from the phone** | Shows while the remote view runs and lets its pages send a message to a chat and answer an approval | Off every time the view starts |
| **skribly command** | **Install** adds the command to your `PATH` | Not installed |
| **"skribly" skill for agents** | **Install** in a chosen project teaches Claude Code and Codex to delegate work | Not installed |

Under the options the section shows copyable configurations for the MCP server of Skribly, in **Read only (default)** or **With writes (--allow-writes)** form. See [The skribly command](/agent/cli/) and [The Skribly MCP server](/agent/skribly-mcp/).

## Editor and notifications

![Settings, Editor and notifications: the code editor list, switches for notifications and their sound, lists of muted agents and projects, and the interface language list](../../../assets/screens/agent-settings-general.webp)

| Option | What it does | Default |
| --- | --- | --- |
| **Code editor** | Opens files from the Code, Audits and Skills views: VS Code, Cursor, Windsurf or **System default app** | VS Code |
| **Notifications** | A system notification when an agent finishes or waits for you | On |
| **Notification sound** | Plays a sound with a notification | Off |
| **When an agent waits for a decision**, **When an agent finishes a turn** | A system notification for each of these events, for a session out of sight | On |
| **Messages in the window** | A short message in the corner of the window for the same events | On |
| **Muted agents** | No system notifications from the checked agents; they still reach the attention inbox | None |
| **Muted projects** | The same for projects. Several notifications within a few seconds fold into one | None |
| **Tray icon** | The icon in the menu bar or system tray, with the waiting count and its menu | On |
| **A closed window keeps the app in the tray** | Windows and Linux: agents keep working after the window closes. On macOS the app always stays | Off |
| **Search engine of the browser view** | Where the address field of the [Browser](/agent/browser/) sends text that is not an address: DuckDuckGo, Google, Bing, Brave Search, Ecosia or Startpage | DuckDuckGo |
| **Date format**, **Time format**, **Number format** | **Like the interface language**, or a fixed form such as `2026-12-31`, the 24-hour or 12-hour clock, or `1 234,5` | Like the interface language |
| **Interface language** | An installed language, **Follow the system**, or a machine translated one | Polish |

A notification appears only when you are not looking at the session: the window is in the background or its pane is not on screen. See [Attention inbox](/agent/inbox/).

## Skills repository

| Option | What it does | Default |
| --- | --- | --- |
| **Git repository URL** | Where skills are downloaded from. Any address `git clone` accepts, HTTPS or SSH; an SSH address needs a key in `ssh-agent` | `https://github.com/skribly/agent-skills.git` |
| **Restore defaults** | Goes back to the default address | |

After a change, synchronise the repository in the Skills view. See [Skills](/agent/skills/).

## Language and translation

| Option | What it does | Default |
| --- | --- | --- |
| **Interface language** | One of the twelve installed languages, **Follow the system**, or one of about fifty machine translated ones. A change applies at once, without a restart | Polish |
| **Translate the Agent** | Shows how complete each language is, the English source beside your text, **Save**, **Add language**, the **JSON template** and **PO template**, **Import file…** and **Delete my changes** | |

Installed languages and saved translations work with no network. See [Languages](/agent/languages/).

## Browser for agents

| Option | What it does | Default |
| --- | --- | --- |
| **Share browser with agents** | Opens the Chrome DevTools Protocol on `127.0.0.1` so agents can use the Skribly browser | Off |
| **Port** | 1024 to 65535. Change it if the port is taken | 9333 |
| **Status** | Says whether a restart is needed: the port opens at startup | |
| **MCP configuration** | Copyable setup for Claude Code, Codex, Cursor, Gemini CLI and Playwright MCP | |

<Aside type="caution">
While sharing is on, every program on this computer can connect to the port, and tabs with signed-in accounts are visible. Turn it on when you work with agents. See [Browser](/agent/browser/) and [Troubleshooting](/agent/troubleshooting/#the-browser-port-is-in-use).
</Aside>

## Command guard

The guard makes agents ask before a dangerous command and lets you choose groups of commands each agent may run without asking. It is **off by default**, and until you turn it on and confirm the list of files, Skribly writes nothing into the configuration of any agent. It is a safety net, not a sandbox.

| Option | What it does | Default |
| --- | --- | --- |
| **Turn on the guard** | Previews the files that change, then writes after you confirm. Turning it off removes exactly the entries Skribly added | Off |
| Agents | Claude Code, Codex and OpenCode | None |
| Groups per agent | **Read and search**, **Edit files**, **Git**, **Push**, **Build and tests**, **Everything** | None |
| **Always ask** | A read-only list of what always asks, whatever you tick: deleting files, discarding git changes, rewriting history, wiping databases, removing containers, killing processes, publishing packages, `sudo` and piping a download into a shell | |

To change the groups, change the ticks and press **Preview and apply changes**. The dialog lists every file, whether it is created or extended, and each entry; **Write to the files** saves a copy of each existing file first.

**Other models through OpenCode**, at the end of the section, adds a provider compatible with the OpenAI API to the configuration of OpenCode: an **Identifier**, a **Name in OpenCode**, the **API address**, the **Environment variable with the key** and the models. The key itself is never typed here: OpenCode reads it from that variable when it starts. A preview shows the file and the exact entry before anything is written.

Below the guard, **Permission policy** shows the **Effective caps** of a managed policy and a form for **Policy for this machine**: the highest allowed permission mode, whether the command guard must be on, whether the app's network calls must be off, whether automatic updates are forbidden, and which agents are allowed. A policy is read from `policy.json` in the data directory, from `~/.skribly/policy.json` and from `.skribly/policy.json` in the project. The strictest cap wins, and the switches it caps are disabled.

## Privacy and network

| Option | What it does | Default |
| --- | --- | --- |
| **Hide private data while the screen is shared** | Covers keys, tokens, e-mail addresses, account names and sign-in codes in the window; see [Hide private data](/agent/screen-sharing/) | Off |
| **No network calls by the app** | Stops every call of the app itself before anything is sent: update checks, translation, themes, trackers, Git accounts, the skills repository, plugin requests and the ECB rate. Addresses on `localhost` stay open. The tray menu has the same switch | Off |
| **Trust the system certificate store** | Adds the system's root certificates to the app's, in memory only, so trackers behind a company VPN or a TLS-inspecting proxy work | On |
| **Agent history files** | Your answer, per agent, to the question asked before the app first reads the history files of Claude Code, Codex or Copilot CLI. You can change it here | Asked once |

Below the switches the section lists **What the switch does not cover**, **The app's network calls** (to, what, when, why, and whether a token is sent), **Folders outside the app's data folder** and the **Local ports**. See [Data and network](/agent/data-and-network/).

## Updates

| Option | What it does | Default |
| --- | --- | --- |
| **Check for updates** | Checks now and shows the state | |
| **Update automatically** | Checks at startup and every 4 hours, downloads in the background and installs when you quit | On |
| **Test releases (beta)** | Also installs prereleases. **About and authors** names the channel | Off |
| **Data directory** | **Show** opens the folder; the copy button copies its path | |

See [Updates](/agent/updates/).

## Experimental

Features that pass their tests but were not tried against the real tool they depend on. Each switch is off by default, and while it is off its feature is hidden and does nothing.

| Option | What turning it on does | Default |
| --- | --- | --- |
| **Command guard for Codex** | **Settings → Command guard** offers Codex as well | Off |
| **Panes in WSL (Windows)** | **Settings → Projects** shows **WSL (Windows)** | Off |
| **The Skribly MCP server in every agent pane** | Every Claude Code, Codex and GitHub Copilot CLI session the app starts, panes and headless runs (chat, pipelines) alike, gets the read-only [Skribly MCP server](/agent/skribly-mcp/) through the agent's own flags, with no configuration file changed | Off |

## Import and export

| Part | What it does |
| --- | --- |
| **Export your data** | Ticks for what goes into the archive (projects, pipelines, extensions, app settings, the task list, usage numbers) and **Export…**, which saves a `.zip`. Tokens, passwords and API keys are never in it |
| **Import from an archive** | **Choose an archive…** shows a preview, line by line; nothing changes until you tick it and press **Import selected** |
| **Import from other tools** | Reads Herdr and the rules, commands, skills and MCP entries of your agents, and offers them with a preview |

See [Import and export](/agent/import-export/).

## Extensions

The section says that plugins come from the `extensions` folder of the data directory, and that each runs in its own hidden window without Node and without the network, only with the permissions you grant, and only after you enable it. **Open “Extend the agent”** opens their review page. See [Extend the agent](/agent/extend/).

On that page, **Describe a new extension** lets one of your coding agents build a plugin for you. Its form has these options:

| Option | What it does | Default |
| --- | --- | --- |
| Agent | The agent that builds it. Only **Claude Code** and **Codex** can build, because the app can guard them | |
| **Time limit (minutes)** | The app stops the agent when the time is spent, 5 to 120 | 30 |
| **Budget (USD)** | The app stops the agent when the session cost reaches it, 0.25 to 10. It applies only to Claude Code, when the app may read its history | 2 |

A build has no network and installs no packages: a plugin is self-contained, and any third-party code is copied into its folder, where the review page shows it.

Nothing is enabled automatically: a finished build opens the review page. See [Build from a wish](/agent/extend/#build-from-a-wish).

## About and authors

The version, the update channel with **Check for updates**, the co-authors with their GitHub and LinkedIn links, the MIT licence, **Library licences** with every package the app ships and its licence, and links to the repository, issues, changelog and documentation. The **Help** view and the help menu of the title bar open this section too.

## Data directory

**Settings → Updates → Data directory → Show** opens the folder that holds settings, projects, tracker accounts with their encrypted keys, the layout, sessions, the skills repository, downloaded themes, the history of pipelines, and the plugins of [Extend the agent](/agent/extend/) with their history.

## Tips

- A setting you cannot find is often in the view it belongs to: pipelines, audits and the browser keep their options on their own page.
- **Privacy and network** lists what the app does on the network. **No network calls by the app** there also stops update checks and the ECB rate.

## Related pages

<CardGrid>
  <LinkCard title="Themes" href="/agent/themes/" description="Day, night and high contrast, and themes from VS Code and Open VSX." />
  <LinkCard title="Accessibility" href="/agent/accessibility/" description="Text size, contrast, motion and focus options." />
  <LinkCard title="The skribly command" href="/agent/cli/" description="Control the app from a terminal." />
  <LinkCard title="Troubleshooting" href="/agent/troubleshooting/" description="Fixes for the common problems." />
</CardGrid>
