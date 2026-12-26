# Extend the agent

> Plugins with their own code in Skribly Agent - building one from a wish, where a plugin lives, the review page, permissions you tick one by one, the history with restore, the sandbox and its limits, extension profiles, and the fork path for deeper changes.

**Extend the agent** is the review page of plugins: small programs that add something the app does not have, such as a command or a status item. A plugin runs in its own hidden window with no access to Node or the network, only with the permissions you tick. Nothing runs until you review it and enable it.

A plugin is not the same as an addition of the [Extensions](/agent/extensions/) tab (a prompt, a rule, a skill, an MCP server or a command kept as text) or a [Claude Code plugin](/agent/plugins/). Those change what your agents get. A plugin of this page is code that the Agent itself runs.

## Open the view

- Choose **Extend the agent**, the last item in the **Settings** section of the sidebar on the left, or
- open **Settings → Extensions** and press **Open “Extend the agent”**, or
- open the command palette (`⌘K`) and choose **Extend the agent**.

On Windows and Linux use `Ctrl` in place of `⌘`. **Refresh** at the top right reads the folder again.

## Where a plugin lives

A plugin is a folder with a `skribly-plugin.json` file in `extensions/` of the app's data directory, which **Settings → Updates → Data directory → Show** opens. The folder name is the plugin's name.

```text
extensions/sprint-panel/
  skribly-plugin.json     the manifest: name, version, permissions, what it adds
  lib/index.mjs           the code
  views/sprint.html       the page of a view
  settings/sprint.html    the page of a settings section
  i18n/pl.json            the plugin's own texts in one language
  data/                   what the plugin may write
```

A plugin found in the folder is off. Your switches and permissions are kept in `extensions/plugin-grants.json`, never in the plugin's folder, so a folder you copy in cannot switch itself on.

## The list of plugins

The list on the left shows every plugin of the folder with its state:

