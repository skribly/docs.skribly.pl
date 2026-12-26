# Uninstall Skribly Agent

> How to remove Skribly Agent on macOS, Windows and Linux, for each way it was installed, what to do first, what stays on purpose and the commands that remove everything, your data included.

Removing the app keeps your data folder on purpose: your settings, sessions and saved secrets stay, so a later install picks up where you left off. This page removes the app first, then, if you want, everything else.

## Before you uninstall

- **Look for unfinished work.** Worktrees the app made live in `~/.skribly/worktrees` (or the folder set in **Settings → Sessions & control**). Commit or copy what you want to keep before you delete that folder.
- **Turn off the command guard** if you turned it on: **Settings → Command guard**, switch it off. That removes exactly the entries Skribly added to the configuration of Claude Code, Codex and OpenCode; the app cannot do it once it is gone.
- **Remove the Claude Code limits recorder** if you installed it (in the next release): **Settings → Cost → Remove the recorder** puts your previous status line back.
- **Keep a copy of your setup** if you may come back: **Settings → Import and export** writes one archive without secrets. See [Import and export](/agent/import-export/).

## Remove the app

<Tabs syncKey="os">
<TabItem label="macOS">

Quit Skribly Agent and drag **Skribly Agent** from **Applications** (or `~/Applications`) to the Trash. This also covers the one-command install, which put the same app there.

Installed with Homebrew:

```bash
brew uninstall --cask skribly/tap/skribly-agent
```

</TabItem>
<TabItem label="Windows">

Open **Settings → Apps → Installed apps**, find **Skribly Agent** and choose **Uninstall**. This also covers the one-command install, which ran the same installer for your user. The uninstaller removes the program files, the shortcuts, the update cache, the `skribly` command and the `skribly://` link handler.

Installed with Scoop:

```powershell
scoop uninstall skribly-agent
```

The portable `Skribly-Portable-x64.exe` installs nothing: delete the file.

</TabItem>
<TabItem label="Linux">

Debian and Ubuntu:

```bash
sudo apt remove skribly-agent
```

Fedora, RHEL and openSUSE:

```bash
sudo dnf remove skribly-agent     # or: sudo zypper remove skribly-agent
```

The package removes `/opt/Skribly Agent`, the `skribly-agent` command, the menu entry and icons, and the AppArmor profile on Ubuntu 24.04 and later.

AppImage: delete the file. After the one-command install it is `~/.local/bin/Skribly-Agent.AppImage`, with a menu entry and an icon to delete too:

```bash
rm -f ~/.local/bin/Skribly-Agent.AppImage ~/.local/share/applications/skribly-agent.desktop \
  ~/.local/share/icons/hicolor/512x512/apps/skribly-agent.png
```

</TabItem>
</Tabs>

## What stays

| Stays | Why |
| --- | --- |
| The data folder: settings, encrypted secrets, sessions, the skills repository, themes, backups, plugins and the fork path's `agent-fork/` | Your data, kept for a later install |
| The saved-secrets entry in the system password store (`Skribly Agent Safe Storage` on macOS) | It opens the encrypted secrets of the data folder |
| `~/.skribly`: the local API file and the worktrees | The worktrees may hold your uncommitted work |
| The `skribly` command in `~/.local/bin` on macOS and Linux | It fails until you remove it; on Windows the uninstaller removes it |
| `.skribly/`, skills, rules and MCP entries in your projects and in your agents' configuration | They belong to your projects and agents |

The full list per system, with every folder, is on [Data and network](/agent/data-and-network/#what-an-uninstall-leaves).

## Remove everything

<Aside type="caution">
These commands delete your settings, sessions and saved secrets for good. Check `~/.skribly/worktrees` first.
</Aside>

<Tabs syncKey="os">
<TabItem label="macOS">

```bash
rm -rf ~/Library/Application\ Support/Skribly\ Agent
rm -rf ~/Library/Caches/pl.dawidolko.skribly.agent ~/Library/HTTPStorages/pl.dawidolko.skribly.agent \
  ~/Library/Saved\ Application\ State/pl.dawidolko.skribly.agent.savedState
rm -f ~/Library/Preferences/pl.dawidolko.skribly.agent.plist ~/.local/bin/skribly
security delete-generic-password -s "Skribly Agent Safe Storage"
rm -rf ~/.skribly
```

</TabItem>
<TabItem label="Windows">

In PowerShell:

```powershell
Remove-Item -Recurse -Force "$env:APPDATA\Skribly Agent", "$env:USERPROFILE\.skribly" -ErrorAction SilentlyContinue
```

The saved secrets are protected by Windows for your account and go with the data folder.

</TabItem>
<TabItem label="Linux">

```bash
rm -rf ~/.config/Skribly\ Agent ~/.cache/skribly-agent-updater
rm -f ~/.local/bin/skribly
rm -rf ~/.skribly
```

Then delete the item ending in `Safe Storage` in your keyring app (GNOME: **Passwords and Keys**; KDE: **KWalletManager**).

</TabItem>
</Tabs>

## Related pages

<CardGrid>
  <LinkCard title="Install" href="/agent/install/" description="Every way to install Skribly Agent." />
  <LinkCard title="Updates" href="/agent/updates/" description="How the app updates itself." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="What the app stores, where, and what an uninstall leaves." />
  <LinkCard title="Uninstall agent-skills" href="/skills/uninstall/" description="Remove the skills from your agents." />
</CardGrid>
