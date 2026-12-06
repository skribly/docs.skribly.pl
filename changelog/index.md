# Changelog

> What changed in Skribly Agent, Skribly Tracker, agent-skills and this documentation, in plain words, newest first.

What changed in each tool, rewritten in plain words from the release notes. Releases with no visible change are left out. A release is published when a version tag is pushed, with notes grouped from its commits.

## December 2026

### Documentation, 6 December: settings, CLI, troubleshooting and FAQ of the Agent

- [Settings](/agent/settings/) has a section for every group, now also Privacy and network, Language and translation, Import and export, the build options of Extensions and the OpenCode provider of the command guard.
- [The skribly command](/agent/cli/) explains the headless mode, the flag syntax, `SKRIBLY_TERMINAL` and the `skribly` of every pane.
- [Troubleshooting](/agent/troubleshooting/) explains the first-start warnings (quarantine and Mark of the Web), the messages of the one-line installers, a stopped plugin build, a plugin switched off after an update, where the data folder and the logs are, and how to reset.
- [FAQ](/agent/faq/) answers telemetry, offline use, where keys live, agent-skills, the licence and who makes Skribly.
- The site description, the [FAQ](/faq/), [Getting started](/getting-started/), [Architecture](/overview/architecture/) and the agent-skills pages say fifteen agents, as agent-skills 0.4.0 supports, and [Install](/skills/install/) lists every `--target`.

### Documentation, 5 December: agent-skills 0.4.0

- New page [agent-skills 0.4](/releases/agent-skills-0-4/), the first public release, in the Project section.
- The agent-skills pages describe the released 0.4.0: the "in development" notes are gone, every skill page names 0.4.0, [Supported agents](/skills/agents/) lists all 15 agents, [Install](/skills/install/) shows the install with no clone and the plugins, and [Updates](/skills/updates/) explains `agent-skills update`.
- [All rules](/skills/all-rules/) lists 122 rules in 35 technologies, with Astro, Hono, Drizzle ORM, pg-boss, Electron and PostgreSQL.
- [Compatibility](/reference/compatibility/) shows release train 0.4.

### Skribly Agent 1.2.0, 5 December

