# Changelog

> What changed in Skribly Agent, Skribly Tracker, agent-skills and this documentation, in plain words, newest first.

What changed in each tool, rewritten in plain words from the release notes. Releases with no visible change are left out. A release is published when a version tag is pushed, with notes grouped from its commits.

## December 2026

### Documentation, 26 December: agents on an issue and the work graph

- New page [Follow and answer an agent](/tracker/mission-control/): the flag of a waiting agent, answering and steering it, the log beside the code, opening the issue in Skribly Agent and the task file.
- New page [The work graph](/tracker/work-graph/): linking branches, commits and pull requests to an issue, by hand, from a script or over MCP, and searching the links.
- [Answers from the issue page](/agent/tasks/#answers-from-the-issue-page): the switch for them, off by default, why every answer written in the Tracker waits for your click and what it can never do. The log of a session names who wrote each entry.
- [Export and import](/tracker/export/) says what an archive holds and how to keep it safe.
- [Ecosystem architecture](/overview/architecture/) and [How apps connect](/core/connecting/) say what runs today: Skribly Tracker, Skribly ID and Skribly Hub are live, with their releases.

### Documentation, 25 December: projects, wiki and the work of agents

- New page [Projects, members and wiki](/tracker/projects/): who sees a project, the three roles in it, subprojects, and a wiki with versions.
- New page [Review the work of agents](/tracker/agent-work/): the work record of an issue, what it does not hold, accepting or returning the work, and monthly limits.
- [Plan versions and time](/tracker/planning/) covers moving bars on the Gantt chart and the issues that move along, and [API and webhook limits](/tracker/limits/) lists the project tree, the wiki, custom fields and the CSV import.
- [Account and organisation](/account/#change-password) explains the password change and **Sign out on all other devices**, with what an open app does after it.

### Documentation, 24 December: a guide to working in the Tracker

- [Work with issues](/tracker/issues/) explains the issue list: filters, saved views, groups and columns, the keyboard, changing many issues at once, CSV export, relations, linked code and the changes of a description in the history.
- [Plan versions and time](/tracker/planning/) covers versions and the roadmap, the Gantt chart, the calendar, logging time and the time report.
- The [overview](/tracker/) lists the new views and the current demo logins.

### agent-skills 0.5.0, 22 December

- 60 skills, three of them new. [`prove-tests`](/skills/skill/prove-tests/) runs the tests of a change with the change and without it and names each changed piece no test notices. [`vet-dependency`](/skills/skill/vet-dependency/) looks a package up before it is installed, because agents invent names. [`agent-config-audit`](/skills/skill/agent-config-audit/) checks the MCP servers, permissions and hooks of your agents. See [agent-skills 0.5](/releases/agent-skills-0-5/).
- `agent-skills audit` says which installed skills changed since they were installed, and compares them with a folder or a repository you name.
- `agent-skills doctor` warns when `CLAUDE.md` hides `AGENTS.md` from Claude Code.
- The guard hook checks every `rm` of a command line and starts from a folder with a space in its path. Project settings files that are symbolic links are refused, so nothing is written outside the project. See [Agent tooling](/skills/tooling/).
- The detection of the project profile speaks Polish with `--lang pl`, and the delete guard works with short folder names on Windows.

### Documentation, 20 December: more Tracker limits and the inbox in the API reference

- [API and webhook limits](/tracker/limits/) lists the delta sync page, the inbox list, an agent's activity text and plan, and the activity a session keeps.
- The API reference has the experimental inbox: `GET /inbox`, `POST /inbox/{item}/read` and `POST /inbox/read`.

### Documentation, 20 December: Standard Webhooks in the Tracker

- [Webhooks and signing](/tracker/webhooks/) describes the deliveries as they are sent now: a CloudEvent body with ids only, signed with Standard Webhooks v1, a `whsec_` secret, and how a receiver checks a delivery (core's verifier, a 5 minute window, seen `webhook-id`s refused) and rotates its secret. The 0.2.0 headers are deprecated and leave in train 0.6.
- [How apps connect](/core/connecting/) verifies a delivery with `verifyStandardWebhook` and reads it with `parseCatalogueEventJson`.

### Documentation, 12 December: admin invitations and the organisation limit

- [Invite people and roles](/account/#invite-people) now says that an open link makes a person a member or a viewer only, and that an admin invitation needs the person's e-mail address.
- The [error reference](/account/errors/) has two new sections, [Too many new organisations](/account/errors/#too-many-organisations) (at most 5 a day per account) and [An admin invitation needs an e-mail address](/account/errors/#admin-needs-email).

### Documentation, 12 December: inviting people and the roles

- [Account and organisation](/account/#invite-people) now explains the organisation page of Skribly ID: inviting a person with a one-time link (open or for one address, mailed when mail is set up), pending invitations, changing roles and removing members, with a diagram, a recording and what each role may do in Skribly ID, Hub and the Tracker.
- The [error reference](/account/errors/) has two new sections, [The invitation was not created](/account/errors/#invitation-not-created) and [The member was not changed](/account/errors/#member-not-changed).

### Documentation, 12 December: account, organisation and every sign-in error

- New section [Account and organisation](/account/): how a Skribly ID account, an organisation and the apps fit together, with diagrams and short recordings of creating your organisation and of an error page whose **i** link opens its explanation.
- New [error reference](/account/errors/): one section per error of signing in, signing up and organisations in Skribly ID, the Tracker and Hub, with what it means, why it happens and how to fix it. The **i** link on each error page of the apps opens its section.

### Documentation, 12 December: what the Next release badge means, and 58 skills

- In the sidebar, the **Next release** badge beside [Chat tools](/agent/chat-tools/) and [Remote view](/agent/remote-view/) is readable in every theme and explains itself on hover: the page ships with the next release of Skribly Agent, and 1.2.0 does not have it yet.
- The [agent-skills](/skills/) pages count 58 skills: 57 in the released 0.4.0 and [`agent-config-audit`](/skills/skill/agent-config-audit/), in development for the next release. The whole catalogue is also at [skills.skribly.pl](https://skills.skribly.pl/).

### Documentation, 11 December: remote images and the No network calls switch

- [Data and network](/agent/data-and-network/) lists the images of the app window, marked **In the next release**: while **No network calls by the app** is off, remote images in Markdown, README badges and avatars load from their servers, which see your IP address; with the switch on, the app cancels those requests.

### Documentation, 11 December: the app manifest and the core reference

- A new page, [App manifest](/core/manifest/), describes the manifest every Skribly app serves at `/.well-known/skribly-app.json`, with an example and every field.
- A new section, [Core reference](/core/reference/), lists the contracts of `@skribly/core` 0.3.0 field by field: the event catalogue of the public apps, API conventions, audit, identity, notifications, problem details and the registry. The pages are generated from the contracts of each core release.

### Documentation, 10 December: duplicate hints and background jobs of the Tracker

- The [REST API guide](/tracker/rest-api/#duplicate-hints) describes `POST /issues/similar`, marked **In the next release**: up to three open issues that may be the same as a draft, found by the organisation's own embedding model and never stored. The [API reference](/tracker/api/) lists the new operation.
- The [REST API guide](/tracker/rest-api/#background-jobs-admin) describes the admin routes under `/api/admin/jobs`, marked **In the next release**: the list, the counts and one job of the Tracker's background jobs, with retry, cancel and resume.

### Documentation, 10 December: the tools of skribly-mcp

- [Tools of skribly-mcp](/core/mcp-tools/) is new: every tool of the local `skribly-mcp` server with its scope, input, output and an example call, generated from the server's own definitions.

### Documentation, 10 December: remote view, guest share and window snapshots

- [Remote view and guest share](/agent/remote-view/) is new, marked **In the next release**: follow the chat threads and terminal panes from a phone on the same local network, send a message and answer an approval with **Control from the phone**, share one chat thread with a guest who proposes messages, and how the links are protected.
- [Chat tools](/agent/chat-tools/#attach-a-window-snapshot) describes **Window…** under the paperclip: a snapshot of a desktop window with its text from the system's own text recognition.
- [Tasks and trackers](/agent/tasks/#screenshots-of-the-end-to-end-report) describes the screenshots of the end-to-end report, which Linear takes too in the next release, and the copy of the project's `AGENTS.md` in `TASK.md` for agents that do not read it. Settings, All features and [Data and network](/agent/data-and-network/) list the new switches, the port, the Linear upload host and the window snapshots.

### Documentation, 9 December: project instruction files

- [Supported agents](/skills/agents/#project-instruction-files) lists the four pointer files `agent-skills agent-files` writes only when you ask for them with `--agents`: `.amazonq/rules/agents.md` for the Amazon Q IDE plugin, `.continue/rules/agents.md` for Continue, `.aider.conf.yml` for Aider and `.trae/rules/agents.md` for Trae, and names every agent that reads `AGENTS.md` itself.

### Documentation, 8 December: deeper changes and uninstall pages

- [Deeper changes: the fork path](/agent/extend/fork/) is new, marked **In the next release**: change the Agent's own code in a git worktree on `fork/<name>` of the public source or your own clone, build it after a question, try it as a separate development build with its own data folder beside the installed app, and open a pull request draft through the GitHub CLI only when you press it. [Extend the agent](/agent/extend/#deeper-changes) and [Data and network](/agent/data-and-network/) list it too.
- [Uninstall Skribly Agent](/agent/uninstall/) and [Uninstall agent-skills](/skills/uninstall/) are new: what to do first, the steps for every way of installing, what stays on purpose and how to remove everything. Data and network now names the menu entry and icon that the one-command AppImage install adds.
- The token numbers of the skill pages are generated again from agent-skills 0.4.0.

### Documentation, 8 December: the MCP gateway and skribly-mcp login

- New pages [The Skribly MCP gateway](/core/mcp-gateway/) and [Sign in with skribly-mcp login](/core/mcp-login/), marked **In the next release**: what the gateway at `mcp.skribly.pl` is, the tools of Skribly Tracker, Skribly ID and the newsletter behind it (never an e-mail address), how `skribly-mcp login` signs you in and where it stores the sign-in, `SKRIBLY_ORG`, `--local-only`, the doctor's gateway line, `logout` and the error codes.
- [How apps connect](/core/connecting/) lists the gateway.

### Documentation, 8 December: the suggested issue summary

- The [REST API guide](/tracker/rest-api/#suggested-summary) describes `GET /issues/{key}/summary` and the MCP tool `issues.summarise-issue`, marked **In the next release**: a short summary and open questions of an issue, written by the organisation's own model and never stored. The [API reference](/tracker/api/) lists the new operation.

### Documentation, 8 December: a guide to extending the agent

- [Guide: extend the agent](/agent/extend/guide/) is new: the path from a wish to an enabled plugin, how to write a good wish, what a plugin can reach and what to do when something goes wrong, with three worked examples that stay on your computer: [draft statistics](/agent/extend/word-count/), a [local notes summary](/agent/extend/local-summary/) through Ollama and a [project pulse](/agent/extend/project-pulse/) through git.
- [Extend the agent](/agent/extend/#extension-profiles) describes extension profiles, marked **In the next release**.
- `/llms.txt` has a set for extending the agent and links the self-knowledge pack of Skribly Agent.

### Documentation, 8 December: what ships in the next Agent release

- The Skribly Agent pages mark what is not in 1.2.0 yet with **In the next release**: the whole [Chat tools](/agent/chat-tools/) page, subscription limits in the title bar in [Settings](/agent/settings/#subscription-limits-in-the-title-bar), the FAQ, All features, Data and network and Troubleshooting, the draft pull requests, one-step review and review tour of [Changes](/agent/changes/), the checked-in `.skribly/actions.json` of [Worktrees](/agent/worktrees/), and the operating-system sandbox and the ban on package installs of [Extend the agent](/agent/extend/), which also says what 1.2.0 does instead.
- [Ecosystem architecture](/overview/architecture/) describes the Tracker's MCP tools as they are in its Node edition: reads, and three writes that ask you to confirm first.
- The footer and the product switcher present Skribly as an open AI ecosystem, private and non-commercial, with the status of each part.

### Documentation, 8 December: local models

- [Use a local model in a Skribly app](/core/local-models/) is a new guide: install Ollama, LM Studio or the llama.cpp server, pull a model yourself, set the `AI_*` variables and the `ai.enabled` flag, call `chat`, `stream` and `structured` from a slice, test with the fake provider, and what local by default means for addresses, remote hosts and logs. [Core packages](/core/) list the `server/ai` entry point.

### Documentation, 7 December: the Tracker's Node edition

- [Skribly Tracker](/tracker/) describes the Node edition as the code on `main` and `develop`, its sidebar with Home, Content and Settings, the command palette on <kbd>Ctrl</kbd>+<kbd>K</kbd>, the preferences and the demo logins of its two organisations.
- The [REST API guide](/tracker/rest-api/) lists every endpoint of the Node edition, among them projects, statuses, labels, people, your tokens, board moves, watching and the issue history, explains the `application/problem+json` errors, the body limits and `Idempotency-Key`, and names the MCP tools at `/mcp`.
- [Webhooks](/tracker/webhooks/) covers changing a webhook, the `ping` test delivery, the delivery log and the refusal of internal addresses, and says that only a try with no answer is retried.
- [Core packages](/core/) name the `server/jobs` and `openapi/tracker.v1.json` entry points and the packed copy the Tracker installs, and [UI](/ui/) adds `SidebarRail`, `RichText`, `Lightbox` and the inbox to its components.

### Documentation, 7 December: skills catalogue, plugins and compatibility

- The [skills catalogue](/skills/catalog/) has a row for every one of the 57 skills: the 0.4.0 section lists all eighteen skills that came with that release (it said eleven), and `standard`, `slice`, `seed` and `newsletter` have their rows.
- [Install](/skills/install/), [Updates](/skills/updates/) and [agent-skills 0.4](/releases/agent-skills-0-4/) name the Cursor and Antigravity plugins.
- [Compatibility](/reference/compatibility/) names Skribly Agent 1.1.0 as the oldest Agent that works with release trains 0.3 and 0.4.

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

### `@skribly/ui` 0.3.0

- Tagged on 10 December 2026 and joins release train 0.3; there is no 0.2 release. New admin fields (`MoneyInput`, `UnitInput`, `KeyValueEditor`, `RepeaterField`, `RelationPicker`, `SortableList`, `SortableTree`, `RichText`), `DataTable` v2 with saved views, `SidebarRail` as the one sidebar of the apps, the Skribly icon set, `Inbox`, `SessionTimeline` and `Lightbox`. See [UI](/ui/) and [Release train 0.3](/releases/train-0-3/).

### `@skribly/core` 0.3.0

- Tagged on 14 November 2026 as the first release train: the server kit, more contracts, generated JSON Schema and OpenAPI files, and the shared Prettier and oxlint presets. See [Release train 0.3](/releases/train-0-3/).

### `@skribly/core` 0.2.0

- Identity and scopes, the CloudEvents event envelope and catalogue, app manifests and the registry, notifications, the audit log, the project profile with its JSON Schema, signed events, and Hono helpers. See [Core](/core/) and [Events](/core/events/).

### `@skribly/core` 0.1.0

- First version: Tracker API contracts and client, webhook signing, problem errors, environment config, logging, translations, design tokens and presets. See [Core](/core/).

### `@skribly/ui`, first version

- Design tokens in three themes, plain CSS classes, and the `Logo`, `Button`, `IconButton`, `TextField`, `Card`, `Badge` and `Alert` components. See [UI](/ui/).
- Since then, on the main branch: component groups for theme, actions, forms, feedback, overlays, navigation, surfaces, data, the app shell, search, content, conversation, onboarding, charts, media, the tracker, code and auth pages.
