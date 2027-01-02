# Session tools

> Pin and snooze sessions, stash a draft, rewind to a message, keep a goal, compact a large context, see when a usage limit resets, watch a pull request, and set concurrency pools and a permission policy in Skribly Agent.

The small tools that keep a long session under control. Shortcuts use `⌘`; on Windows and Linux use `Ctrl`.

## Pin and snooze

- **Pin the session** puts it at the top of its list.
- **Snooze the session** hides it from the attention inbox and the "waiting for you" list **For an hour**, **Until tomorrow morning** or **For good**. The same menu clears a snooze.

Pins and snoozes survive a restart.

After you unpin, settle, snooze or archive a session, the message in the corner has **Undo** for ten seconds.

## Archive a session

<Steps>

1. Open the clock menu beside the session in the Agents view and choose **Move to the archive**. When the agent still works, the app asks first, because archiving stops it.
2. **Session archive** at the bottom of the sidebar opens the archive, with a search by title, agent, folder, project and note.
3. **Restore** opens the session where it was, with its pin, group, label and note. The bin deletes it from the archive after a confirmation.

</Steps>

An archived chat can be read in the archive. A terminal session can be archived when its agent can resume; for any other the app says so and leaves it open.

## Labels, notes and order

- **Session label and note** on the row of a session gives it a short label, which you can filter by, and a note of up to 500 characters. Neither is sent to the agent.
- Drag a session above or below another one in its list, or press `Alt+↑` and `Alt+↓`. **Restore the default order** in the menu **Order and group of the session** forgets the order.

## Sessions you left

A session in which nothing happened for three days, and which is not pinned, snoozed or settled, stands under **Sessions you left** in the **Inbox**. **Settings → Sessions & control → Remind about sessions you left** changes the number of days or turns it off.

## Warnings about shared files and failing commands

- **Two sessions change the same file.** The warning names the files, and **Show the other session** opens it. Sessions in separate worktrees never share a file.
- **The agent keeps repeating a command that fails.** **Stop the agent** ends the turn and leaves the session open, and **Let it go on** puts the warning away.

The app never stops an agent by itself. Chats and ACP sessions are watched, and Claude Code and Codex in a terminal once you allow reading their history. **Stop every agent** in the command palette lists the agents that work, asks once and ends their turns; files stay as they are.

## Stash a draft

<Steps>

1. With text or attachments in the chat composer, choose **Stash draft** in **…** (**More actions**) under the message field, or press `⌘S`.
2. To bring a draft back, press `⌘S` with the composer empty (the newest draft returns), or open the list of stashed drafts and pick one.

</Steps>

The app keeps up to 100 drafts on your computer. Nothing in them reaches a model until you restore one and send it.

## Rewind to a message

Under one of your messages, press **…** (**More message actions**) and choose **Rewind to this message**. That prompt returns to the composer and the later turns are dropped; the next send starts a new agent session with the remaining history.

**Rewind and restore files** also resets the folder to the git checkpoint stored when you sent that message, after a confirmation. It is offered only when such a checkpoint exists and no other chat uses the same folder.

**Open a copy of this chat** in the same menu opens a second chat with the conversation up to that message. The first chat stays as it is.

<Aside type="caution">Restoring files runs `git reset --hard`. Commit or stash anything you want to keep first.</Aside>

## Let a second agent review

<Steps>

1. In a chat whose folder is a git repository, open **…** (**More actions**) under the message field and choose **Review by a second agent**.
2. Pick who reviews. Another agent than the author is suggested first, and your choice is remembered.
3. Press **Review the changes**. The reviewer gets your messages, the goal and the diff, without the keys found in it.
4. Leave out the remarks you do not agree with and press **Fix**. The rest goes to the author as a message.

</Steps>

There are at most five remarks, and each says how something fails. The reviewer is asked to change nothing. Antigravity CLI has no read-only mode for this, so the app compares the folder before and after and names the files that changed. A review uses the limit of the agent that does it.

## Keep a goal on a session

Choose **Set a goal** in **…** (**More actions**) under the message field and write the target once. The goal then stands above the field with a menu of its own. An active goal is sent with every turn until you mark it met, pause it or clear it.

## Compact a large context

- Settings → Agents → **Offer to compact from** (150,000 tokens by default, or never) shows a **Compact** button when an idle session reaches that size. A known context window also counts as large at 80% full.
- **Compact automatically** (off by default) types `/compact` by itself when a Claude Code turn ends above the threshold, once per session, and never while the agent works or asks, while you type, on a hidden pane, or after a usage-limit stop.

## See when a usage limit resets

When Claude Code or Codex stops on a usage limit, the bar of its terminal session shows a badge with the reset time. It goes away once the agent works again.

## Watch a pull request

<Steps>

1. In a chat with a project, choose **Watch PR** in **…** (**More actions**) under the message field.
2. Enter the pull request number or its link.

</Steps>

The chat gets a line each time the pull request changes. The app asks the GitHub CLI (`gh`) every 30 seconds, only while one of its windows is visible and its network calls are not switched off (Settings → Privacy and network). It stops on merge, on close, or after ten checks in a row with no change.

## Concurrency pools

Settings → Agents → **Concurrency pools**: **Add a pool** with a name and a limit. A pipeline step with that name in **Step pool (optional)** waits while the pool is full, and waiting steps start in order. A pool that is not configured has a limit of one.

## Permission policy

A managed policy file caps permission modes and a few other agent settings for every project on a machine or in a team. It is read from `policy.json` in the app data folder, `~/.skribly/policy.json` and `.skribly/policy.json` in the project (or a parent folder up to the git root). The strictest cap wins and Settings cannot loosen it. Settings → Command guard → **Permission policy** shows the effective caps and edits the machine file only.
