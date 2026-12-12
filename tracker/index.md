# Skribly Tracker

> The issue tracker of the Skribly ecosystem - workspaces, projects, issues, workflows, roles, boards, comments and time logs, with a REST API designed for coding agents.

**Skribly Tracker** plans the work that the rest of Skribly carries out: projects, issues with keys like `AGENT-12`, Kanban boards, comments and time logs. It runs in the browser, and its REST API is designed for coding agents as much as for people.

![The Kanban board of a sample project with four columns: To do, In progress, Review and Done](../../../assets/screens/tracker-board.webp)

:::note[Status]
These pages describe the Node edition (Node.js 26, Next.js 16, Hono and PostgreSQL 18), the code on `main` and `develop` since 11 November 2026. It is in its acceptance audit and has no release yet. It keeps the REST API v1 of the Laravel edition, every operation covered by contract tests, and adds endpoints for projects, workflows, labels, people, your own tokens and the webhook delivery log. In production people sign in through Skribly ID; a local install signs in with the [demo logins](#demo-data-and-logins). The released version is still 0.1.27, the last of the Laravel edition (PHP 8.4, Laravel 12, MySQL 8.4), tagged `laravel-final` on 7 November 2026 and kept unchanged on the `legacy/laravel` branch.
:::

## Concepts

| Concept | What it is |
| --- | --- |
| **Workspace** | The top level that holds projects and people. Each organisation has its own, and no request, job or row reaches another organisation's data |
| **Project** | A set of issues with a short key such as `AGENT` or `WEB`, its own workflow, labels and members |
| **Issue** | A unit of work with a key made of the project key and a number, like `AGENT-12`. It has a type, status, priority, labels, assignee, reporter, estimate, due date, parent and subtasks. |
| **Issue type** | `task`, `bug` or `feature` |
| **Priority** | `lowest`, `low`, `medium`, `high` or `urgent` |
| **Status** | A column of the project's workflow. *To do, In progress, Review, Done* by default. |
| **Status category** | Each status belongs to `todo`, `in_progress` or `done`. "Open" means not done. |
| **Comment** | Markdown text on an issue |
| **Time entry** | Hours logged on an issue with a date, a comment and an activity: `development`, `review`, `testing`, `design`, `meeting` or `other` |
| **Watcher** | A person who follows an issue without being assigned |
| **Attachment** | A file on an issue, up to 10 MB by default |
| **Activity log** | Every change to an issue, with who made it and when |

## Workflow

Each project has its own workflow in **Project → Settings → Workflow**. Admins can rename, reorder, add and delete statuses, and give each one a category; a status that issues still use, or the last one, cannot be deleted. Any status of the issue's project can be set; there are no fixed transitions.

## Roles

| Role | What it can do |
| --- | --- |
| **Admin** | Everything, plus projects, workflows, people and webhooks |
| **Member** | Create and work on issues: edit, comment, assign, change status, log time |
| **Viewer** | Read only |

API tokens act with their owner's role, and can be made read-only on top of it. See [Personal access tokens](/tracker/tokens/).

## Views

| View | What it shows |
| --- | --- |
| **Dashboard** | Your open issues, watched issues, recent activity and the projects as cards |
| **Board** | A Kanban board of the project's workflow. Cards move between and within columns by pointer or by keyboard, and each move is announced to screen readers. Viewers cannot move cards. |
| **List** | All issues or a project's issues, with filters (text, status, assignee, type), sorting and pages, shared with the API |
| **Issue** | Markdown description, subtasks, details, comments, time log, attachments and history, which opens on the newest changes. Watch, change the status or assign yourself from here. |
| **Search** | An issue key opens the issue; words search the titles and descriptions |
| **Profile and API tokens** | Your name and language, your password and your [personal access tokens](/tracker/tokens/) |
| **Preferences** | The language, the theme (light, dark, high contrast or the system's) and the accessibility settings: text size, reduced motion, a stronger focus outline and underlined links |
| **Project settings** | Admins only: the project's details, archiving, the workflow and the labels |
| **Administration** | Admins only: people and their roles, and [webhooks](/tracker/webhooks/) |

The interface is in Polish and English, and the theme follows the system until you choose one in **Preferences**. WCAG 2.2 AA is the target.

## Navigation

The signed-in pages share one sidebar, a narrow rail on the left:

- **Home** opens the dashboard.
- **Content** opens a panel with my issues, all issues, the search, all projects and the first six active projects. A project opens its board, list and, for admins, settings in a flyout to the side.
- **Settings** opens a panel with the profile and API tokens, the preferences and, for admins, the administration.
- The Tracker mark at the top of the rail leads to the dashboard, and the account menu at its bottom holds the profile, the preferences, the administration and **Sign out**.

A section's panel floats over the page, or stays open beside it with the pin. On a phone the menu button of the top bar opens the same sections as a drawer whose levels slide in as screens.

The top bar holds the search, which opens the command palette, and **Create** for a new issue (not for viewers). Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac) anywhere to open the palette: it goes to any page, to the board of each active project, starts a new issue or project, and signs you out.

## Demo data and logins

A local install fills an empty database with demo data: two organisations, each in its own workspace, with made-up people, projects, issues in every status category, comments and logged time.

| Login | Role | Organisation |
| --- | --- | --- |
| `admin@demo.skribly.test` | Admin | Skribly, in English |
| `anna@demo.skribly.test` | Member | Skribly |
| `guest@demo.skribly.test` | Viewer | Skribly |
| `ewa@demo.skribly.test` | Admin | Pracownia, in Polish |
| `olga@demo.skribly.test` | Viewer | Pracownia |

Skribly has three more members, one of them the account of Skribly Agent, and three projects of the ecosystem, among them `AGENT` and `TRACKER`. Pracownia has a member and one project, `WWW`, its website. Every demo person has the same password: `TRACKER_ADMIN_PASSWORD` when it is set, otherwise the public development password, so never expose a demo install to the internet. Each login sees only its own organisation. The demo data is never written when `APP_ENV` is `production`. See [Self-hosting](/tracker/self-hosting/).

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

## Built for agents

- The REST API maps one call to one method of Skribly Agent's tracker client, and to the agent-skills `task` skill. See the [mapping](/tracker/rest-api/#skribly-agent-mapping).
- Issue keys are case-insensitive and a leading `#` is ignored, so an agent can paste what it reads.
- Descriptions and comments are Markdown, returned exactly as written.
- `updated_since` lets a client poll for changes cheaply.
- Signed [webhooks](/tracker/webhooks/) tell any service when issues change.

## Read next

- [Self-hosting with Docker](/tracker/self-hosting/)
- [Configuration](/tracker/configuration/)
- [Personal access tokens](/tracker/tokens/)
- [REST API guide](/tracker/rest-api/) and the generated [API reference](/tracker/api/)
- [Webhooks and signing](/tracker/webhooks/)
