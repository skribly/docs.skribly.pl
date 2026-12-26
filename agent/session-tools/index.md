# Session tools

> Pin and snooze sessions, stash a draft, rewind to a message, keep a goal, compact a large context, see when a usage limit resets, watch a pull request, and set concurrency pools and a permission policy in Skribly Agent.

The small tools that keep a long session under control. Shortcuts use `⌘`; on Windows and Linux use `Ctrl`.

## Pin and snooze

- **Pin the session** puts it at the top of its list.
- **Snooze the session** hides it from the attention inbox and the "waiting for you" list **For an hour**, **Until tomorrow morning** or **For good**. The same menu clears a snooze.

Pins and snoozes survive a restart.

## Stash a draft

<Steps>

1. With text or attachments in the chat composer, press **Stash draft** in the composer toolbar, or `⌘S`.
2. To bring a draft back, press `⌘S` with the composer empty (the newest draft returns), or open the list of stashed drafts and pick one.

</Steps>

The app keeps up to 100 drafts on your computer. Nothing in them reaches a model until you restore one and send it.

## Rewind to a message

On one of your messages, choose **Rewind to this message**. That prompt returns to the composer and the later turns are dropped; the next send starts a new agent session with the remaining history.

**Rewind and restore files** also resets the folder to the git checkpoint stored when you sent that message, after a confirmation. It is offered only when such a checkpoint exists and no other chat uses the same folder.

<Aside type="caution">Restoring files runs `git reset --hard`. Commit or stash anything you want to keep first.</Aside>

## Keep a goal on a session

**Set a goal** above the composer and write the target once. An active goal is sent with every turn until you mark it met, pause it or clear it.

## Compact a large context

- Settings → Agents → **Offer to compact from** (150,000 tokens by default, or never) shows a **Compact** button when an idle session reaches that size. A known context window also counts as large at 80% full.
- **Compact automatically** (off by default) types `/compact` by itself when a Claude Code turn ends above the threshold, once per session, and never while the agent works or asks, while you type, on a hidden pane, or after a usage-limit stop.

## See when a usage limit resets

When Claude Code or Codex stops on a usage limit, the bar of its terminal session shows a badge with the reset time. It goes away once the agent works again.

## Watch a pull request

<Steps>

1. In a chat with a project, press **Watch PR** in the composer toolbar.
2. Enter the pull request number or its link.

</Steps>

The chat gets a line each time the pull request changes. The app asks the GitHub CLI (`gh`) every 30 seconds, only while one of its windows is visible and its network calls are not switched off (Settings → Privacy and network). It stops on merge, on close, or after ten checks in a row with no change.

## Concurrency pools

Settings → Agents → **Concurrency pools**: **Add a pool** with a name and a limit. A pipeline step with that name in **Step pool (optional)** waits while the pool is full, and waiting steps start in order. A pool that is not configured has a limit of one.

## Permission policy

A managed policy file caps permission modes and a few other agent settings for every project on a machine or in a team. It is read from `policy.json` in the app data folder, `~/.skribly/policy.json` and `.skribly/policy.json` in the project (or a parent folder up to the git root). The strictest cap wins and Settings cannot loosen it. Settings → Command guard → **Permission policy** shows the effective caps and edits the machine file only.
