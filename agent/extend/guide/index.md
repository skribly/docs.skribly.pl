# Guide: extend the agent

> How to get a plugin for Skribly Agent from a wish - what to write, what a plugin can reach, how to review, enable and change it, how to keep your plugins in a profile, and three worked examples that stay on your computer.

This guide takes you from an idea to a working plugin in [Extend the agent](/agent/extend/). You describe what you miss, one of your coding agents builds the plugin under the app's guard, you review it and enable it. Three worked examples follow the same path; each one runs on your computer and sends nothing to a service.

## Before you start

- Skribly Agent 1.2.0 or newer, with **Claude Code** or **Codex** installed and logged in. Only these two agents can build a plugin, because the app can guard them.
- The build is your agent's work on your own login: it costs what a session of that agent costs. The app sets a time limit and, for Claude Code with history reading allowed in **Settings → Privacy**, a budget.
- A plugin is code. You read what it adds and the change before you enable it, and you tick only the permissions it needs.

## The path of every extension

<Steps>

1. **Describe.** Press **Describe a new extension**, write the wish in your own words and check the suggested name.

2. **Build.** Pick the agent, check **Time limit (minutes)** and **Budget (USD)**, and press **Build**. The agent works in the plugin's own folder; each finished step is saved in the plugin's history.

3. **Review.** When the agent ends, the review page opens: what the plugin adds, its permissions in plain words, the change, and **Run the plugin's tests**, which asks first.

4. **Enable.** Tick the permissions you allow and press **Enable with the selected ones**.

5. **Use.** Under **Use the plugin** each command and status item has a button; a status item's answer appears below the buttons.

6. **Change.** **Change this extension** on the review page runs a new wish the same way; the result is a new state to review.

</Steps>

## Write a good wish

- **One job per plugin.** "Show the word count of my draft" builds faster and reviews more easily than a tool that does five things.
- **Say where its data lives.** A plugin reads and writes only inside its own folder, so name a file under `data/`, for example `data/draft.md`, and say who puts it there.
- **Say what it may use.** Name the program it runs (`git`, `ollama`) or the host it calls. A plugin with no permission reads no file and reaches no network.
- **Say what you see.** A status item answers with one line of text; a command does work and writes its result to a file.
- **Ask for tests with a fake context.** Tests run without the network and, in the next release, inside the operating-system sandbox, so they should not need a real program or a real file of yours.
- **Keep calls short.** Each call of a plugin has 30 seconds, and a program it runs has at most 60.

## What a plugin can reach

| What | How it is declared | Shown on the review page as |
| --- | --- | --- |
| Files in its own folder | `{ "kind": "files", "paths": ["data"], "write": true }` | **Read and write files in** `data` |
| https hosts | `{ "kind": "network", "hosts": ["example.org"] }` | **Connect over https to** `example.org` |
| Programs on your computer | `{ "kind": "commands", "programs": ["git"] }` | **Run programs without a shell** `git` |

Nothing else: the plugin's code runs in a hidden window with no Node, no window of its own and no request outside the app. It gets `context.files`, `context.net`, `context.programs`, `context.t` and `context.log`, and each call is checked against the permissions you ticked. A program gets a list of arguments, never a shell, and starts in the plugin's folder.

## Three worked examples

<CardGrid>
  <LinkCard title="Draft statistics" href="/agent/extend/word-count/" description="A file tool: the word count and reading time of a Markdown draft, with no permission but its own data folder." />
  <LinkCard title="Local notes summary" href="/agent/extend/local-summary/" description="A summary of your notes from a model that runs on your computer, through Ollama, with no network permission." />
  <LinkCard title="Project pulse" href="/agent/extend/project-pulse/" description="A project helper: the branch and the changed files of one repository, and a note of today's commits, through git." />
</CardGrid>

## Keep your plugins in a profile

<Aside type="note" title="In the next release">
Extension profiles ship with the next release. In Skribly Agent 1.2.0 the wish of each plugin is kept in its own history, but there is no profile yet.
</Aside>

**Profiles** in **Extend the agent** saves the plugins you have as a named profile, each with the prompt to build it again: the first wish and the changes you asked for later, read from the plugin's history. Keep a profile on this computer or, for a team, in the open repository; a project picks its profile. **Export profiles** writes one file and **Import profiles** shows what a file holds before it writes anything. On another computer, or after an update that switched a plugin off, **Build again** opens the wish form with the kept prompt. A profile never enables a plugin or grants a permission: every rebuilt plugin goes through the review page. See [Extend the agent](/agent/extend/#extension-profiles).

## When something goes wrong

| What you see | What to do |
| --- | --- |
| **Has errors** | Read **What needs fixing** and press **Change this extension** with that text as the wish |
| A call fails with "not declared" or "not granted" in the log | The plugin asked for something its manifest does not declare or you did not tick. Tick it if it needs it, or ask for a change |
| **Changed since enabled** | Its files changed after you enabled it. Read the change and enable it again |
| A status item or command times out | The call has 30 seconds. Ask for a smaller job, or a smaller input |
| **Needs an update** | Built for another version of the plugin API. Press **Update for this version** |

## Related pages

<CardGrid>
  <LinkCard title="Extend the agent" href="/agent/extend/" description="The review page, permissions, history, the sandbox and building from a wish." />
  <LinkCard title="Extensions" href="/agent/extensions/" description="Prompts, rules, skills, MCP servers and commands per agent or technology." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="Every connection, including plugin requests, and the network switch." />
</CardGrid>
