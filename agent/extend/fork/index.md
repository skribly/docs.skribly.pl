# Deeper changes: the fork path

> How to change the code of Skribly Agent itself when a plugin is not enough - a clone of the public source or your own clone, a git worktree on fork/<name>, a build after a question, a development build with its own data folder beside the installed app, and a pull request draft only when you press it.

<Aside type="note" title="In the next release">
The fork path ships with the next release of Skribly Agent. Version 1.2.0, the latest release, does not have **Deeper changes** yet; there you can still clone [github.com/skribly/agent](https://github.com/skribly/agent) and build it by hand.
</Aside>

A [plugin](/agent/extend/) adds something to the app, but it cannot change the app itself. For a change of the Agent's own code, such as a view of its own, a service or a fix, the fork path gives you a copy of the source to work in. You try the change as a separate development build, next to the installed app and never in its place, and you can offer it back as a pull request draft.

Open [Extend the agent](/agent/extend/) and press **Deeper changes**. The card **Deeper changes: a fork of the agent** opens below the list of plugins.

## Before you start

- `git` and Node.js 20.19 or newer with `npm` on your `PATH`: the build runs the source's own `npm ci` and `npm run build`.
- About 2 GB of free disk space for each change: every change has its own `node_modules` and its own Electron.
- For a pull request draft only: the [GitHub CLI](https://cli.github.com) logged in with `gh auth login`. The app uses gh's login and never passes a token of its own.
- The switch **No network calls by the app** in **Settings → Privacy and network** off. With it on, the clone, the fetch of `develop`, the build and the draft refuse to run; see [Data and network](/agent/data-and-network/).

## Make a change

<Steps>

1. **Choose the source.** **Clone the public repository** clones `github.com/skribly/agent` into `agent-fork/source` of the app's data directory; the card marks it **App's clone**. **Point to your clone** takes a clone you already have: the top folder of a git repository whose `package.json` names the package `skribly-agent`; the card marks it **Your clone**. In your own clone the next step adds a worktree and a branch there. **Change the source** picks another folder later.

2. **Create the worktree.** Type a **Change name** (2 to 40 lowercase letters, digits or dashes) and press **Create the worktree**. The app makes a git worktree in `agent-fork/worktrees/<name>` on the branch `fork/<name>`, made from `develop` of the source, because pull requests go to `develop`. For the app's own clone it fetches `develop` first. A branch of that name that is already there is picked up again.

3. **Work in it with your agents.** **Open as a project** adds the worktree to your projects, so your coding agents, the diff and the commit work there as in any other project. Commit what you change.

4. **Build.** **Build** asks first and says what runs: `npm ci && npm run build` in the worktree. The install and build scripts of that source run with your rights and download packages from the npm registry; it takes a few minutes. The card shows **Building**, then **Built** or **Build failed**, and **Build and run log** holds the output.

5. **Try it.** **Start the development build** starts the worktree's own Electron on the built app, with its own data folder (`agent-fork/data/<name>`) and its own entry in the system password store; its name ends in " (fork)". **Stop the development build** ends it with its helper processes. One development build runs at a time, and all of them stop when the app quits. After new commits the card says **There are commits newer than the built version. Build it again to see them.**

6. **Offer it back.** **Pull request draft** shows the commits over `develop` and a **Title** and **Description** made from them, which you edit. Nothing is sent until you press **Create the pull request draft**; see [The pull request draft](#the-pull-request-draft).

</Steps>

The card lists every change with its branch, its folder and its state, so you can come back to a change later.

## What stays apart from the installed app

The development build is a second copy of the app that runs beside the one you installed. It never replaces it, and it leaves alone what belongs to the installed app:

| What | The installed app | The development build |
| --- | --- | --- |
| Program | The app you installed, updated by itself | The worktree's own Electron on the built source |
| Data folder | The app's data directory | `agent-fork/data/<name>` in the app's data directory |
| Saved secrets | Its entry in the system password store | An entry of its own, under the name with " (fork)" |
| `skribly:` links | Opened by the installed app | Not registered |
| Local API file `~/.skribly/control.json` and the `skribly` command | The installed app's | Never started, written or installed |

A source from before the fork path does not have the file `src/main/fork-build.ts`, which keeps these apart, so a change made from it is never started. Start the change again from a newer `develop`.

The development build is your own build of the source you chose. It runs with your rights, like `npm run dev` in a terminal, and is not sandboxed.

## The pull request draft

The draft is the only step that writes to GitHub, and it runs only on your press:

1. The GitHub CLI checks who you are and whether you may push to `skribly/agent`.
2. If you may not, it makes your fork of `skribly/agent` on GitHub when you do not have one yet.
3. git pushes the branch `fork/<name>` there, with gh's credential for that one push.
4. `gh pr create --draft` opens a draft against `develop` of `skribly/agent`.

The draft is refused while the change has uncommitted files or no commit over `develop`. Nothing is merged: a maintainer reviews the draft like any other pull request. **Open the draft on GitHub** appears on the card once it exists. Read [the contributor guide](https://github.com/skribly/agent/blob/main/CONTRIBUTING.md) before you mark it ready.

## Remove a change

The bin beside a change asks first. **Remove the change** stops its development build, removes the worktree and its data folder, and keeps the branch `fork/<name>` in the source, so you can make the change again from it. When the change has uncommitted files, the question says they will be lost.

## Network and the switch

Nothing of the fork path starts by itself: cloning, creating a change, building, starting and the draft each wait for your click.

| Step | Goes to |
| --- | --- |
| Clone the public repository, create a change in the app's clone | `github.com/skribly/agent` (the clone and the fetch of `develop`) |
| Build | The npm registry, through `npm ci` |
| Pull request draft | `github.com`, through the GitHub CLI and one `git push` |
| Start the development build | Nothing by the fork path itself; the development build is a copy of the app with its own settings |

The switch **No network calls by the app** stops the clone, the build and the draft. The privacy sheet of the app lists them as **Fork of the agent (deeper changes)**.

## When something goes wrong

- **"This folder is not the Skribly Agent source"**: point to the top folder of the clone, the one with the `package.json` of `skribly-agent`, not a folder inside it.
- **"Build this change first"** or **"This change has no Electron. Build it again."**: press **Build** and wait for **Built**. A failed build keeps its output in **Build and run log**; a frequent cause is a Node.js older than 20.19.
- **"The build ended without the file out/main/index.js."**: the source built nothing the app can start; check the log, then build again.
- **"Stop the development build before you build it again."**: one change cannot be rebuilt while it runs.
- **The change is never started and the message names `src/main/fork-build.ts`**: the change comes from a source older than the fork path. Remove it and create it again from the current `develop`.
- **The draft says the GitHub CLI is missing or not logged in**: install it from [cli.github.com](https://cli.github.com), run `gh auth login` in a terminal and press **Create the pull request draft** again.
- **A card shows Folder missing**: the worktree was removed outside the app. Remove the change; the branch stays in the source.

## Related pages

<CardGrid>
  <LinkCard title="Extend the agent" href="/agent/extend/" description="Plugins built from a wish, the review page, permissions and extension profiles." />
  <LinkCard title="Guide: extend the agent" href="/agent/extend/guide/" description="From an idea to an enabled plugin, with three worked examples." />
  <LinkCard title="Worktrees" href="/agent/worktrees/" description="How the app works with git worktrees." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="Every connection and the No network calls switch." />
</CardGrid>
