# Troubleshooting

> Fixes for common Skribly Agent problems - install warnings, agent detection, trackers, plugin builds and updates, logs, the data folder and a reset.

Find the symptom, then follow the steps under it. If nothing here helps, the last section says what to collect before you report the problem.

## An agent is not detected

**Symptom:** in **Settings → Agents** the agent shows "not installed", even though it works in your terminal.

1. Click **Detect again**; the list is cached for five minutes.
2. Check where the agent is: `which claude` (Windows: `where claude`). Skribly searches the `PATH` of your login shell, plus `~/.local/bin`, `/opt/homebrew/bin` and `/usr/local/bin`.
3. If you add the agent's folder to `PATH` only inside a block for interactive shells, or in a file the login shell does not read, move it to `~/.zprofile` or `~/.bash_profile`.
4. A shell that takes more than five seconds to start cannot return its environment in time. Speed it up, or link the agent into `~/.local/bin`.
5. On Windows, Skribly does not read the shell; the agent must be in the system `PATH`. Restart Skribly after an npm install.
6. Restart Skribly after any change to `PATH`; the environment is read once at startup.

## Claude Code only in the VS Code extension

Skribly finds the Claude Code binary from the VS Code, Cursor, Windsurf and VSCodium extensions, from `~/.claude/local`, from `~/.local/bin` and, on macOS, from the Claude app. If it does not, open the editor once after updating the extension so it unpacks the binary, or install the CLI with `npm install -g @anthropic-ai/claude-code`. Claude plugins need a working `claude`.

## A terminal does not open

**Symptom:** **New session** fails with an error about `pty.node`, `node-pty` or `posix_spawnp failed`.

- Check that `$SHELL` points to an existing file. Skribly runs `$SHELL` (by default `/bin/zsh` on macOS, `/bin/bash` on Linux), and `pwsh` or `powershell.exe` on Windows.
- **First characters disappear:** the agent command is typed once the shell has printed output and then stayed quiet for 300 ms, and at the latest 3 seconds after the start (15 seconds on a remote machine or in WSL). A prompt that appears later can lose it. Start the agent by hand in the pane, or speed up the shell.

## `Ctrl+B` does not reach the program in the terminal

That is intentional: `Ctrl+B` is the pane prefix. Change the prefix in tmux or the shortcut in your program. See [Keyboard shortcuts](/agent/shortcuts/).

## An agent shows the wrong state

Click the state badge in the pane. **Why this state?** shows the source, the rule and the screen. A program that keeps redrawing, like a clock or a progress bar, shows as *working*.

## A warning when you first open the app

**Symptom:** macOS says the app "can't be opened" or "is damaged and can't be opened", or Microsoft Edge says the file "isn't commonly downloaded", or Windows shows "Windows protected your PC".

Skribly Agent is a non-commercial project and its installers are not code-signed or notarised. A browser marks every file it downloads: on macOS with the quarantine flag, an extended attribute named `com.apple.quarantine`, and on Windows with the Mark of the Web, a hidden `Zone.Identifier` stream. Gatekeeper and SmartScreen check that mark when the file is opened for the first time, and an unsigned file gets the warning. The app is the same with or without the mark.

A download made by a command-line tool such as `curl` or `Invoke-WebRequest` carries no mark, so the one-line installers, Homebrew and Scoop install with no warning. Each installer script picks the file for your system and chip, checks its SHA-256 against the release's `SHA256SUMS.txt` and stops on any difference before it installs anything. As a second guard, the macOS script removes the quarantine flag from the app it copied and checks its signature, and the Windows script runs `Unblock-File` on the installer. See [Install](/agent/install/#one-command).

### macOS

