# Skribly Tracker

> The issue tracker of the Skribly ecosystem - workspaces, projects, issues, workflows, roles, boards, comments and time logs, with a REST API designed for coding agents.

**Skribly Tracker** plans the work that the rest of Skribly carries out: projects, issues with keys like `AGENT-12`, Kanban boards, comments and time logs. It runs in the browser, and its REST API is designed for coding agents as much as for people.

![The Kanban board of a sample project with four columns: To do, In progress, Review and Done](../../../assets/screens/tracker-board.webp)

:::note[Status]
These pages describe Skribly Tracker 0.10.0, released on 31 December 2026. It is the Node edition (Node.js 26, Next.js 16, Hono and PostgreSQL 18), released from 0.2.0 on, and it runs at [tracker.skribly.pl](https://tracker.skribly.pl/). There people sign in with their [Skribly ID account](/account/); a local install signs in with the [demo logins](#demo-data-and-logins). It keeps the REST API v1 of the Laravel edition, every operation covered by contract tests. The Laravel edition ended with 0.1.27 on 7 November 2026 and is kept unchanged on the `legacy/laravel` branch.
:::

## Concepts

| Concept | What it is |
| --- | --- |
| **Workspace** | The top level that holds projects and people. Each organisation has its own, and no request, job or row reaches another organisation's data |
| **Project** | A set of issues with a short key such as `AGENT` or `WEB`, its own workflow, labels, members and wiki. It can lie under another project. See [Projects, members and wiki](/tracker/projects/). |
| **Issue** | A unit of work with a key made of the project key and a number, like `AGENT-12`. It has a type, status, priority, labels, assignee, reporter, estimate, due date, parent and subtasks. |
| **Issue type** | `task`, `bug` or `feature` |
| **Priority** | `lowest`, `low`, `medium`, `high` or `urgent` |
| **Status** | A column of the project's workflow. *To do, In progress, Review, Done* by default. |
| **Status category** | Each status belongs to `todo`, `in_progress` or `done`. "Open" means not done. |
| **Comment** | Markdown text on an issue |
| **Time entry** | Hours logged on an issue with a date, a comment and an activity: `development`, `review`, `testing`, `design`, `meeting` or `other` |
| **Watcher** | A person who follows an issue without being assigned |
| **Attachment** | A file on an issue, up to 10 MB by default |
| **Agent session** | The work of a coding agent on an issue, with its state and plan. See [Review the work of agents](/tracker/agent-work/). |
| **Activity log** | Every change to an issue, with who made it and when |

## Workflow

Each project has its own workflow in **Project → Settings → Workflow**. Managers of the project and administrators can rename, reorder, add and delete statuses, and give each one a category; a status that issues still use, or the last one, cannot be deleted. By default an issue may go from any status to any other; you can [limit the moves](/tracker/issues/#which-status-may-follow-which) for each issue type.

## Roles

| Role | What it can do |
| --- | --- |
| **Admin** | Everything, plus projects, workflows, people and webhooks |
| **Member** | Create and work on issues: edit, comment, assign, change status, log time |
| **Viewer** | Read only |

This is the role in the organisation. A project can give a person [another role](/tracker/projects/#give-a-person-a-role) inside it, or be hidden from everybody who is not its member.

API tokens act with their owner's role, and can be made read-only on top of it. See [Personal access tokens](/tracker/tokens/).

## Views

| View | What it shows |
| --- | --- |
| **Home** | Your open issues with the status and priority changed in the row, what is due in the next seven days, issues created and closed per week, open issues by status, the projects and recent activity |
| **Overview** | A project in numbers: open, started, late and closed issues, two charts, recent activity and its subprojects |
| **Board** | A Kanban board of the project's workflow. Cards move between and within columns by pointer or by keyboard, and each move is announced to screen readers. Viewers cannot move cards. |
| **List** | All issues or a project's issues, with filters, saved views, groups, columns, keyboard shortcuts, changes to many issues at once and CSV export. See [Work with issues](/tracker/issues/). |
| **Roadmap** | The versions of a project with their dates, progress and issues. See [Plan versions and time](/tracker/planning/). |
| **Gantt** | The planned issues as bars over six weeks, a quarter or a year, with what waits for what. Bars can be [moved](/tracker/planning/#move-an-issue-on-the-chart), and the issues that follow move along. |
| **Calendar** | Your issues with a due date beside the events of your Google, Outlook or iCloud calendar, by month, week or agenda. See [Calendar](/tracker/calendar/). The tab **Calendar** of a project shows a month with the days on which its issues start and are due |
| **Today and tomorrow** | What is late and what is due today and tomorrow, each with a tick, and your events of those days. Made for a phone |
| **To approve** | The finished work of agents nobody has judged yet, with its last message and the buttons **Approve** and **Send back**. Made for a phone |
| **Wiki** | The pages of a project in a tree, with every version of each. See [Keep a wiki](/tracker/projects/#keep-a-wiki). |
| **Inbox** | What needs you: agents waiting for an answer, mentions, assignments and status changes on your issues |
| **AI Agents** | What waits for your answer, the sessions that work, the work to approve and what ended today, and **Work records** with what they cost, checked and what a person decided |
| **Time tracking** | The hours of the organisation by project, issue, person, activity or version, with CSV export |
| **Issue** | Markdown description, subtasks, related issues, linked code, details, comments, time log, attachments and history, which opens on the newest changes. Watch, change the status or assign yourself from here. |
| **Search** | An issue key opens the issue; words search the titles and descriptions |
| **Profile and API tokens** | Your name and language, your password and your [personal access tokens](/tracker/tokens/) |
| **Preferences** | The language, the theme (light, dark, high contrast or the system's) and the accessibility settings: text size, reduced motion, a stronger focus outline and underlined links |
| **Project settings** | Managers of the project and admins: the details, members and access, the workflow, the labels, custom fields and limits for agents |
| **Administration** | Admins only: people and their roles, and [webhooks](/tracker/webhooks/) |

The interface is in Polish and English, and the theme follows the system until you choose one in **Preferences**. WCAG 2.2 AA is the target.

## Navigation

The signed-in pages share one sidebar on the left, in three parts:

- Your work at the top: **Home**, **Today and tomorrow**, **Calendar**, **Inbox**, **To approve**, **My issues** with the number of open ones, **All issues**, **Time tracking** and **AI Agents**.
- **Projects:** the first eight active projects, **All projects** and, for admins, **New project**. A project opens on its board and has the tabs **Overview**, **Board**, **List**, **Roadmap**, **Gantt**, **Calendar**, **Wiki** and, for those who manage it, **Settings**.
- **Settings:** **Profile and API tokens**, **Preferences** and, for admins, **Administration**.

The button beside the search, or the <kbd>[</kbd> key, folds the sidebar to its icons, and the browser remembers it. On a phone the menu button opens the sidebar as a drawer.

The top bar holds the search, **New issue** (not for viewers), the inbox, the other Skribly apps and your account. The account menu has the theme, the language, **Sign out** and, under **Skribly account**, links to your details, password, two-step sign-in and signed-in devices in Skribly ID. Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac) anywhere to open the command palette: it goes to any page and to the board of each active project, starts a new issue or project, and signs you out.

## Demo data and logins

A local install fills an empty database with demo data: two organisations, each in its own workspace, with made-up people, projects, issues in every status category, comments and logged time. The dates end on the day the data is written, so the charts are never empty.

| Login | Role | Organisation |
| --- | --- | --- |
| `anna.nowak@demo.skribly.test` | Admin | Pracownia Lipowa, in Polish |
| `ben.carter@demo.skribly.test` | Admin | Pracownia Lipowa |
| `celina.wojcik@demo.skribly.test` | Member | Pracownia Lipowa |
| `marta.lis@demo.skribly.test` | Member | Pracownia Lipowa |
| `ewa.zielinska@demo.skribly.test` | Admin | Fernway Studio, in English |
| `oliver.hughes@demo.skribly.test` | Admin | Fernway Studio |
| `frank.miller@demo.skribly.test` | Member | Fernway Studio |

Pracownia Lipowa has the projects `WEB`, `APP` and `TEAM`, and Fernway Studio has `BRAND` and `DESK`, with 38 issues together. Daniel Brooks is a viewer in the first and a member in the second; a person in two organisations signs in through Skribly ID, which lets them switch. Every demo person has the same password: `TRACKER_ADMIN_PASSWORD` when it is set, otherwise the public development password, so never expose a demo install to the internet. Each login sees only its own organisation. The demo data is never written when `APP_ENV` is `production`. See [Self-hosting](/tracker/self-hosting/).

## Connect the other tools

### Skribly Agent

Skribly Tracker is the default tracker of Skribly Agent. Add a Skribly Tracker account with the address and a read-write token. Tasks assigned to you appear in the app, which can comment, change status, assign and log time. See [Personal access tokens](/tracker/tokens/).

### agent-skills

The `task` skill reads this tracker like any other. Put the address and token in `~/.config/agent-skills/credentials.env`:

```bash
SKRIBLY_TRACKER_URL=http://localhost:8100
SKRIBLY_TRACKER_TOKEN=...
```

Then run `agent-skills tasks check`, and `/task AGENT-12` in your agent. See [Trackers](/skills/trackers/#skribly-tracker).

## Time tracking and AI Agents

- **Live timer & Time Report (`/time`):** Start and stop a local work timer directly on any issue card, or log time manually. The organisation Time Report adds up the hours by project, issue, person, activity or version. See [Time report](/tracker/planning/#time-report).
- **AI Agents (`/agents`):** The page to run your agents from, and three steps that connect Claude Code, Codex or Skribly Agent. See [Run your agents from one page](/tracker/mission-control/#run-your-agents-from-one-page).
- **Work records (`/agents/records`):** What agents did on each issue, what it cost and whether a person accepted it. See [Review the work of agents](/tracker/agent-work/).

## Built for agents

- The REST API maps one call to one method of Skribly Agent's tracker client, and to the agent-skills `task` skill. See the [mapping](/tracker/rest-api/#skribly-agent-mapping).
- Issue keys are case-insensitive and a leading `#` is ignored, so an agent can paste what it reads.
- Descriptions and comments are Markdown, returned exactly as written.
- `updated_since` lets a client poll for changes cheaply.
- Signed [webhooks](/tracker/webhooks/) tell any service when issues change.

## Read next

- [Work with issues](/tracker/issues/)
- [Plan versions and time](/tracker/planning/)
- [Calendar](/tracker/calendar/)
- [Projects, members and wiki](/tracker/projects/)
- [Review the work of agents](/tracker/agent-work/)
- [Self-hosting with Docker](/tracker/self-hosting/)
- [Configuration](/tracker/configuration/)
- [Personal access tokens](/tracker/tokens/)
- [REST API guide](/tracker/rest-api/) and the generated [API reference](/tracker/api/)
- [Webhooks and signing](/tracker/webhooks/)
