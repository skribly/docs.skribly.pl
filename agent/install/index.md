# Install Skribly Agent

> Install Skribly Agent on macOS, Windows or Linux, open the unsigned builds, check a download and make your agents visible to the app.

Download Skribly Agent from [agent.skribly.pl/download](https://agent.skribly.pl/download/). The page always offers the newest version. Every release has installers for macOS, Windows and Linux, the same files with fixed names, the `.zip` packages that auto-update uses and a `SHA256SUMS.txt`. Releases come from a public release home, so you need no account.

## One command

The quickest way: one command downloads the newest release for your system and chip, checks its SHA-256 against the release's `SHA256SUMS.txt`, stops on any difference and installs the app. A download made by a command line tool carries no quarantine flag or Mark of the Web, so the first start shows no warning.

<Tabs syncKey="os">
<TabItem label="macOS">

```bash
curl -fsSL https://agent.skribly.pl/install.sh | bash
```

Or with Homebrew:

```bash
brew install --cask skribly/tap/skribly-agent
```

The app goes to `/Applications`, or `~/Applications` when `/Applications` is not writable. No sudo.

A recent macOS may say "Possible malware, Paste blocked", because the command was copied from a web page. Read the script first, then click **Paste Anyway**.

</TabItem>
<TabItem label="Windows">

In PowerShell:

```powershell
irm https://agent.skribly.pl/install.ps1 | iex
```

It runs the installer of your PC's architecture silently, for your user only, with no administrator rights. Or with Scoop (the portable build, updated by `scoop update`):

```powershell
scoop bucket add skribly https://github.com/skribly/scoop-bucket
scoop install skribly/skribly-agent
```

</TabItem>
<TabItem label="Linux">

```bash
curl -fsSL https://agent.skribly.pl/install.sh | bash
```

It installs the `.deb` (apt) or `.rpm` (dnf, zypper) with sudo. Without root or sudo, or with `SKRIBLY_LINUX_FORMAT=appimage`, it puts the AppImage in `~/.local/bin` with a menu entry, for your user only.

</TabItem>
</Tabs>

The scripts are short; read them first at [install.sh](https://agent.skribly.pl/install.sh) and [install.ps1](https://agent.skribly.pl/install.ps1). Their source is `scripts/install/` in [skribly/agent](https://github.com/skribly/agent).

## Pick your file

| System | File | How to install |
| --- | --- | --- |
| macOS, Apple Silicon | `Skribly-mac-arm64.dmg` | Open the `.dmg` and drag the app to **Applications** |
| macOS, Intel | `Skribly-mac-x64.dmg` | The same |
| Windows 10 and 11, x64 and ARM64 | `Skribly-Setup.exe` | One installer for both architectures; you choose the folder and an install for yourself or for all users |
| Windows 10 and 11, x64 only | `Skribly-Setup-x64.exe` | The same installer with x64 only, about half the size |
| Windows 11, ARM64 only | `Skribly-Setup-arm64.exe` | The same installer with ARM64 only |
| Windows, portable | `Skribly-Portable-x64.exe` | Runs without installing; it does not update itself |
| Linux, any distribution | `Skribly-linux-x86_64.AppImage` | Make it executable and run it |
| Debian, Ubuntu | `Skribly-linux-amd64.deb` | Install with `apt` |
| Fedora, RHEL, openSUSE | `Skribly-linux-x86_64.rpm` | Install with `dnf` |

Copies with the version in the name, such as `Skribly-<version>-arm64.dmg`, sit next to them.

## Install

<Tabs syncKey="os">
<TabItem label="macOS">

<Steps>

1. Open the `.dmg` and drag **Skribly Agent** to **Applications**.

2. Launch it once. Skribly is a non-commercial open-source project and has no Apple Developer certificate, so the app is not notarised and Gatekeeper stops the first launch of a file downloaded in a browser. Click **Done**, not **Move to Trash**.

3. Open **System Settings → Privacy & Security**, scroll to the message about Skribly Agent, click **Open Anyway** and confirm with **Open**. On older macOS versions, right-click the app and choose **Open**.

   Or remove the quarantine flag in Terminal:

   ```bash
   xattr -dr com.apple.quarantine "/Applications/Skribly Agent.app"
   ```

</Steps>

You do this once. Updates that the app installs keep working. The message "is damaged and can't be opened" has the same cause and the same fix.

</TabItem>
<TabItem label="Windows">

<Steps>

1. Microsoft Edge may say that the file "isn't commonly downloaded". In the list of downloads open the three-dot menu of the file and click **Keep**, then expand the next message and click **Keep anyway**.

2. Run `Skribly-Setup.exe`, or the x64 or ARM64 installer. The universal one picks the right architecture.

3. The installer is not code-signed, so for a file downloaded in a browser SmartScreen may show "Windows protected your PC". Click **More info → Run anyway**.

4. Choose the folder and whether to install for yourself or for all users.

</Steps>

Smart App Control, which is on in some installs of Windows 11, blocks unsigned apps and gives no button to run them.

The portable `Skribly-Portable-x64.exe` needs no installation and does not update itself.

</TabItem>
<TabItem label="Linux">

AppImage, for any distribution:

```bash
chmod +x Skribly-linux-x86_64.AppImage
./Skribly-linux-x86_64.AppImage
```

A distribution without FUSE 2 needs `libfuse2` (Ubuntu 22.04 and later: `sudo apt install libfuse2`; Ubuntu 24.04: `libfuse2t64`). Or run the AppImage with `--appimage-extract-and-run`.

Debian and Ubuntu:

```bash
sudo apt install ./Skribly-linux-amd64.deb
```

Fedora, RHEL and openSUSE:

```bash
sudo dnf install ./Skribly-linux-x86_64.rpm
```

The `.deb` and `.rpm` packages add Skribly to the application menu.

</TabItem>
</Tabs>

## Check a download

Every release has a `SHA256SUMS.txt` with the SHA-256 of every file, the fixed names included. Download it next to the installer and run, in that folder:

| System | Command |
| --- | --- |
| macOS | `shasum -a 256 -c SHA256SUMS.txt --ignore-missing` |
| Linux | `sha256sum -c SHA256SUMS.txt --ignore-missing` |
| Windows PowerShell | `Get-FileHash .\Skribly-Setup.exe -Algorithm SHA256`, then compare it with that file's line in `SHA256SUMS.txt` |

`OK`, or the same hash, means the file is the one the release was built as.

## Install an agent

Skribly runs the agents you already have. You need `git` and at least one agent, for example:

```bash
npm install -g @anthropic-ai/claude-code
```

You can also install an agent from the app: click it on the Dashboard or press **Install** on its card in **Settings → Agents**; its sign-in opens after the install. The full list with install commands is on [Supported agents](/agent/agents/). After installing a new agent, choose **Settings → Agents → Detect again**. The app needs no separate Node.js.

An app started from Finder, the Dock or the applications menu gets a short `PATH`. On macOS and Linux, Skribly reads the environment from your login shell once at start, with a limit of 5 seconds, and adds `~/.local/bin`, `/opt/homebrew/bin` and `/usr/local/bin`. Agents installed with nvm, Homebrew or `npm -g` are then visible as in your terminal. The window opens at once; agents, panes and anything else that starts a program wait for that shell, so nothing runs with the short `PATH`.

<Aside type="note">
Uninstalling removes the app and keeps your data folder, which holds your settings and sessions. How to remove it on each system, and everything else too, is on [Uninstall](/agent/uninstall/).
</Aside>

## Related pages

<CardGrid>
  <LinkCard title="First run" href="/agent/first-run/" description="The tour, the Getting started list and the menu bar icon." />
  <LinkCard title="Supported agents" href="/agent/agents/" description="The 15 agents and how to install them." />
  <LinkCard title="Updates" href="/agent/updates/" description="How the app updates itself and what the release files are." />
  <LinkCard title="Troubleshooting" href="/agent/troubleshooting/" description="When an agent is not found or the app does not open." />
</CardGrid>
