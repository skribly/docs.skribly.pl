# Skills catalog

> The skills of agent-skills, grouped by job, with what each one does, when to use it and how to call it; each of the 65 skills also has its own page.

Invoke a skill as `/name` in Claude Code, Cursor, Gemini CLI, OpenCode, Copilot and Devin (with Devin Desktop, the former Windsurf), or `$name` in Codex. You can also just describe what you want: agents pick skills by their description.

The machine-readable list is `skills.json` in the repository, validated against a JSON schema in CI. To browse and search the skills, open [skills.skribly.pl](https://skills.skribly.pl/).

## Workflow

| Skill | What it does | Example |
| --- | --- | --- |
| `task` | Takes a ticket or a sentence to an approved commit: fetches the issue with a script, writes a small or large analysis (`SPEC.md` for approval), branches after approval, works in stages with `STATE.md` updated after each, runs the checks and commits after your OK. Extras: `estimate`, `plan`, `pr` (pull request description) and `comment` (tracker comment). | `/task 482` · `$task WEB-42` · `/task fix the date sorting` · `/task` to resume the current branch's task |
| `project` | Detects the stack, the install, dev, build, test, lint, typecheck and format commands, the commit style and language, the base branch, CI and containers into `.skribly/project.json`, which every skill reads first. Values set by hand are never overwritten, and a value deleted by hand stays deleted. | `/project` · `$project` · "which commands does this repo use?" |
| `commit` | Proposes a message in the project's convention, detected from your own recent commits, and commits the listed files after you approve. Never adds trailers, never pushes. | `/commit` · "commit this as two commits" |
| `handoff` | Writes or reads `STATE.md` in the folder of the task so another agent or a fresh session continues without the transcript. | `/handoff` · `$handoff resume 482` |
| `orchestrate` | Splits big work into independent sub-tasks with self-contained briefs and file ownership, runs them in parallel subagents or worktrees, then merges and verifies. | `/orchestrate migrate all forms to the new validation helper` |
| [`incident`](/skills/skill/incident/) | Leads through an outage or a bad release: how bad it is, stop the damage first, one written timeline, updates people understand and a blameless postmortem. It lists what was released before it began and never touches production without a yes. New in 0.7.0. | `/incident` · "should we roll back?" |
| `estimate` | A read-only estimate: deliverables, optimistic, likely and pessimistic hours, a PERT total and range, assumptions, risks and open questions. | `/estimate 482` |
| `plan-step` | Writes or expands a plan work package in the exact shape the plan defines: headings in order, tasks with their files, what to do and a check, owner actions, verification, done-when and risks. Task ids and section references stay stable. It writes a plan; it does not run a step. | `/plan-step` · "write the work package for F9" · "add a task to F5" |
| `run-step` | Carries out one work package task by task by the plan's step protocol: a short branch from `develop` for each task, its check, a Conventional Commit with explicit paths, a merge with `--no-ff`, a push, then the tick. Actions that belong to the owner are recorded as blocked, never attempted. | `/run-step` · "run step F5" · "do the next task of F5" |
| `release` | Walks the plan's release checklist and runs read-only checks before a release: `develop` clean, `package.json` and `VERSION` in step, a `CHANGELOG.md` entry present, the tag still free. It never bumps a version, tags, merges into `main` or publishes. | `/release` · "is this ready to release?" · "run the weekly routine" |
| `standard` | Checks a repository against the Skribly standard with one read-only script (the checks in its own `.tools/`, the agent files, the npm script names and the git hooks path), one line per check, and guides the repair. | `/standard` · "is this repository on the standard?" |
| `slice` | Scaffolds a command or query slice, or a new module, in an app made from the Skribly app template, derived from the app's own reference module at run time instead of copied conventions. | `/slice` · "add an endpoint to the module" |
| `seed` | Writes or extends the deterministic seeds of a module in an app made from the Skribly app template: `seed:minimal` and `seed:demo`, fixed ids and a fixed clock, demo rows in Polish and English. | `/seed` · "add demo data" |

## Quality and tests

| Skill | What it does | Example |
| --- | --- | --- |
| `test-loop` | Runs only the checks affected by the change, fixes in a capped loop of three attempts, condenses logs, never weakens tests. | `/test-loop` · "make CI green" |
| [`prove-tests`](/skills/skill/prove-tests/) | Runs the tests of a change in a temporary copy with the change (they must pass) and without it (they must fail), and names each changed piece no test notices. The working tree is never written to. New in 0.5.0. | `/prove-tests` · "do these tests really test the change?" |
| `backend-tests` | Writes and runs backend tests for changed code: pytest with Django and DRF, Laravel PHPUnit or Pest, Node with supertest, Go, Spring. Test database, factories, isolation, mocked HTTP, coverage of changed lines. | `/backend-tests` · "cover the new departures endpoint" |
| [`api-design`](/skills/skill/api-design/) | Designs an HTTP or GraphQL API before it is built, or reviews one: resources, errors, paging, idempotent writes and versions. It writes the contract as an OpenAPI document and names everything an older client would lose between two versions. New in 0.7.0. | `/api-design` · "is this a breaking change?" |
| [`data-modeling`](/skills/skill/data-modeling/) | Designs the tables of a feature, or reviews a schema, from the questions the application will ask. A script checks the SQL for a missing primary key, a foreign key without an index and money kept as float, and draws a Mermaid diagram. New in 0.7.0. | `/data-modeling` · "which tables do I need?" |
| `api-tests` | Contract and integration tests for REST and GraphQL from OpenAPI (Schemathesis, Dredd, Hurl, newman), auth flows and error cases. | "check the API against openapi.yaml" |
| `e2e-tests` | Playwright specs for changed user flows; runs only affected specs, keeps traces, fixes flaky tests at the root cause. | `/e2e-tests` · "this spec fails on CI only" |
| `load-test` | k6, autocannon or Locust from smoke to load, stress and spike, with thresholds and condensed results. | `/load-test GET /api/departures at 20 users` |
| [`observability`](/skills/skill/observability/) | Structured logs without personal data, the few metrics that matter, traces, service level objectives with an error budget, and alerts a person can act on. Finds secrets in logs and swallowed errors in the code. New in 0.7.0. | `/observability` · "what should we monitor?" |
| [`prompt-evals`](/skills/skill/prompt-evals/) | Tests a prompt, a model choice or an agent like code: cases from real failures, checks that need no model, and whether a difference between two versions is more than luck. New in 0.7.0. | `/prompt-evals` · "is the new prompt better?" |
| `review` | Self-review of the diff before a commit: findings first, with severity, `file:line` and a fix. | `/review` · `/review src/auth` |
| `debug` | Reproduce, narrow down, prove the cause, make the smallest fix, and use the same reproduction as proof. | `/debug totals are wrong after applying a coupon` |
| `refactor` | Behaviour-preserving refactoring: characterisation tests first, then small verified steps. | `/refactor split OrderService` |
| `db-migrations` | Zero-downtime migrations for Django, Laravel, Prisma, Alembic, Flyway and Rails, with a linter for locks and risks. | "is this migration safe?" |
| `i18n` | Missing, empty and unused translation keys, placeholder mismatches, keys used in code but missing, and string extraction. | `/i18n` · "check the locale files" |
| `browser-check` | Headless Chromium screenshots of only the changed element, desktop and mobile, plus console errors. Only with your consent. | `/browser-check the favourites badge on /stops` |
| `design-review` | Reviews a page or component against the plan's list of what fails a design review and its cross-site checklist. A script scans for emoji icons, gradients, glass effects, missing alt text, landmarks and heading, title, meta and hreflang rules; the rest is judged on screenshots at phone and desktop width in each theme. Read-only. | `/design-review` · "does this page fail review?" |

## Performance

| Skill | What it does | Example |
| --- | --- | --- |
| `pagespeed` | Core Web Vitals with PageSpeed Insights for public URLs or local Lighthouse for localhost, mobile and desktop, condensed to the top opportunities, with a fix-and-measure loop for Next.js, Vite, Django and Laravel. | `/pagespeed http://localhost:3000/products` |
| `perf-backend` | N+1 detection from query logs, indexes from `EXPLAIN`, caching and profiling, proven with before and after numbers. | `/perf-backend /api/departures is slow` |

## Security and accessibility

| Skill | What it does | Example |
| --- | --- | --- |
| `agent-config-audit` | The agent configuration of a repository: MCP server files, the permission and hook settings of Claude Code, Codex and Gemini CLI, and the size of `AGENTS.md`, `CLAUDE.md` and `GEMINI.md`, for literal secrets, unpinned servers, plain HTTP and allow-everything rules. Read-only. New in 0.5.0. | `/agent-config-audit` |
| [`vet-dependency`](/skills/skill/vet-dependency/) | A new package before it is installed: whether the name exists in npm, PyPI or Packagist, its age, downloads, vulnerable versions, look-alike names, install scripts and licence. The answer is OK, ASK or STOP. New in 0.5.0. | `/vet-dependency` · "does this library exist?" |
| `security-audit` | A masked secret scan, vulnerable dependencies (npm, pnpm, Composer, pip or OSV.dev) and dangerous code patterns, with severity, evidence and fixes. Read-only. | `/security-audit` · `/security-audit full` |
| `wcag-audit` | WCAG 2.2 AA for the changed UI: axe-core through Playwright when available, its own check of target size and visible focus, plus a targeted checklist and concrete fixes. | `/wcag-audit http://localhost:3000/settings` |

## DevOps

| Skill | What it does | Example |
| --- | --- | --- |
| `docker` | Dockerfile and compose review and fixes: multi-stage builds, pinned images, non-root users, caching, healthchecks, secrets and exposed databases. Uses hadolint when installed. | `/docker` · "make the image smaller" |
| `ci-setup` | Creates or fixes GitHub Actions or GitLab CI for the detected stack, and reviews workflows for injection and unpinned actions. Uses actionlint when installed. | `/ci-setup` · "is our workflow safe?" |
| `deps-update` | Outdated packages grouped by risk, changelogs read for majors, one group at a time with tests and a commit each. | `/deps-update` · "bump all patch versions" |

## Docs and meta

| Skill | What it does | Example |
| --- | --- | --- |
| `project-docs` | A `.docs/` knowledge folder (overview, architecture, modules, data flow, development, decisions) and a short `AGENTS.md` or `CLAUDE.md` that points to it. | `/project-docs` · "slim down our CLAUDE.md" |
| `seo-audit` | Technical SEO: meta tags, headings, canonical, robots and sitemap, hreflang, Open Graph, JSON-LD and performance basics. | `/seo-audit https://example.com/product/1` |
| `release-notes` | Release notes and `CHANGELOG.md` entries from git history in the project's style, without AI trailers. | `/release-notes since v1.4.0` |
| `adr` | Writes an architecture decision record in MADR 4.0.0 with the four fields Skribly requires (confidence, reopen when, exit plan and a confirmation that names its check), numbers it and keeps the index of `.docs/adr`. It refuses to edit an accepted record and supersedes it with a link instead. | `/adr` · "record this decision" · "supersede ADR 0007" |
| `docs-sync` | Checks that a change a user can see updated, in the same change, the Polish and English language files with the same keys, the repository's `.docs/`, `CHANGELOG.md` and the matching page on this site. Read-only: it reports what is missing and the agent adds it. | `/docs-sync` · "did I update the docs?" |
| `learn` | Keeps confirmed project lessons (a command that works, a convention, a pitfall) in `.skribly/lessons.md`, one dated line each with the skill it came from, written only after you agree. Every skill reads the file first. Refuses anything that looks like a secret. | `/learn` · "remember that the e2e suite needs a seeded database" |
| `token-saver` | Working rules for a small context: search before reading, line ranges, condensed logs, scripts instead of the model, `/clear` plus `STATE.md`. | `/token-saver` · "I'm close to the limit" |
| `newsletter` | Drafts one issue of the Skribly Newsletter in Polish and English: AI news for developers, each item checked at its primary source, and what is new in Skribly. It saves a draft and never sends. | `/newsletter` · "write the next newsletter issue" |

## New in 0.4.0: eighteen skills

These skills came with [agent-skills 0.4](/releases/agent-skills-0-4/). [All skills](/skills/skill/) lists every skill of the newest release.

| Skill | What it does | Example |
| --- | --- | --- |
| [`plan`](/skills/skill/plan/) | Turns a large or vague initiative into `.tasks/plans/<slug>.md`: the goal, what is out of scope, the risks and an ordered list of small tasks, each with what it delivers and how it is checked. | `/plan` · "break this epic down" |
| [`verify`](/skills/skill/verify/) | Proves a change works in the running application: starts it with the project's own command, exercises the changed path with a request or a headless browser, runs lint, types and the related tests. | `/verify` · "does it actually work?" |
| [`improve`](/skills/skill/improve/) | A short session of small fixes after a feature works: you name one thing, the agent fixes it with the smallest change, shows it and waits for the next. | `/improve` · "small fixes" |
| [`merge`](/skills/skill/merge/) | Finishes a done branch into `develop` the way the project merges, pushes, and removes the branch and its worktree only after you agree. Never touches the release branch and never force pushes. | `/merge` · "finish the branch" |
| [`blast-radius`](/skills/skill/blast-radius/) | Finds what a change can break outside its diff (callers, routes, jobs, migrations, configuration) and proves its one key assumption by running code. | `/blast-radius` · "what could this break?" |
| [`deslop`](/skills/skill/deslop/) | Cleans machine-written leftovers from the lines an agent added: comments that repeat the code, impossible checks, swallowed errors, unused helpers, inflated prose. Only on request. | `/deslop` · "make this look like our code" |
| [`correct`](/skills/skill/correct/) | Turns a mistake agents keep making into a guard that stops it: a type, a lint rule, a test or a check script, added after you agree. Only on request. | `/correct` · "agents keep doing X" |
| [`report`](/skills/skill/report/) | A delivery report for the person who asked: each requirement mapped to the code and to the check that proves it, what is not done and the risks left. | `/report` · "what did we deliver?" |
| [`record-docs`](/skills/skill/record-docs/) | Writes the as-built page of an important feature or decision: what it does, how it is built, the decisions, how to run and test it, and its limits. | `/record-docs` · "document this feature" |
| [`writing`](/skills/skill/writing/) | One plain style, in Polish or English, for every text an agent writes for people, and a rewrite of a given text on request. | `/writing` · "rewrite this plainly" |
| [`tracker-write`](/skills/skill/tracker-write/) | Drafts an issue, a tracker comment, a pull request description or a review reply for your approval; nothing is posted until you say so. | `/tracker-write` · "write the PR description" |
| [`spec`](/skills/skill/spec/) | Writes an implement-ready spec for one task as `.tasks/specs/SPEC-<slug>.md`: the goal, the scope, the files and contracts it touches, and phases that each end with an exact check. It waits for approval, and `task` then works it phase by phase. | `/spec` · "spec this task" |
| [`e2e-check`](/skills/skill/e2e-check/) | Walks a finished feature through a headless browser the way a user would: one scenario per acceptance criterion, against the app that already runs, each reported as passed or failed with a screenshot per step. Never opens a visible browser and never starts a second copy of the app. | `/e2e-check` · "click through the feature" |
| [`gate-convention`](/skills/skill/gate-convention/) | A review gate for the project's own conventions: the rules of `AGENTS.md`, `CLAUDE.md` and `.skribly/project.json` as a numbered checklist, the diff checked against each rule, findings first with the rule and its source. Read-only unless asked to fix. | `/gate-convention` · "does this follow AGENTS.md?" |
| [`guide-tests`](/skills/skill/guide-tests/) | Decides what deserves a test and where it goes: unit, integration or end to end, one folder per domain under `tests/`, read from the tests the project already has by a script that maps them by level and domain. | `/guide-tests` · "unit or integration?" |
| [`framework-guide`](/skills/skill/framework-guide/) | Writes framework code for the version the project has installed: reads that version and its docs, confirms each API in the installed package and checks the common errors of that major version. | `/framework-guide` · "is this the right API for our Next.js?" |
| [`upgrade`](/skills/skill/upgrade/) | Moves a project to a new major version of its framework or runtime by the target version's migration guide, one area at a time, each with a failing test first and your OK before the next. Routine bumps stay with `deps-update`. | `/upgrade` · "upgrade to Next.js 16" |
| [`train-skills`](/skills/skill/train-skills/) | Fits the skills to a new project in one loop: `agent-skills init`, the profile read and confirmed, the checks run once, confirmed lessons saved through `learn` and small project skills proposed under `.agents/skills`, each after your OK. | `/train-skills` · "set up agent-skills here" |

## Files the skills leave behind

| File | Written by | What it holds |
| --- | --- | --- |
| `.skribly/project.json` | `project`, project-scope installs, you | The project profile: stack, commands, commit style and language, base branch and, optionally, the Skribly Tracker project. Its schema comes from [`@skribly/core`](/core/) |
| `.skribly/project.detected.json` | `project` | The last detection, so the next run can tell detected values from values you set by hand |
| `.skribly/lessons.md` | `learn`, after your OK | Dated one-line lessons, each with the skill it came from |
| `.skribly/tasks/<key>/TASK.md` | `task` | The issue as fetched, refreshed with only the changes on later fetches |
| `.skribly/tasks/<key>/SPEC.md` | `task` | The analysis of a larger task, for your approval |
| `.skribly/tasks/<key>/STATE.md` | `task`, `handoff` | About 30 lines: goal, what is done, changed files, check results, decisions, one next step |
| `.skribly/tasks/<key>/COMMENT.md` | `task` | A draft tracker comment, posted only after your explicit OK |
| `.tasks/workflow.md` | `task` | Project conventions: tracker, base branch, branch and commit patterns, check commands, dev URL |

`<key>` is the full key of the issue, for example `482` or `owner-repo-7`. It is the folder Skribly Agent uses too, so a task begun in one goes on in the other. Up to 0.6 the folder was `.tasks/<id>/`; a task that already has one stays there until you close it.

`.skribly/tasks/` and `.tasks/` are added to `.git/info/exclude`, so fetched tickets never land in a commit and the team's `.gitignore` stays untouched. The other `.skribly/` files are meant to be committed with the project, so the whole team and every agent read the same profile and lessons.

## Read next

- [All skills](/skills/skill/)
- [How it works](/skills/how-it-works/)
- [Token cost](/skills/token-cost/)