1. The simplest way: install with `curl -fsSL https://agent.skribly.pl/install.sh | bash` or `brew install --cask skribly/tap/skribly-agent`.
2. For a `.dmg` downloaded in a browser, open the app once, click **Done**, then choose **System Settings → Privacy & Security → Open Anyway**. On older macOS versions, right-click the app and choose **Open**.
3. Only as a last resort, remove the flag yourself:

   ```bash
   xattr -dr com.apple.quarantine "/Applications/Skribly Agent.app"
   ```

   This deletes the quarantine attribute from that one app, and from every file inside it (`-r`), so Gatekeeper no longer asks about it. It does not sign the app, change its files or turn Gatekeeper off for anything else. Run it only for an app whose download you checked against `SHA256SUMS.txt`; see [Check a download](/agent/install/#check-a-download).

You do this once. Updates that the app installs itself keep working.

### Windows

1. The simplest way: in PowerShell, `irm https://agent.skribly.pl/install.ps1 | iex`, or Scoop. The script installs silently for your user, with no administrator rights.
2. For an installer downloaded in Edge, open the three-dot menu of the file in the list of downloads and click **Keep**, then **Keep anyway**. Then click **More info → Run anyway** in the SmartScreen window. Smart App Control, on in some installs of Windows 11, blocks unsigned apps and gives no such button.
3. Antivirus software can also slow down the first terminal launch.

### The one-line installer stops

| Message | What to do |
| --- | --- |
| "SHA-256 of … is …, but SHA256SUMS.txt says …; nothing was installed" | The download was cut or changed on the way. Run the command again; if it repeats, report it |
| "Skribly Agent is running from …; quit it and run the installer again" (macOS) | Quit the app, then run the command again. Your settings and data stay |
| "the installer stopped with exit code …; is Skribly Agent running?" (Windows) | Quit the app, then run the command again |
| "Skribly Agent for Linux is built for x86_64 only" | There is no build for this processor yet |
| "No root and no sudo: installing the AppImage for this user" (Linux) | Expected: without sudo you get the AppImage in `~/.local/bin`. With sudo you can choose it yourself with `SKRIBLY_LINUX_FORMAT=appimage` |
| "AppImages need FUSE 2 (libfuse.so.2)" (Linux) | Install `libfuse2` (`libfuse2t64` on Ubuntu 24.04, `fuse-libs` on Fedora), or start the AppImage with `--appimage-extract-and-run` |

`SKRIBLY_VERSION=1.1.0` before the command installs a given release instead of the newest, for example to go back one version.

## Linux: AppImage and sandbox

- **Does not start:** `chmod +x Skribly-*.AppImage`.
- **`libfuse.so.2: cannot open`:** install FUSE 2 (`sudo apt install libfuse2`, or `libfuse2t64` on Ubuntu 24.04), or run `./Skribly-*.AppImage --appimage-extract-and-run`.
- **"The SUID sandbox helper binary was found, but is not configured correctly"**, or a user namespaces error on Ubuntu 23.10+ with AppArmor: install the `.deb` package, or as a workaround run with `--no-sandbox`, which weakens isolation.
- **Tokens do not survive a restart:** there is no keyring (gnome-keyring or KWallet), so Skribly keeps tokens in memory only. Install and unlock a keyring.

## The browser port is in use

**Symptom:** after turning on **Share browser with agents** and restarting, the status bar does not show it, or the agent connects to another Chrome.

1. Find who uses the port: `lsof -i :9333` (macOS, Linux) or `netstat -ano | findstr 9333` (Windows).
2. Change the port in **Settings → Browser for agents → Port**.
3. Restart Skribly and update the address in the agent's MCP configuration.

## A tracker returns 401 or 403

| Tracker | Check |
| --- | --- |
| Skribly Tracker | The token has the `write` ability if you change issues, and it has not expired |
| Jira Cloud | The account e-mail is filled in, and the token is an API token from id.atlassian.com, not a password |
| Jira Server / Data Center | The e-mail is empty, and the token is a Personal Access Token |
| Redmine | The administrator enabled the REST API; the key is from **My account → API access key** |
| GitHub | The fine-grained token has Issues access to the right repositories and the organisation approved it |
| GitLab | The token has the `read_api` scope and has not expired |
| Linear | It is a personal API key, not OAuth |

After a fix, press the pencil next to the account, paste the new token and press **Save and test**. A GitHub Enterprise address ends with `/api/v3`.

"Not found (HTTP 404)" usually means a wrong address, such as Redmine with `/issues` at the end, or a GitHub or GitLab key without the repository (`owner/repo#123`).

## A tracker fails behind a company VPN or proxy

**Symptom:** "unable to verify the first certificate" or a similar TLS error.

A company VPN or a TLS-inspecting proxy signs traffic with its own root certificate, which is in the system's store but not in the app's. **Settings → Privacy and network → Trust the system certificate store** is on by default and adds the system's roots, in memory only; agent panes get `NODE_USE_SYSTEM_CA=1`. If it is on and a tracker still fails, check that the company root is installed in the system store.

## Git refuses to remove a worktree

"contains modified or untracked files": the worktree has uncommitted changes, and Skribly asks whether to force it. To keep them, commit or `git stash` first. The branch stays either way. "is locked": run `git worktree unlock <path>`. "is not a working tree": the folder was deleted by hand; `git worktree prune` cleans up.

## The task branch was not created

**Start with an agent** creates a branch only in a clean repository; untracked files do not matter. Commit or stash, then start again. `TASK.md` and `STATE.md` are created anyway.

## The hook without AI trailers does nothing

- The repository uses `core.hooksPath` (husky, lefthook), so git does not read `.git/hooks`. Add the clean-up to your own `commit-msg` hook.
- A commit with `--no-verify` skips hooks.

## The Agent button for commits is disabled

It needs staged files and an agent with a headless mode: Claude Code, Codex, Cursor, Gemini, OpenCode, Copilot or Aider.

## A WCAG or SEO audit says the page did not load within 30 seconds

Start the project's dev server and check the address, which defaults to **Settings → Projects → Dev-mode app URL**. A page behind a login shows the login screen, because the audit runs in a separate, empty session.

## Skills do not download

Check that `git` is in `PATH`, the network, and the address in **Settings → Skills repository**. An SSH address needs a key in `ssh-agent`.

## The skribly command or the MCP server cannot connect

**Symptom:** `skribly` exits with code `2`, or an agent says the Skribly MCP server has no connection.

1. Start Skribly Agent. The command and the server work only while the app runs.
2. Open **Settings → Sessions & control** and check that **Local control API** is on and shows a port.
3. If you moved the control file, check that the `SKRIBLY_CONTROL` variable points to it. By default it is `~/.skribly/control.json`.
4. "Unauthorized — stale control.json? Restart Skribly." means the token in the file is from an earlier start of the app. Restart Skribly Agent.
5. A tool that changes something fails when you press **Deny** or close the question. That is intended. See [The Skribly MCP server](/agent/skribly-mcp/).

## An MCP change waits and nothing happens

**Symptom:** an agent connected with `skribly mcp --allow-writes` calls a tool that changes something, and no question appears.

The app never takes the focus to ask. While you work in another program, a notification, "An agent is waiting for your approval", says that a change waits, and on macOS the Dock icon bounces. The question opens when you come back to Skribly Agent or click the notification.

1. Switch to the Skribly Agent window. The question with the tool and its arguments opens there.
2. If no notification appeared, check that the system allows notifications from Skribly Agent.
3. If the agent stops waiting before you answer, the call fails and nothing changes. Ask the agent to call the tool again.

## The usage board or the session list waits

**Symptom:** the usage board, the cost estimate or the session list keeps loading.

Before the app first reads the history files of Claude Code, Codex or Copilot CLI, it asks once per agent: "Read … history files?". The question opens only on the app window you are using, so while the app is in the background it waits until you come back to it. Click into the window and answer. You can change the answers later in **Settings → Privacy and network**; an agent without a yes is not read.

## The command guard writes nothing or an agent still asks

- The guard is off until you turn it on in **Settings → Command guard** and confirm the list of files.
- It supports Claude Code, Codex and OpenCode only.
- Without `node` in the `PATH`, Skribly writes the declarative rules of Claude Code and leaves out the hook; the section says so.
- Some commands always ask, whatever you tick: deleting files, discarding git changes, rewriting history and the other items of **Always ask**.
- A script run from a file, such as `python cleanup.py`, cannot be seen by the guard.

## A plugin cannot be enabled or does not work

Plugins are reviewed and enabled in [Extend the agent](/agent/extend/).

- **Has errors:** read **What needs fixing** on its review page. Every problem of the manifest or the files is listed there, such as a missing page, a folder name that differs from the manifest name, or an API version the app does not support.
- "The plugin folder holds a git repository (a .git entry)": Skribly keeps the plugin's history itself. Remove the `.git` folder or file from the plugin and press **Refresh**.
- "The folder of this plugin cannot be checked": the folder holds a symbolic link, more than 2,000 files or more than 50 MB.
- Enabling and the history use git, so `git` must be in the `PATH`.
- **Changed since enabled:** the plugin's files changed after you enabled it. Read the change on the review page and enable it again.
- "This plugin is not enabled. Review and enable it before you use it.": enable it first.
- "Eight plugins are already running. Disable one before you start another.": at most eight run at once.
- A call that fails or takes more than 30 seconds stops the plugin. The error is shown on the review page and in **Log**.
- A file, network or program request the plugin did not get: **Log** names the refusal and the reason. Tick the permission and press **Save permissions**, if you want to allow it. **No network calls by the app** stops plugin requests too.
- The plugin's tests stop after two minutes.

## A plugin build stops or the agent is refused

A plugin built from a wish runs under the build guard; see [Build from a wish](/agent/extend/#build-from-a-wish).

- **The agent says a command was refused.** That is the guard. Writes outside the plugin's folder, deleting, git, redirects, downloads and agent or package-manager configuration inside the plugin are always refused, and each refusal goes back to the agent with its reason, so it can try another way. Package installs are always refused too: a plugin is self-contained, so ask the agent to copy the code it needs into the plugin's folder.
- **Every action of Claude Code is refused.** Its guard is a hook that needs `node` on the `PATH` and fails closed without it. Install Node.js or add it to the `PATH` of your login shell, restart Skribly and build again.
- **The build seems to wait.** Running the plugin's own code, such as its tests, is never automatic: the agent asks you in its own prompt in the build pane. Answer there.
- **The question says "No sandbox on this system"**. Windows has no operating-system sandbox for these runs yet, and neither has Linux without a working bubblewrap. Install it on Linux (`apt install bubblewrap`, `dnf install bubblewrap` or your distribution's package) and build again. Without it, an allowed run uses your rights, so read the code first. See [The sandbox around test runs](/agent/extend/#the-sandbox-around-test-runs).
- **A run is refused although you allowed it.** The app told you the run has a sandbox, and the sandbox was missing when the run started, or the run could reach the root or your home folder. The app refuses rather than run without the protection it promised.
- **The app stopped the agent at the time limit or the budget.** Every finished step is already saved in the plugin's history. Read what was built on the review page, then press **Change this extension**, describe what is left and raise **Time limit (minutes)** or **Budget (USD)** in the form, at most to 120 and 10.
- **The pane says only the time limit applies.** The budget is read from Claude Code's own session file, which the app reads only after you allowed it to read Claude Code's history (**Settings → Privacy and network**). For Codex only the time limit applies.
- **An agent cannot be chosen.** Only Claude Code and Codex can build, because the app can guard them. One build runs at a time.
- **The plugin is not in the list.** A build stopped before the agent wrote a manifest leaves a folder the list does not show. A new wish with the same name continues in it.
- **The review page refuses the plugin.** It carries agent or package-manager configuration, such as `.claude/`, `CLAUDE.md`, `AGENTS.md` or `.npmrc`, or it says "plugins can't install packages; copy the code into the plugin" because its `package.json` declares dependencies or it has a `node_modules` folder. Ask for a change without it.

## A plugin was switched off after an update

An app update keeps your plugins, their permissions and their history. A plugin is switched off only when the new app cannot run its plugin API version, and the list shows it as **Needs an update** with the reason.

1. "built for an older Agent, needs an update": open the plugin and press **Update for this version**. It opens **Change this extension** with the reason and the API changes as the wish. Your agent starts only when you press **Build**.
2. Review the result like any other change and enable the plugin again.
3. "built for a newer Agent, update Skribly Agent": the plugin needs a newer app. Update the app in **Settings → Updates**.

When a newer app has a built-in item with the same id as one of a plugin's items, the built-in wins: the plugin's item is hidden, the review page names it and the plugin's **Log** says why. The app's own plugin files are moved forward at the first start after an update, with a backup named `<file>.v<old>.bak` beside each; a plugin's folder is never touched. See [After an app update](/agent/extend/#after-an-app-update).

## A cost shows no price or an asterisk

- A model that is not in the price table has no price, and the interface says so instead of guessing. Add the model with the names it has in your session files in **Settings → Cost → Model prices**.
- An amount with an asterisk has some tokens without a price.
- An agent that leaves no token numbers in its session files has no cost.
- With a subscription switched on, the amount is an API equivalent, not what you pay.

## Subscription limits do not show in the title bar

- The buttons hide below 1100 px of window width. Make the window wider.
- **Settings → Cost → Subscription limits in the title bar** must be on.
- **Claude Code** reports its limits only to a status-line command, so press **Install the recorder** in **Settings → Cost**. The numbers appear after the next Claude Code answer. "Not installed: the node command is not on PATH" means the script cannot run: install Node.js or add it to the `PATH` of your login shell, then install again.
- "The status line was changed since the install" means someone changed Claude Code's `statusLine` by hand, so Skribly leaves it alone. Press **Remove the recorder** and install it again.
- **Codex** limits are read from its newest session file, only after you allow reading its history in **Settings → Privacy and network**.
- A limit window whose reset time has passed is not shown, and an agent with no window left has no button. Numbers older than six hours stay, marked in the tooltip.

## No notifications appear

1. In **Settings → Editor & notifications**, check that **Notifications** is on.
2. A notification appears only when you are not looking at the session: the window is in the background or its pane is not on screen.
3. Check **Muted agents** and **Muted projects**. Muted sessions still reach the attention inbox.
4. Check that the system allows notifications from Skribly Agent.

## Updates are not checked

When **Settings → Privacy and network → No network calls by the app** is on, no check is made and the update page says so. Turn it off, then use **Check for updates** in **Settings → Updates**.

## Where the data folder and the logs are

| System | Data folder | Start from a terminal to see errors |
| --- | --- | --- |
| macOS | `~/Library/Application Support/Skribly Agent` | `"/Applications/Skribly Agent.app/Contents/MacOS/Skribly Agent"` |
| Windows | `%APPDATA%\Skribly Agent` | |
| Linux | `~/.config/Skribly Agent` | `skribly-agent` (`.deb`, `.rpm`), or the path of the AppImage, such as `~/.local/bin/Skribly-Agent.AppImage` |

**Settings → Updates → Data directory → Show** opens the folder the app really uses, and the copy button copies its path. An install from before the app's rename keeps its older folder. Besides the data folder, the app keeps `~/.skribly` with the control file and the default worktree folder. What each file holds is on [Data and network](/agent/data-and-network/#what-the-app-stores).

The app writes no log file of its own and sends no crash reports. To see what went wrong:

- Errors of the main process: start the app from a terminal with the command in the table, and read the terminal.
- A plugin: the **Log** on its review page in [Extend the agent](/agent/extend/).
- An agent: its own session files, such as `~/.claude/projects` or `~/.codex/sessions`, and its screen; the state badge of a pane explains its state.
- A container: its logs in the [Docker](/agent/docker/) view.

## How to reset

Start with the smallest reset that helps.

- **One setting:** a choice with a default has a reset button next to it in **Settings**. **Reset tour** shows the tour again, **Settings → Cost → Model prices** resets one model or all, and **Translate the Agent** has **Delete my changes**.
- **The command guard:** turning it off removes exactly the entries Skribly added to the agents' files.
- **A plugin:** **Restore** on any commit of its history brings that state back as a new one and leaves the plugin off.
- **Everything:**

<Steps>

1. If you want to keep projects, pipelines or settings, export them first in **Settings → Import and export**.

2. Quit Skribly Agent, also from the tray or menu bar.

3. Rename the data folder from the table above, for example to `Skribly Agent.old`. Renaming keeps a way back.

4. Start the app. It creates a new, empty data folder and starts as on the first launch. Add your trackers and Git accounts again; tokens are never in an export.

</Steps>

To remove everything, see [What an uninstall leaves](/agent/data-and-network/#what-an-uninstall-leaves). Check `~/.skribly/worktrees` for uncommitted work before you delete `~/.skribly`.

## Still stuck

- Report the problem in the [issues of the Agent repository](https://github.com/skribly/agent/issues) with the version from **Settings → About and authors**, your system and what the terminal printed. For anything sensitive, follow [Security](/security/) instead.

## Related pages

<CardGrid>
  <LinkCard title="Frequently asked questions" href="/agent/faq/" description="Short answers about the Agent." />
  <LinkCard title="Settings" href="/agent/settings/" description="Every option and its default." />
  <LinkCard title="Install" href="/agent/install/" description="Unsigned builds and the first start on each system." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="What the app stores and which connections it makes." />
</CardGrid>