- Build an extension by describing it: in Extend the agent, **Describe a new extension**, pick Claude Code or Codex, check the time limit and the budget, and your agent builds the plugin in its folder under the app's guard. See [Agent 1.2](/releases/agent-1-2/).
- The guard keeps the agent's edits inside the plugin's folder and the agent asks you before the plugin's own code or an install runs, a pane beside the terminal shows the time left, the session cost and the saved steps, and the app stops the agent at the time limit or the budget. See [Build from a wish](/agent/extend/#build-from-a-wish).
- Each finished step is saved in the plugin's history and the review page opens at the end; nothing is enabled automatically. **Change this extension** runs the same flow with a follow-up wish.
- Plugins survive app updates: a plugin built for another plugin API version is switched off with the reason and your agent can update it, a built-in item wins over a plugin's with the same id, and permissions, history and enabled plugins stay. See [After an app update](/agent/extend/#after-an-app-update).
- Install with one command, with Homebrew or with Scoop, with no first-run warning. See [Install](/agent/install/#one-command).

### Skribly Agent 1.1.0, 5 December

- Skribly Agent is public: the source is on [github.com/skribly/agent](https://github.com/skribly/agent) under the MIT licence, the installers are on its GitHub Releases, and the app updates itself from there with no token. See [Skribly Agent 1.1](/releases/agent-1-1/).
- Plugins with their own code, each reviewed before it runs, with permissions you tick one by one, a history with restore and a sandbox. See [Extend the agent](/agent/extend/).
- Prompt suggestions while you type, the skills of the open project with a switch per project, and one "Waiting for you" list for agents and tasks. See [Attention inbox](/agent/inbox/).
- Settings for everything that was fixed in the code, and **Test releases (beta)** in Settings → Updates, off by default. See [Updates](/agent/updates/).
- Install 1.1.0 once by hand when you have 1.0.x; later versions arrive by themselves.

### agent-skills 0.4.0, 5 December

- agent-skills is public: install it with `npx github:skribly/agent-skills install --target all`, with no clone, no account and no npm package, or as a plugin for Claude Code, Codex or Gemini CLI. See [agent-skills 0.4](/releases/agent-skills-0-4/).
- `agent-skills update` moves a clone to the newest release tag and refreshes every install. See [Updates](/skills/updates/).
- Eighteen new skills, 57 in total, among them `plan`, `spec`, `verify`, `merge`, `framework-guide` and `upgrade`. See [All skills](/skills/skill/).
- 15 agents instead of 7: Antigravity CLI, Kiro, Junie, Augment, Cline, Continue, Trae and Zed join. See [Supported agents](/skills/agents/).
- `agent-skills init` sets a project up with the skills that fit its stack, and the rule dictionary lists the common mistakes of each technology with their sources. See [Train the skills for your project](/skills/train/) and [Rule dictionary](/skills/rules/).
- A delete guard and a test guard ask you before an agent deletes files or weakens a test, and every skill from another source is scanned before it is installed. See [Agent tooling](/skills/tooling/).
- `doctor` explains every problem in plain words with its fix, and the command line speaks Polish with `--lang pl`.

### Documentation, 4 December: plugins and the rest of the Agent guide

- New page [Extend the agent](/agent/extend/): plugins with their own code, the review page, permissions ticked one by one, the history with restore, the plugin's tests and the limits of the sandbox. [Extensions](/agent/extensions/), [Data and network](/agent/data-and-network/) and [All features at a glance](/agent/features/) point to it.
- [Settings](/agent/settings/) lists twenty-one sections, with the new **Extensions**. [The skribly command](/agent/cli/) gains `--version` and `--base` for `pane create`.
- [Troubleshooting](/agent/troubleshooting/) and the [FAQ](/agent/faq/) cover plugins, an MCP change that waits for you, and questions that open only when you come back to the app, which never takes the focus to ask. [The Skribly MCP server](/agent/skribly-mcp/) says the same.
- The guide pages of Core, Skribly Tracker, UI and agent-skills that ended without one now end with **Read next** links, as the others do.

### Documentation, 3 December: the Agent pages follow the app

- Every Skribly Agent page was checked against the app. Views are now opened from the four sections of the sidebar (Home, Content, Insights, Settings) instead of the former activity bar.
- [Settings](/agent/settings/) lists all twenty sections, with the new **Layout and shortcuts**, **Language and translation**, **Experimental** and **About and authors**, and the new options of Appearance, Agents, Projects, Sessions, notifications, the command guard and Updates.
- [Languages](/agent/languages/) describes the twelve built-in languages and **Translate the Agent**. [Agents and sessions](/agent/sessions/) gains permission modes, the chat queue, goals, forks, rewinds and the new session bar.
- New sections: the visual regression tab of [Audits](/agent/audits/#visual-regression), the review page of [Review notes](/agent/review/), the pull requests panel of [Changes and commits](/agent/changes/), task stages and drafts in [Tasks](/agent/tasks/), resume, questions and schedules in [Pipelines](/agent/pipelines/), and skills in this project in [Skills](/agent/skills/). [The skribly command](/agent/cli/) and [the MCP server](/agent/skribly-mcp/) gain `visual check`, `skribly_machine_load`, events and resources.

## November 2026

### Documentation, 20 November: cleaner skill pages and seven agents

- The skill pages show what a skill is not for as its own sentence, so cases such as “a Playwright spec” no longer appear among the requests that call the skill. The new `framework-guide` and `upgrade` skills have their pages, marked for the next release.
- [All rules](/skills/all-rules/) shows each rule id as text; the source of each rule keeps its link.
- The home page, the FAQ and the install page say seven agents, the number the released agent-skills 0.3.0 supports.

### Documentation, 20 November: every rule on one page

- [All rules](/skills/all-rules/) lists the 98 rules of the agent-skills rule dictionary by technology, with the severity, the versions, whether a line check exists and the public source of each. The page is generated from the rule files, so it says what they say.

### Documentation, 20 November: the new workflow skills in the catalogue

- The [skills catalogue](/skills/catalog/) lists the eleven workflow skills that ship in the next release, from `plan` and `verify` to `writing` and `tracker-write`, each with a link to its own page.
- The skill pages and the [token cost](/skills/token-cost/) table follow the latest wording of the skills.

### Documentation, 20 November: the rule dictionary and more agent-skills commands

- A new page, [Rule dictionary](/skills/rules/), describes `agent-skills rules` and `rules --check`: the rules of each technology with a severity and a public source, and the line checks that report `file:line`, the rule and its source.
- [Agent tooling](/skills/tooling/) describes `init --mcp` (the official MCP server of each framework), the nightly report, the Dependabot preset and the `/upgrade` skill for major versions. All of them ship in the next release.
- The home page and the skills catalogue keep the released 39 skills and seven agents, the facts of agent-skills 0.3.0.

### Documentation, 19 November: the compatibility page

- New page [Compatibility](/reference/compatibility/): every release train, newest first, with its `@skribly/core`, `@skribly/ui` and agent-skills versions, the oldest Skribly Agent and Skribly Tracker that work with it, the Node.js, Astro, React and Next.js versions it was tested on, and a link to the train notes.

### Documentation, 19 November: every skill on its own page

- Each of the 55 skills of agent-skills has its own page under [All skills](/skills/skill/): what it does, when to use it, how to call it in each agent, its scripts, the stacks it fits and its token cost. The pages are generated from each skill's `SKILL.md`, so they say what the skill says; the 16 skills that are not released yet are marked "next".
- New pages describe the version in development: [How it works](/skills/how-it-works/) (the pipeline, the guardrails, the project profile and lessons with scopes), [Train the skills for your project](/skills/train/), [Updates](/skills/updates/), [Agent tooling](/skills/tooling/) and [Token cost](/skills/token-cost/). The released version is still agent-skills 0.3.0 with 39 skills.

### Documentation, 17 November: Core 0.3.0 and a kit update

- The Core pages (overview, events and architecture) state the current version, 0.3.0.
- Every "Skribly Agent" link of the shared menus and footers now leads to [agent.skribly.pl](https://agent.skribly.pl/), the Agent's own site.
- Small labels (the `text-label` size of the kit) are 12 px instead of 11 px, so they read better.

### Documentation, 15 November: the Skribly Agent user guide

- The Skribly Agent section is now a complete user guide in eight groups: getting started, agents and workspaces, code and changes, plan and tasks, quality and usage, skills and integrations, settings and look, and reference. Every page has its Polish twin and, where a screen exists, a screenshot with alt text.
- New pages cover install and first run, workspaces, sessions and terminals, the editor, changes, review notes, history and worktrees, tasks, plan, pipelines, audits, token use, resources, skills, extensions, plugins, MCP servers, the browser, Docker, documents, import and export, themes, accessibility, languages, keyboard shortcuts, data and network, updates, every Settings section with its defaults, [The skribly command](/agent/cli/), [the MCP server of the Agent](/agent/skribly-mcp/), [Troubleshooting](/agent/troubleshooting/) and the [FAQ](/agent/faq/).

### Documentation, 14 November: pages moved from skribly.pl

- The move is complete: the Skribly Agent, Skribly Tracker and agent-skills guides now live only in these docs. The agent-skills [Install](/skills/install/) page gained the tracker steps and the [overview](/skills/) links to the measured token saving.

- Four new pages in the Skribly Agent section: [The skribly command](/agent/cli/), [Audit rules](/agent/audit-rules/), [Token saving](/agent/token-saving/) and [Data and network](/agent/data-and-network/).
- [Keyboard shortcuts](/agent/shortcuts/) now lists the agent overview, the jump to the next waiting agent, go to line, close tab and the bottom terminal. [Skribly Tracker](/tracker/) and the [REST API guide](/tracker/rest-api/) gained the steps to connect the other tools and a short section on authentication.

### agent-skills 0.3.0, 14 November

- Every skill follows the shared [Agent Skills](https://agentskills.io/specification) format with its licence and requirements, and the reference validator checks each one.
- Each agent sees each skill once; Windsurf is installed as Devin Desktop.
- Skills never start a program from the project folder, which makes them safer on Windows.
- Releases come from version tags only, on the same release train as Core.

### Documentation, 11 November: search on the home page

- The home page opens with a search field that suggests pages as you type, the tools as tabs, the quick-start command with a Copy button and the newest entries of this list.
- Without JavaScript the search form opens the page All pages (`/all-pages/`), every page of the documentation grouped as in the sidebar. Your query stays on this site.
- The Authors page gives the author cards a heading.

### Documentation, 11 November: one page layout

- Every page now opens the same way as on skribly.pl and ui.skribly.pl: the breadcrumbs, then the page title with its one-sentence summary under it, then the page.

### Documentation, 11 November: licences and language switch

- Every page now links a Licences page from the footer, listing the packages and fonts the site uses with their licences: `/licenses/` in English and `/pl/licencje/` in Polish.
- The language switch is now in the header of every page that exists in both languages, and in the page list on narrow screens. It marks the current language and leads to the same page in the other one.
- The short recordings on the Polish pages now show the Polish interface and have Polish captions.

### Documentation, 11 November: figures brought up to date

- The overview pages, the skills pages, the install page and the FAQ now agree with the released versions: 35 skills, eight agents, agent-skills 0.2.14. The catalogue describes the six new skills, and the Supported agents page describes Devin and the files `agent-skills agent-files` generates.
- The release date of Skribly Agent 1.0.37 on its overview page is now 6 November.
- This list gains the Skribly Agent releases 1.0.33 to 1.0.37 and agent-skills 0.2.11 that it was missing.

### Documentation, 11 November: Polish version

- Every page of the documentation is now also available in Polish under `/pl/`. The language is chosen in the header; the header, footer, search and accessibility panel follow it, and each page links to its twin for search engines.

### agent-skills 0.2.13 and 0.2.14, 11 November

- Six new skills, 35 in total: `adr`, `plan-step`, `run-step`, `release`, `docs-sync` and `design-review`. See [Skills catalog](/skills/catalog/).
- New command `agent-skills agent-files`: it generates `CLAUDE.md`, `GEMINI.md`, the Cursor rule, the Copilot instructions, the project skill folders and a read-only `.mcp.json` from a repository's `AGENTS.md`, never replaces a file it did not write unless forced, and `--check` fails when something is missing or out of date. `agent-skills doctor` now reports whether each agent is configured for the repository. See [Project instruction files](/skills/agents/#project-instruction-files).
- New target `devin`: Devin is the eighth supported agent. It reads the shared `.agents/skills` folder and `AGENTS.md`. See [Supported agents](/skills/agents/).
- Finished work leaves the TODO: `run-step` has a `tidy` check and `docs-sync` checks the same rule.
- `agent-files` writes, backs up and removes only inside the repository and follows only links that stay inside it.

### Documentation, 8 November: one look with the other sites

- The site now uses the site kit of `@skribly/ui`: the same header with the Skribly products switcher, theme switch, accessibility panel, search, footer, breadcrumb trail and 404 page as the other Skribly sites.
- The theme and the accessibility settings hold on every Skribly site. **Auto** is now called **System**.
- Search opens with <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> or <kbd>/</kbd> in the same dialog as on the other sites.
- Pages change with a view transition, and the home page lists the tools with their logos. All motion stops under reduced motion.
- The [UI](/ui/) page links to the live component gallery at [ui.skribly.pl](https://ui.skribly.pl).

### Documentation, 8 November

- docs.skribly.pl goes live, with guides for every tool, a REST API reference generated from the OpenAPI description, search, `llms.txt`, and light, dark and high contrast themes.

### agent-skills 0.2.11, 8 November

- The `project` skill keeps a `$schema` reference that you set by hand in `.skribly/project.json`.

### agent-skills 0.2.10, 8 November

- New `project` skill and `agent-skills project`: the stack, the commands and the commit conventions are detected into `.skribly/project.json`, and values set by hand are never overwritten. Project-scope installs detect it too.
- New `learn` skill: confirmed lessons about a project are kept in `.skribly/lessons.md` after your OK, for 29 skills in total.
- Every skill reads the project profile and the lessons first.
- `agent-skills tasks event` prints the `skills.task.completed` event of a task. See [Skills catalog](/skills/catalog/).

### Skribly Agent 1.0.37, 6 November

Versions 1.0.33 to 1.0.37 came out the same evening.

- A live overview of all agents, a peek at a session and a jump to the agents that are waiting for you.
- Chats come back after a restart.
- A panel on the right with session tools, and cloning a project from a link. See [Agent panel](/agent/terminals/#agent-panel).
- The tray icons are now shipped with packaged builds.

### Skribly Agent 1.0.32, 6 November

- New **Accessibility** section in Settings: interface text size, high contrast, reduced motion, underlined links, a strong focus indicator and a reset. See [Accessibility in Skribly Agent](/agent/accessibility/).

### Skribly Tracker 0.1.20, 6 November

- Every page gets an accessibility panel for text size, contrast, fonts and motion.

### Skribly Agent 1.0.30, 5 November

- The app takes the name Skribly Agent. Existing installs keep their settings, tokens, sessions and sign-ins.
- All interface text is updated in Polish and English.

### Skribly Tracker 0.1.16, 5 November

- The interface and logos take the Skribly name.
- Webhooks send `X-Skribly` headers next to the older ones, so existing receivers keep working.

### agent-skills 0.2.5, 4 November

- The tracker id becomes `skribly`, with `SKRIBLY_TRACKER_URL` and `SKRIBLY_TRACKER_TOKEN`. Older names and credentials keep working.

## October 2026

### Skribly Agent 1.0.27, 29 October

- Skribly Tracker becomes the default tracker.

### Skribly Agent 1.0.26, 29 October

- New tray and window icons with the app's own accent colour.

### Skribly Agent 1.0.23, 29 October

- The interface can be translated into any language, online, and stays available offline.
- Sign in to GitHub, GitLab, Bitbucket, Gitea or Azure DevOps to see real commit activity.
- Pipeline nodes can be resized and expanded.
- Installs show a progress bar, the elapsed time and the latest output line.

### Skribly Agent 1.0.19, 29 October

- Docker monitoring, one-click installs, Cursor and GitHub pull request integration, and onboarding.
- The Code side panel can be resized.

### Skribly Agent 1.0.15, 29 October

- Unsigned macOS builds update in place.

### Skribly Agent 1.0.7, 29 October

- The packaged app starts correctly.
- Claude Code's first-run menus are detected as waiting for a decision.

### Skribly Agent 1.0.4, 29 October

- First release: dashboard, agents, tasks, code and git, pipelines, skills and audits.
- Workspaces, tabs and split panes with agent states read from the screen.
- Session restore, a control API, and a command line with MCP.
- Tracker tasks managed from the app: comments, status, assignment, creation, time logging and search.
- A browser with per-agent profiles, Claude plugins and MCP servers.
- Custom agents, SSH machines, worktrees, appearance settings and help.

### Skribly Tracker 0.1.9, 29 October

- REST API v1 is documented with curl examples and OpenAPI 3.1.

### Skribly Tracker 0.1.8, 29 October

- The tracker gets the family logo and a sky-blue accent.

### Skribly Tracker 0.1.7, 29 October

- Tests cover the API, permissions and browser flows.

### Skribly Tracker 0.1.5, 29 October

- The tracker runs in Docker.

### Skribly Tracker 0.1.3, 29 October

- Browser interface: dashboard, Kanban board, list and issue pages.
- A demo workspace, with commands for tokens and sample data.

### Skribly Tracker 0.1.2, 29 October

- First version.

### agent-skills 0.2.2, 29 October

- The `task` skill can read Skribly Tracker.

### agent-skills 0.2.0, 29 October

- 13 new skills, for 27 in total: performance, backend, API, end-to-end and load tests, migrations, Docker, CI, upgrades, refactoring, translations and release notes.
- New scripts condense tool output for the model: Lighthouse, changed-line coverage, OpenAPI maps, Playwright reports, load test summaries, migration and Dockerfile linters, and more.
- New guides for getting started, skills, trackers, token saving and the commit hook.

### agent-skills 0.1.0, 29 October

- First release: 14 skills and a command-line installer for seven agents.
- Tracker support for Redmine, Jira, GitHub, GitLab and Linear, read-only by default.
- A `commit-msg` hook that strips AI co-author trailers.

## Shared packages

### `@skribly/core` 0.2.0

- Identity and scopes, the CloudEvents event envelope and catalogue, app manifests and the registry, notifications, the audit log, the project profile with its JSON Schema, signed events, and Hono helpers. See [Core](/core/) and [Events](/core/events/).

### `@skribly/core` 0.1.0

- First version: Tracker API contracts and client, webhook signing, problem errors, environment config, logging, translations, design tokens and presets. See [Core](/core/).

### `@skribly/ui`, first version

- Design tokens in three themes, plain CSS classes, and the `Logo`, `Button`, `IconButton`, `TextField`, `Card`, `Badge` and `Alert` components. See [UI](/ui/).
- Since then, on the main branch: component groups for theme, actions, forms, feedback, overlays, navigation, surfaces, data, the app shell, search, content, conversation, onboarding, charts, media, the tracker, code and auth pages.