| State | Meaning |
| --- | --- |
| **Disabled** | Found, not enabled. Nothing of it runs |
| **Enabled** | Enabled, not started yet. It starts on its first use |
| **Enabled, running** | Its hidden window is running |
| **Changed since enabled** | Its files changed after you enabled it, so it is off until you review it again |
| **Has errors** | The manifest or the files have a problem; it cannot be enabled |
| **Needs an update** | Built for another version of the plugin API, so it is off; see [After an app update](#after-an-app-update) |

With no plugin in the folder, the page says how to add one.

## The review page

Choose a plugin to see its review page. From top to bottom:

| Part | What it shows |
| --- | --- |
| Title | The display name, the state, the name with the version and the description |
| **What needs fixing** | Every problem of the manifest or the files at once, such as a missing page, a folder name that differs from the manifest or an API version this app does not support |
| **What it adds** | Each declared item with its kind: **View**, **Command**, **Settings section**, **Task reaction**, **Tracker reaction**, **Pipeline step**, **Audit rule**, **Status item** or **Language** |
| **Permissions** | Each declared permission in plain words, with a box to tick |
| **Use the plugin** | For an enabled plugin, a button for each command, status item, view and settings section |
| **Changes since the last enable** | The change of the files as a diff; before the first enable, all its files. A very large change shows its beginning |
| **History** | Every saved state of the plugin, with **Restore** on each |
| **Log** | The last lines the plugin wrote, and every request the app refused, with the reason |

### Permissions

A plugin asks only for what its manifest declares. There are three kinds:

| Permission | Shown as | What the plugin can then do |
| --- | --- | --- |
| Files | **Read files in** or **Read and write files in**, with the paths | Read, or read and write, files in those folders of its own folder |
| Network | **Connect over https to**, with the host names | Send https requests to those hosts only |
| Programs | **Run programs without a shell**, with the program names | Start those programs with a list of arguments, never through a shell |

A plugin that declares nothing reads no files and does not connect to the network, and the page says so. A plugin gets only the permissions you tick; the app refuses any other attempt and writes it to the log.

## How to enable a plugin

<Steps>

1. Copy the plugin's folder into `extensions/` of the data directory and press **Refresh**.

2. Choose the plugin. Read **What it adds** and the change under **Changes since the last enable**.

3. Tick the permissions you allow. Leave a box empty to refuse that permission.

4. Press **Enable with the selected ones**. For an enabled plugin the button is **Save permissions**.

</Steps>

Enabling saves the plugin's files as a new state in its history and records the permissions you ticked. A plugin with errors cannot be enabled.

## Use an enabled plugin

**Use the plugin** on the review page has a button for each command and status item, whose answer appears below the buttons, and for each view and settings section, whose page opens below them in a sandboxed frame. In this version a page is static: its own scripts and styles, no requests.

A plugin can also declare reactions to tasks and the tracker, pipeline steps and audit rules. The review page lists them, but the app does not call them yet; that is planned.

## Changes, history and restore

- **A change turns the plugin off.** Any change of its files after you enabled it, such as an edit, a copy of a newer version or a pull, except the data it may write, marks it **Changed since enabled** and turns it off. The review page shows the change. Read it and enable the plugin again.
- **Every enable is a saved state.** The history of each plugin is kept by the app in `plugin-repos/<name>.git` of the data directory, never in the plugin's folder.
- **Restore.** **Restore** on a state of the history first saves what is there now, then brings the chosen state back as a new one. The plugin stays disabled until you review and enable it.
- **Disable** stops the plugin at once and keeps your permissions for the next review.
- **Remove** asks first, then disables the plugin and moves its folder and its history to the system trash, from where you can restore them.

## The plugin's tests

**Run the plugin's tests** asks first, because tests are the plugin's code running outside its hidden window. Run them only when you have reviewed the changes and trust them. The app runs `npm test` when the plugin has a test script in `package.json`, otherwise `node --test`, in the plugin's folder, for at most two minutes. In the next release the question and the result name the protection the run gets. The result shows **Tests passed** or **Tests failed** with the output.

## The sandbox around test runs

<Aside type="note" title="In the next release">
The operating-system sandbox ships with the next release. In Skribly Agent 1.2.0 these runs still ask you first, but they run with your rights and are not offline, so read the code before you allow one.
</Aside>

The plugin's own code runs outside its window in two cases, each only after you agree: the tests and `node <file>` runs you allow while an agent builds the plugin, and **Run the plugin's tests** on the review page. Both go through one runner that puts an operating-system sandbox around the run where the system has one. The sandbox is always offline.

| System | Protection | Shown as |
| --- | --- | --- |
| macOS | `sandbox-exec` with a profile written for the run: the run may read the system and node, write only in the plugin's folder and a temporary folder of the run, start only node (and the shell for `npm test`), and reach no address over the network | **Sandbox: macOS profile** |
| Linux with bubblewrap | `bwrap` with the system read-only, the plugin's folder writable, and new process and network namespaces; the run dies with the app | **Sandbox: bubblewrap** |
| Linux without a working `bwrap` | None: the run still asks, with a warning to install bubblewrap (`apt install bubblewrap`, `dnf install bubblewrap`) | **No sandbox on this system** |
| Windows | None yet: the run still asks, with a warning, and runs with your rights | **No sandbox on this system** |

On every system a run starts with a clean environment: tokens, keys, `GIT_*`, `npm_config_*`, the SSH agent and your `NODE_OPTIONS` are dropped, and the home folder, the temporary folder and the npm cache point at the run's own folder. Node gets a 2 GB heap limit, and on a timeout the whole process group is stopped. When the app told you a run has a sandbox and the sandbox is missing at the moment of the run, the run is refused instead of running without it. A run that could reach the root or your home folder is refused too.

## The plugin's window and its limits

- The plugin's code runs in a hidden window with the system browser sandbox: no Node, no window of its own, no navigation, and every request cancelled except the plugin's own files. Its one way out is the app, which checks each call against the permissions you ticked.
- A plugin starts on its first use and stops when you disable, remove or change it, and when the app quits. At most eight plugins run at once. Starting has 15 seconds and each call 30 seconds; a plugin that fails or runs out of time is stopped and its error is shown on the review page.
- A network request goes only to a declared and granted host, over https. The app does not follow a redirect and cuts the answer at 1 MB. **Settings → Privacy and network → No network calls by the app** stops plugin requests too, and the list of connections there names them **Plugins from extensions**.
- A program runs for at most 60 seconds.
- The data a plugin may write never counts as a change and is never loaded as code. The manifest, the code, the pages and the language files may not lie in it.
- A plugin folder with a symbolic link, more than 2,000 files or more than 50 MB cannot be enabled.
- A plugin folder with its own git repository (a `.git` entry) is refused, because git runs outside the sandbox and would read its settings. Keep the plugin's source in a repository of its own and copy the built folder in.
- In the next release a plugin cannot install packages (in 1.2.0 a build may install them after it asks you). One whose `package.json` declares dependencies (other than `@skribly/agent-plugin`, which needs no install) or that has a `node_modules` folder is refused with "plugins can't install packages; copy the code into the plugin". Copy any third-party code into the plugin's folder, for example `vendor/` with its licence, where the review page shows every line.

<Aside type="caution">
A plugin is code. Read what it adds and the change before you enable it, tick only the permissions it needs, and run its tests only when you trust them.
</Aside>

## After an app update

An app update keeps your plugins, their permissions and their history.

- **Plugin API versions.** A manifest may leave out `apiVersion`; it then targets the current plugin API. The app runs the current major version of the API and, from the next major version on, the previous one through a compatibility layer. It never loads a plugin outside that range: the plugin is switched off and listed as **Needs an update**, with the reason in plain words, such as "built for an older Agent, needs an update" or "built for a newer Agent, update Skribly Agent". A broken plugin never stops the app from starting.
- **Names do not clash.** A plugin's commands, status items, views and settings sections are known as `<plugin>.<id>`. When the app has a built-in item with the same id, the built-in wins: the plugin's item is hidden, the review page names it and the plugin's log says why. Nothing is overwritten.
- **The app's own files move forward.** On the first start after an update the app updates `plugin-grants.json`, the `index.json` of the Extensions tab and the layout of `plugin-repos/`, keeping a backup beside each. It never touches a plugin's folder, so your permissions, the history and the enabled plugins stay.
- **Update for this version.** A plugin switched off for its API version shows **Update for this version**, which opens [Change this extension](#build-from-a-wish) with the reason and the API changes as the wish. The agent starts only when you press **Build**, under the same guard, and the result goes to review like any other change.

## Build from a wish

You do not have to write a plugin yourself. Describe it, and one of your coding agents builds it in its folder under the app's guard. The app never calls a model itself and pays for nothing: your agent does the work with its own login.

<Steps>

1. Press **Describe a new extension** at the top of the page.

2. Describe what you need in your own words, for example "a view with a counter that counts button clicks". The plugin name is suggested from the wish; change it if you like.

3. Pick the agent that builds it. Only agents the app can guard may build: **Claude Code** and **Codex**. Other installed agents are listed but cannot be chosen yet.

4. Check **Time limit (minutes)** (30 by default, 5 to 120) and **Budget (USD)** (2 by default, 0.25 to 10). A build has no network and, in the next release, installs no packages: the plugin is self-contained.

5. Press **Build**.

</Steps>

The app writes `BRIEF.md` into the plugin's folder from a versioned template: your wish, the `@skribly/agent-plugin` types and the plugin guide that ship with the app, the manifest rules and the allowed permissions, and what to deliver (`PLAN.md`, the code, tests run by `node --test` and a `README.md`), with no network, no package install in the next release (third-party code is copied into the folder) and never touching the app or another plugin. The agent starts in a pane in that folder with the brief as its first prompt.

| Agent | The guard |
| --- | --- |
| Claude Code | A settings file of the build, outside the plugin, with the project's own settings switched off. Its hook allows edits only inside the plugin's folder, reading commands with their own safe options, `mkdir -p` and `touch` on plain paths inside the folder, and `cd` into it. Running the plugin's own code (its tests, `node <file>`) is never automatic: the agent asks you first, in its own prompt in the pane, and the question names the protection the run gets, because the run goes through [the sandbox runner](#the-sandbox-around-test-runs) (in the next release; in 1.2.0 the agent asks without naming a protection). It refuses writes elsewhere, deleting, git, globs, braces and `~` outside quotes, redirects and command substitution, node options that load other code, every package install (`npm install`, `npm ci`, pnpm, yarn, bun; in 1.2.0 an install asks you instead), downloaders, tools that run downloaded code and the web tools, and agent or package-manager configuration inside the plugin (`.claude/`, `.mcp.json`, `CLAUDE.md`, `AGENTS.md`, `.cursor/`, `.codex/`, `.gemini/`, `.npmrc`, `.yarnrc`). It judges each path by where it really is, through links. It needs `node` on the PATH |
| Codex | Its own `workspace-write` sandbox in the plugin's folder, with approvals on request, no network, and no `AGENTS.md` read from the folder |

No agent ever runs in a full-access mode, and the review page refuses a plugin that carries agent or package-manager configuration. Beside the terminal the pane shows the time left, the session cost against the budget and the saved steps, and the app stops the agent when the time or the budget is spent. The cost is read from Claude Code's own session when you allow the app to read its history (**Settings → Privacy**); otherwise, and for Codex, only the time limit applies and the pane says so.

<Aside type="caution">
The guard checks what the agent asks to do. In the next release the operating-system sandbox covers the runs it sends through the runner: on macOS and on Linux with bubblewrap an allowed run writes only inside the plugin's folder and is offline. On Windows, and on Linux without a working `bwrap`, an allowed run uses your rights, and the pane and the question say so. A command Codex asks to run outside its own sandbox, and you approve, is not covered by the app's runner. In 1.2.0 there is no such sandbox: an allowed run uses your rights on every system. Read what the agent wrote first.
</Aside>

Each finished step is saved in the plugin's history. When the agent exits or you press **Stop and review**, the review page opens with the permissions in plain words, the diff and the tests on click. Nothing is enabled automatically: enable it as any other plugin. To change a plugin later, press **Change this extension** on its review page. The new wish runs the same way and lands as a new saved state you review.

One build runs at a time.

## Write a plugin

The manifest names the plugin (2 to 50 lower-case letters, digits or hyphens, starting with a letter, the same as the folder), its version, the API versions it supports (`^1.0` for this version of the app; leave `apiVersion` out to target the current API), its code file (`main`, an ES module) and its permissions, and lists what it adds under `contributes`. A view is the page `views/<id>.html` and a settings section `settings/<id>.html`. The code cannot import packages: it bundles what it needs.

The types and checks of the manifest come in the package `@skribly/agent-plugin`, which ships with the app and is not published as a package yet. An agent connected to [the Skribly MCP server](/agent/skribly-mcp/) can read how the Agent is extended under `skribly://knowledge/`.

For a walk from an idea to an enabled plugin, with three worked examples, read the [guide](/agent/extend/guide/).

## Extension profiles

<Aside type="note" title="In the next release">
Extension profiles ship with the next release. In Skribly Agent 1.2.0 the wish of each plugin stays in its own history, but there is no profile yet.
</Aside>

A profile is a named set of plugins, each kept with the wish it was built from. It carries your plugins to another computer as one file and builds them again after an update. Press **Profiles** at the top of the page.

- **Save plugins as a profile** lists the plugins found now, each with the prompt for a rebuild read from its own history: the first wish and the changes asked for later, in order (an **Update for this version** repair is left out). A plugin you added by hand has no wish, so its description is filled in for you to correct. Untick what you leave out, name the profile and choose **Mine (this computer)**, kept in `extensions/profiles.json` of the data directory, or **Team (in the repository)**, kept in `.skribly/extensions/profiles.json` of the open project and shared through git.
- With a project open, **Profile of project** picks the profile of that workspace. The pick stays on this computer, never in the repository.
- **Export profiles**, or the button beside one profile, writes one JSON file. **Import profiles** shows what a file holds before anything is saved; a profile with the same id is kept unless you tick **Replace the profiles that are already there**. A file larger than 1 MB, a bad entry or text that looks like a secret is refused, with every problem listed.
- Under each profile, the plugins that are not on this computer, or that were switched off because they were built for another version of the plugin API, have **Build again**. It opens the wish form with the plugin's name and its kept prompt (for another API version, **Change this extension** with the reason and the kept wish). The agent starts only when you press **Build**.

A profile holds names and prompts only. It never carries a switch or a permission, so neither a cloned repository nor an imported file enables anything: every rebuilt plugin goes through the review page.

## Deeper changes

<Aside type="note" title="In the next release">
The fork path ships with the next release. Skribly Agent 1.2.0 does not have **Deeper changes** yet.
</Aside>

A plugin cannot change the app itself. For a change of the Agent's own code, press **Deeper changes**: the app makes a git worktree of the Agent's source on the branch `fork/<name>`, builds it after a question and starts it as a separate development build with its own data folder, beside the installed app and never in its place. A pull request draft is made only when you press it. See [Deeper changes: the fork path](/agent/extend/fork/).

## Related pages

<CardGrid>
  <LinkCard title="Guide: extend the agent" href="/agent/extend/guide/" description="From an idea to an enabled plugin, with three worked examples." />
  <LinkCard title="Deeper changes: the fork path" href="/agent/extend/fork/" description="Change the Agent's own code in a worktree and try it as a separate development build." />
  <LinkCard title="Extensions" href="/agent/extensions/" description="Prompts, rules, skills, MCP servers and commands per agent or technology." />
  <LinkCard title="Plugins and Claude Design" href="/agent/plugins/" description="Claude Code plugins, Claude Design to code and the Cursor tab." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="Every connection, including plugin requests, and the network switch." />
  <LinkCard title="Settings" href="/agent/settings/#extensions" description="The Extensions section of Settings." />
</CardGrid>
